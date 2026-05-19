from pathlib import Path
import pandas as pd
import chromadb
from sentence_transformers import SentenceTransformer
import shutil


BASE_DIR = Path("E:/healthcare_ai_platform")

TRANSLATION_FILE = BASE_DIR / "data/processed/translation_pairs_clean.csv"
VERIFIED_FILE = BASE_DIR / "data/knowledge_base/verified_medical_translations.csv"
VECTOR_DB_DIR = BASE_DIR / "models/translation_chroma_db"

MODEL_NAME = "all-MiniLM-L6-v2"
BATCH_SIZE = 1000
MAX_RECORDS_PER_LANGUAGE_PAIR = 50000


def main():
    print("=" * 70)
    print("PHASE 9A: BUILDING TRANSLATION RETRIEVAL DATABASE")
    print("=" * 70)

    if VECTOR_DB_DIR.exists():
        print("Removing old translation vector database...")
        shutil.rmtree(VECTOR_DB_DIR)

    opus_df = pd.read_csv(TRANSLATION_FILE)

    # Limit very large OPUS data for speed and storage
    opus_df = (
        opus_df
        .groupby(["source_language", "target_language"], group_keys=False)
        .head(MAX_RECORDS_PER_LANGUAGE_PAIR)
        .reset_index(drop=True)
    )

    opus_df["source"] = "OPUS_WikiMatrix"
    opus_df["category"] = "general_translation"

    if VERIFIED_FILE.exists():
        verified_df = pd.read_csv(VERIFIED_FILE)
        verified_df = verified_df.rename(columns={
            "verified_by": "source"
        })

        verified_df["language_pair"] = (
            verified_df["source_language"] + "-" + verified_df["target_language"]
        )
        verified_df["source_length"] = verified_df["source_text"].astype(str).str.len()
        verified_df["target_length"] = verified_df["target_text"].astype(str).str.len()
    else:
        verified_df = pd.DataFrame()

    keep_cols = [
        "source_language",
        "target_language",
        "source_text",
        "target_text",
        "category",
        "source"
    ]

    opus_df = opus_df[keep_cols]

    if not verified_df.empty:
        verified_df = verified_df[keep_cols]
        final_df = pd.concat([verified_df, opus_df], ignore_index=True)
    else:
        final_df = opus_df

    final_df = final_df.dropna(subset=["source_text", "target_text"])
    final_df = final_df.drop_duplicates(
        subset=["source_language", "target_language", "source_text", "target_text"]
    )

    print("Final translation records:", final_df.shape)

    model = SentenceTransformer(MODEL_NAME)
    client = chromadb.PersistentClient(path=str(VECTOR_DB_DIR))

    collection = client.get_or_create_collection(
        name="translation_memory"
    )

    documents = final_df["source_text"].astype(str).tolist()

    metadatas = []
    ids = []

    for idx, row in final_df.iterrows():
        metadatas.append({
            "source_language": str(row["source_language"]),
            "target_language": str(row["target_language"]),
            "target_text": str(row["target_text"]),
            "category": str(row["category"]),
            "source": str(row["source"])
        })
        ids.append(str(idx))

    print("Generating embeddings...")
    embeddings = model.encode(documents, show_progress_bar=True).tolist()

    print("Saving translation records to ChromaDB...")

    total = len(documents)

    for start in range(0, total, BATCH_SIZE):
        end = min(start + BATCH_SIZE, total)

        collection.add(
            documents=documents[start:end],
            embeddings=embeddings[start:end],
            metadatas=metadatas[start:end],
            ids=ids[start:end]
        )

        print(f"Saved {start} to {end}")

    print("\nTranslation vector database created.")
    print("Location:", VECTOR_DB_DIR)
    print("Total indexed:", collection.count())


if __name__ == "__main__":
    main()