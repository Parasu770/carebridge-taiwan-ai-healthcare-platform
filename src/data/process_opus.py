from pathlib import Path
import pandas as pd


BASE_DIR = Path("E:/healthcare_ai_platform")
OPUS_DIR = BASE_DIR / "data/raw/opus"
OUTPUT_DIR = BASE_DIR / "data/processed"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

OUTPUT_FILE = OUTPUT_DIR / "translation_pairs_clean.csv"


LANGUAGE_MAP = {
    "en": "English",
    "zh": "Chinese",
    "ta": "Tamil",
    "hi": "Hindi",
    "id": "Indonesian",
    "ja": "Japanese",
    "ko": "Korean",
    "ml": "Malayalam",
    "ru": "Russian",
    "te": "Telugu",
    "vi": "Vietnamese",
}


def read_lines(file_path):
    with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
        return [line.strip() for line in f.readlines()]


def get_language_code(file_path):
    return file_path.suffix.replace(".", "")


def clean_text(text):
    return str(text).strip().replace("\t", " ")


def process_language_folder(folder_path):
    files = [f for f in folder_path.iterdir() if f.is_file()]

    if len(files) < 2:
        print(f"Skipping {folder_path.name}: less than 2 files")
        return []

    file1, file2 = files[0], files[1]

    lang1 = get_language_code(file1)
    lang2 = get_language_code(file2)

    lang1_name = LANGUAGE_MAP.get(lang1, lang1)
    lang2_name = LANGUAGE_MAP.get(lang2, lang2)

    lines1 = read_lines(file1)
    lines2 = read_lines(file2)

    min_len = min(len(lines1), len(lines2))

    records = []

    for i in range(min_len):
        text1 = clean_text(lines1[i])
        text2 = clean_text(lines2[i])

        if len(text1) < 2 or len(text2) < 2:
            continue

        # Direction 1
        records.append({
            "language_pair": f"{lang1_name}-{lang2_name}",
            "source_language": lang1_name,
            "target_language": lang2_name,
            "source_text": text1,
            "target_text": text2,
            "source_folder": folder_path.name
        })

        # Direction 2
        records.append({
            "language_pair": f"{lang2_name}-{lang1_name}",
            "source_language": lang2_name,
            "target_language": lang1_name,
            "source_text": text2,
            "target_text": text1,
            "source_folder": folder_path.name
        })

    print(f"{folder_path.name}: {len(records)} translation pairs created")
    return records


def main():
    print("=" * 70)
    print("PHASE 1C: PROCESSING OPUS TRANSLATION DATA")
    print("=" * 70)

    all_records = []

    folders = [f for f in OPUS_DIR.iterdir() if f.is_dir()]

    print("Language folders found:", len(folders))

    for folder in folders:
        records = process_language_folder(folder)
        all_records.extend(records)

    df = pd.DataFrame(all_records)

    print("\nRaw translation pairs:", len(df))

    if df.empty:
        print("No translation pairs created. Please check OPUS folder structure.")
        return

    df = df.drop_duplicates(subset=["source_language", "target_language", "source_text", "target_text"])

    df["source_length"] = df["source_text"].str.len()
    df["target_length"] = df["target_text"].str.len()

    # Remove extremely long noisy sentences
    df = df[df["source_length"] <= 500]
    df = df[df["target_length"] <= 500]

    df.to_csv(OUTPUT_FILE, index=False, encoding="utf-8-sig")

    print("Cleaned translation pairs:", len(df))
    print("Saved file:", OUTPUT_FILE)

    print("\nLanguage pair distribution:")
    print(df["language_pair"].value_counts())

    print("\nSample:")
    print(df.head(10))


if __name__ == "__main__":
    main()