from pathlib import Path
import chromadb
from sentence_transformers import SentenceTransformer
import pandas as pd


BASE_DIR = Path("E:/healthcare_ai_platform")

VECTOR_DB_DIR = BASE_DIR / "models/translation_chroma_db"
VERIFIED_FILE = BASE_DIR / "data/knowledge_base/verified_medical_translations.csv"

MODEL_NAME = "all-MiniLM-L6-v2"

SIMILARITY_THRESHOLD = 0.35


class DatasetTranslator:
    def __init__(self):
        print("Loading translation retrieval system...")

        self.model = SentenceTransformer(
            MODEL_NAME,
            local_files_only=True
        )

        self.client = chromadb.PersistentClient(
            path=str(VECTOR_DB_DIR)
        )

        self.collection = self.client.get_collection(
            name="translation_memory"
        )

        if VERIFIED_FILE.exists():
            self.verified_df = pd.read_csv(VERIFIED_FILE)
        else:
            self.verified_df = pd.DataFrame()

        print("Translation retrieval system loaded.")

    def search_verified_translation(
        self,
        text,
        source_language,
        target_language
    ):
        if self.verified_df.empty:
            return None

        filtered = self.verified_df[
            (self.verified_df["source_language"] == source_language)
            &
            (self.verified_df["target_language"] == target_language)
        ]

        exact = filtered[
            filtered["source_text"].str.lower().str.strip()
            ==
            text.lower().strip()
        ]

        if not exact.empty:
            row = exact.iloc[0]

            return {
                "translated_text": row["target_text"],
                "category": row["category"],
                "source": "verified_medical_translation",
                "confidence": 1.0,
                "status": "verified_translation"
            }

        return None

    def search_translation_memory(
        self,
        text,
        source_language,
        target_language,
        top_k=3
    ):
        embedding = self.model.encode([text])[0].tolist()

        results = self.collection.query(
            query_embeddings=[embedding],
            n_results=top_k
        )

        candidates = []

        for i in range(len(results["documents"][0])):
            metadata = results["metadatas"][0][i]
            distance = results["distances"][0][i]
            document = results["documents"][0][i]

            if (
                metadata["source_language"] == source_language
                and
                metadata["target_language"] == target_language
            ):
                candidates.append({
                    "source_text": document,
                    "translated_text": metadata["target_text"],
                    "distance": distance,
                    "category": metadata["category"],
                    "source": metadata["source"]
                })

        if not candidates:
            return None

        best = sorted(candidates, key=lambda x: x["distance"])[0]

        if best["distance"] > SIMILARITY_THRESHOLD:
            return None

        return {
            "translated_text": best["translated_text"],
            "category": best["category"],
            "source": best["source"],
            "confidence": round(1 - best["distance"], 4),
            "matched_source_text": best["source_text"],
            "status": "dataset_translation"
        }

    def translate(
        self,
        text,
        source_language,
        target_language
    ):
        verified = self.search_verified_translation(
            text,
            source_language,
            target_language
        )

        if verified:
            return verified

        dataset_result = self.search_translation_memory(
            text,
            source_language,
            target_language
        )

        if dataset_result:
            return dataset_result

        return {
            "translated_text": (
                "No reliable dataset-based translation found."
            ),
            "category": "unknown",
            "source": "none",
            "confidence": 0.0,
            "status": "translation_not_found"
        }


if __name__ == "__main__":
    translator = DatasetTranslator()

    tests = [
        ("I fell down and my ankle is broken.", "English", "Tamil"),
        ("I need to see a doctor.", "English", "Chinese"),
        ("I have chest pain.", "English", "Tamil"),
        ("I fell down and my ankle is swollen.", "English", "Chinese"),
    ]

    for text, src, tgt in tests:
        print("\n" + "=" * 70)
        print("Input:", text)
        print("From:", src)
        print("To:", tgt)

        result = translator.translate(text, src, tgt)

        print("Result:")
        print(result)