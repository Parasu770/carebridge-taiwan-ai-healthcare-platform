from pathlib import Path
import pandas as pd
from sentence_transformers import SentenceTransformer
import chromadb
import shutil


BASE_DIR = Path("E:/healthcare_ai_platform")

DATA_FILE = BASE_DIR / "data/processed/unified_healthcare_knowledge.csv"
VECTOR_DB_DIR = BASE_DIR / "models/chroma_db"

BATCH_SIZE = 1000


def main():
    print("=" * 70)
    print("PHASE 3D: BUILDING MEDICAL VECTOR DATABASE")
    print("=" * 70)

    df = pd.read_csv(DATA_FILE)

    print("Knowledge base shape:", df.shape)

    # Remove old incomplete Chroma database if exists
    if VECTOR_DB_DIR.exists():
        print("Removing old incomplete vector database...")
        shutil.rmtree(VECTOR_DB_DIR)

    model = SentenceTransformer("all-MiniLM-L6-v2")

    client = chromadb.PersistentClient(path=str(VECTOR_DB_DIR))

    collection = client.get_or_create_collection(
        name="healthcare_knowledge_base"
    )

    documents = []
    metadatas = []
    ids = []

    for idx, row in df.iterrows():
        input_text = str(row["input_text"])
        response_text = str(row["response_text"])

        combined_text = f"Input: {input_text}\nResponse: {response_text}"

        metadata = {
    "knowledge_source": str(row["knowledge_source"]),
    "knowledge_type": str(row["knowledge_type"]),
    "category": str(row["category"]),
    "focus": str(row["focus"]),
    "language": str(row["language"])
}
        documents.append(combined_text)
        metadatas.append(metadata)
        ids.append(str(idx))

    print("Generating embeddings...")

    embeddings = model.encode(
        documents,
        show_progress_bar=True
    ).tolist()

    print("Saving to ChromaDB in batches...")

    total = len(documents)

    for start in range(0, total, BATCH_SIZE):
        end = min(start + BATCH_SIZE, total)

        collection.add(
            documents=documents[start:end],
            embeddings=embeddings[start:end],
            metadatas=metadatas[start:end],
            ids=ids[start:end]
        )

        print(f"Saved records {start} to {end}")

    print("\nVector database created successfully.")
    print("Database location:", VECTOR_DB_DIR)
    print("Total records indexed:", collection.count())


if __name__ == "__main__":
    main()