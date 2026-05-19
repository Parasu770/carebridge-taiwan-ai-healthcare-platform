from pathlib import Path
from sentence_transformers import SentenceTransformer
import chromadb


BASE_DIR = Path("E:/healthcare_ai_platform")
VECTOR_DB_DIR = BASE_DIR / "models/chroma_db"

COLLECTION_NAME = "healthcare_knowledge_base"


def load_search_engine():
    model = SentenceTransformer("all-MiniLM-L6-v2")
    client = chromadb.PersistentClient(path=str(VECTOR_DB_DIR))
    collection = client.get_collection(name=COLLECTION_NAME)
    return model, collection


def search_medical_knowledge(query, top_k=5):
    model, collection = load_search_engine()

    query_embedding = model.encode([query]).tolist()[0]

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=top_k
    )

    output = []

    for i in range(len(results["documents"][0])):
        output.append({
            "rank": i + 1,
            "document": results["documents"][0][i],
            "metadata": results["metadatas"][0][i],
            "distance": results["distances"][0][i]
        })

    return output


def print_results(query, results):
    print("\n" + "=" * 70)
    print("MEDICAL SEMANTIC SEARCH RESULT")
    print("=" * 70)

    print("\nUser Query:")
    print(query)

    for item in results:
        print("\n" + "-" * 70)
        print(f"Rank: {item['rank']}")
        print(f"Distance: {item['distance']:.4f}")
        print("Knowledge Type:", item["metadata"].get("knowledge_type"))
        print("Category:", item["metadata"].get("category"))
        print("Focus:", item["metadata"].get("focus"))
        print("\nRetrieved Knowledge:")
        print(item["document"][:1000])


if __name__ == "__main__":
    print("=" * 70)
    print("PHASE 3E: MEDICAL SEMANTIC SEARCH ENGINE")
    print("=" * 70)

    test_queries = [
        "I fell down and my ankle is swollen",
        "I have chest pain and breathing difficulty",
        "I have fever and cough",
        "My tooth is painful",
        "I feel depressed and anxious"
    ]

    for query in test_queries:
        results = search_medical_knowledge(query, top_k=3)
        print_results(query, results)