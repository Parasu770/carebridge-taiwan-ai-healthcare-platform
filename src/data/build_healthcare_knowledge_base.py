from pathlib import Path
import pandas as pd


BASE_DIR = Path("E:/healthcare_ai_platform")

PROCESSED_DIR = BASE_DIR / "data/processed"
KNOWLEDGE_DIR = BASE_DIR / "data/knowledge_base"

OUTPUT_FILE = PROCESSED_DIR / "healthcare_knowledge_base.csv"


def load_medquad():
    path = PROCESSED_DIR / "medquad_clean.csv"

    df = pd.read_csv(path)

    df = df.rename(columns={
        "question": "input_text",
        "answer": "response_text"
    })

    df["knowledge_type"] = "medical_qa"

    keep_cols = [
        "knowledge_type",
        "category",
        "focus",
        "input_text",
        "response_text"
    ]

    return df[keep_cols]


def load_emergency_phrases():
    path = KNOWLEDGE_DIR / "emergency_phrases.csv"

    df = pd.read_csv(path)

    df["knowledge_type"] = "emergency_phrase"

    df = df.rename(columns={
        "english": "input_text",
        "traditional_chinese": "response_text"
    })

    df["category"] = df["category"]
    df["focus"] = "Emergency Communication"

    keep_cols = [
        "knowledge_type",
        "category",
        "focus",
        "input_text",
        "response_text"
    ]

    return df[keep_cols]


def load_department_mapping():
    path = KNOWLEDGE_DIR / "symptom_department_mapping.csv"

    df = pd.read_csv(path)

    df["knowledge_type"] = "department_recommendation"

    df["input_text"] = df["symptom"]

    df["response_text"] = (
        "Recommended Department: "
        + df["recommended_department"]
        + ". Reason: "
        + df["reason"]
    )

    df["category"] = "Department Recommendation"
    df["focus"] = df["recommended_department"]

    keep_cols = [
        "knowledge_type",
        "category",
        "focus",
        "input_text",
        "response_text"
    ]

    return df[keep_cols]


def load_hospital_data():
    path = PROCESSED_DIR / "taiwan_hospitals_clean.csv"

    df = pd.read_csv(path)

    df["knowledge_type"] = "hospital_information"

    df["input_text"] = df["hospital_name"]

    df["response_text"] = (
        "Hospital: "
        + df["hospital_name"].astype(str)
        + ", Address: "
        + df["address"].astype(str)
        + ", Phone: "
        + df["phone"].astype(str)
    )

    df["category"] = "Hospital Information"
    df["focus"] = df["county"]

    keep_cols = [
        "knowledge_type",
        "category",
        "focus",
        "input_text",
        "response_text"
    ]

    return df[keep_cols]


def load_emergency_hospitals():
    path = PROCESSED_DIR / "taiwan_emergency_hospitals_clean.csv"

    df = pd.read_csv(path)

    df["knowledge_type"] = "emergency_hospital"

    df["input_text"] = df["hospital_name"]

    df["response_text"] = (
        "Emergency Level: "
        + df["emergency_level"].astype(str)
    )

    df["category"] = "Emergency Hospital"
    df["focus"] = df["emergency_level"]

    keep_cols = [
        "knowledge_type",
        "category",
        "focus",
        "input_text",
        "response_text"
    ]

    return df[keep_cols]


def main():
    print("=" * 70)
    print("PHASE 1D: BUILDING HEALTHCARE KNOWLEDGE BASE")
    print("=" * 70)

    medquad_df = load_medquad()
    emergency_df = load_emergency_phrases()
    department_df = load_department_mapping()
    hospital_df = load_hospital_data()
    emergency_hospital_df = load_emergency_hospitals()

    final_df = pd.concat([
        medquad_df,
        emergency_df,
        department_df,
        hospital_df,
        emergency_hospital_df
    ], ignore_index=True)

    final_df = final_df.drop_duplicates(
        subset=["input_text", "response_text"]
    )

    final_df.to_csv(OUTPUT_FILE, index=False, encoding="utf-8-sig")

    print("\nKnowledge base created successfully.")
    print("Saved file:", OUTPUT_FILE)

    print("\nFinal shape:", final_df.shape)

    print("\nKnowledge type distribution:")
    print(final_df["knowledge_type"].value_counts())

    print("\nSample records:")
    print(final_df.head(10))


if __name__ == "__main__":
    main()