from pathlib import Path
import pandas as pd
import re


BASE_DIR = Path("E:/healthcare_ai_platform")
RAW_DIR = BASE_DIR / "data/raw/taiwan_healthcare"
OUTPUT_DIR = BASE_DIR / "data/processed"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def clean_text(value):
    if pd.isna(value):
        return ""
    value = str(value)
    value = re.sub(r"\s+", " ", value)
    return value.strip()


def read_csv_safely(path):
    encodings = ["utf-8-sig", "utf-8", "big5", "cp950"]
    for enc in encodings:
        try:
            return pd.read_csv(path, encoding=enc)
        except Exception:
            continue
    raise ValueError(f"Could not read file: {path}")


def process_hospital_data():
    hospital_dir = RAW_DIR / "hospital"
    files = list(hospital_dir.rglob("*.csv"))

    records = []

    for file in files:
        df = read_csv_safely(file)

        if {"Hospital", "Address", "TEL", "CountyName"}.issubset(df.columns):
            for _, row in df.iterrows():
                records.append({
                    "hospital_name": clean_text(row.get("Hospital")),
                    "address": clean_text(row.get("Address")),
                    "phone": clean_text(row.get("TEL")),
                    "registered_phone": clean_text(row.get("RegisteredPhoneNumber")),
                    "county": clean_text(row.get("CountyName")),
                    "county_code": clean_text(row.get("CountyCode")),
                    "source_file": file.name,
                    "source_url": clean_text(row.get("URL"))
                })

    out_df = pd.DataFrame(records)
    out_df = out_df.drop_duplicates(subset=["hospital_name", "address"])
    out_df.to_csv(OUTPUT_DIR / "taiwan_hospitals_clean.csv", index=False, encoding="utf-8-sig")

    print("Hospital data saved:", out_df.shape)
    return out_df


def process_emergency_data():
    emergency_dir = RAW_DIR / "emergency"
    files = list(emergency_dir.rglob("*.csv"))

    records = []

    for file in files:
        df = read_csv_safely(file)

        if {"emergency_medical_ability_classification", "hospital", "hosp_id"}.issubset(df.columns):
            for _, row in df.iterrows():
                records.append({
                    "hospital_name": clean_text(row.get("hospital")),
                    "emergency_level": clean_text(row.get("emergency_medical_ability_classification")),
                    "hospital_id": clean_text(row.get("hosp_id")),
                    "source_file": file.name
                })

    out_df = pd.DataFrame(records)
    out_df = out_df.drop_duplicates(subset=["hospital_name", "emergency_level"])
    out_df.to_csv(OUTPUT_DIR / "taiwan_emergency_hospitals_clean.csv", index=False, encoding="utf-8-sig")

    print("Emergency hospital data saved:", out_df.shape)
    return out_df


def process_medical_institution_data():
    medicine_dir = RAW_DIR / "medicine"
    files = list(medicine_dir.rglob("*.csv"))

    records = []

    for file in files:
        df = read_csv_safely(file)

        if {"機構名稱", "醫療機構代碼", "地址"}.issubset(df.columns):
            for _, row in df.iterrows():
                records.append({
                    "institution_name": clean_text(row.get("機構名稱")),
                    "institution_code": clean_text(row.get("醫療機構代碼")),
                    "valid_period": clean_text(row.get("計畫效期")),
                    "address": clean_text(row.get("地址")),
                    "source_file": file.name
                })

    out_df = pd.DataFrame(records)
    out_df = out_df.drop_duplicates(subset=["institution_name", "address"])
    out_df.to_csv(OUTPUT_DIR / "taiwan_medical_institutions_clean.csv", index=False, encoding="utf-8-sig")

    print("Medical institution data saved:", out_df.shape)
    return out_df


def main():
    print("=" * 70)
    print("PHASE 1B: PROCESSING TAIWAN HEALTHCARE DATA")
    print("=" * 70)

    hospitals = process_hospital_data()
    emergency = process_emergency_data()
    institutions = process_medical_institution_data()

    print("\nSummary")
    print("-" * 40)
    print("Hospitals:", hospitals.shape)
    print("Emergency hospitals:", emergency.shape)
    print("Medical institutions:", institutions.shape)

    print("\nSample hospitals:")
    print(hospitals.head())

    print("\nSample emergency hospitals:")
    print(emergency.head())

    print("\nSample medical institutions:")
    print(institutions.head())


if __name__ == "__main__":
    main()