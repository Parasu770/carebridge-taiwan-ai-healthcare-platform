from pathlib import Path
import pandas as pd


BASE_DIR = Path("E:/healthcare_ai_platform")

PROCESSED_DIR = BASE_DIR / "data/processed"
KNOWLEDGE_DIR = BASE_DIR / "data/knowledge_base"

OUTPUT_FILE = PROCESSED_DIR / "unified_healthcare_knowledge.csv"


def load_medquad():
    file_path = PROCESSED_DIR / "medquad_clean.csv"

    df = pd.read_csv(file_path)

    records = []

    for _, row in df.iterrows():
        records.append({
            "knowledge_source": "MedQuAD",
            "knowledge_type": "medical_qa",
            "category": str(row.get("category", "")),
            "focus": "",
            "input_text": str(row.get("question", "")),
            "response_text": str(row.get("answer", "")),
            "language": "English"
        })

    return pd.DataFrame(records)


def load_department_recommendation():
    file_path = KNOWLEDGE_DIR / "symptom_department_extended.csv"

    df = pd.read_csv(file_path)

    records = []

    for _, row in df.iterrows():
        response = (
            f"Recommended Department: {row['recommended_department']}. "
            f"Urgency: {row['urgency']}. "
            f"Reason: {row['reason']}. "
            f"Next Action: {row['next_action']}. "
            f"Emergency Warning: {row['emergency_warning']}."
        )

        records.append({
            "knowledge_source": "DepartmentRecommendation",
            "knowledge_type": "department_recommendation",
            "category": row["condition_type"],
            "focus": row["recommended_department"],
            "input_text": row["symptom"],
            "response_text": response,
            "language": "English"
        })

    return pd.DataFrame(records)


def load_taiwan_hospitals():
    file_path = PROCESSED_DIR / "taiwan_hospitals_clean.csv"

    df = pd.read_csv(file_path)

    records = []

    for _, row in df.iterrows():
        response = (
            f"Hospital Name: {row['hospital_name']}. "
            f"Address: {row['address']}. "
            f"Telephone: {row['phone']}."
        )

        records.append({
            "knowledge_source": "TaiwanHospital",
            "knowledge_type": "hospital_information",
            "category": "Hospital",
            "focus": row["hospital_name"],
            "input_text": row["hospital_name"],
            "response_text": response,
            "language": "Traditional Chinese"
        })

    return pd.DataFrame(records)


def main():
    print("=" * 70)
    print("PHASE 4: BUILDING UNIFIED HEALTHCARE KNOWLEDGE BASE")
    print("=" * 70)

    medquad_df = load_medquad()
    dept_df = load_department_recommendation()
    hospital_df = load_taiwan_hospitals()

    unified_df = pd.concat([
        medquad_df,
        dept_df,
        hospital_df
    ], ignore_index=True)

    unified_df = unified_df.drop_duplicates()

    unified_df.to_csv(OUTPUT_FILE, index=False)

    print("\nUnified knowledge base created successfully.")
    print("Saved file:", OUTPUT_FILE)

    print("\nDataset summary:")
    print(unified_df["knowledge_type"].value_counts())

    print("\nTotal records:", len(unified_df))

    print("\nSample:")
    print(unified_df.head())


if __name__ == "__main__":
    main()