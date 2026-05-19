from pathlib import Path
import xml.etree.ElementTree as ET
import pandas as pd
import re


BASE_DIR = Path("E:/healthcare_ai_platform")
MEDQUAD_DIR = BASE_DIR / "data/raw/medquad"
OUTPUT_DIR = BASE_DIR / "data/processed"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

OUTPUT_FILE = OUTPUT_DIR / "medquad_clean.csv"


def clean_text(text):
    if text is None:
        return ""

    text = re.sub(r"\s+", " ", text)
    text = text.replace("\n", " ").replace("\t", " ")
    return text.strip()


def find_medquad_root(base_path):
    xml_files = list(base_path.rglob("*.xml"))

    if not xml_files:
        raise FileNotFoundError("No XML files found inside MedQuAD folder.")

    return xml_files


def parse_xml_file(xml_path):
    records = []

    try:
        tree = ET.parse(xml_path)
        root = tree.getroot()

        source = root.attrib.get("source", "")
        url = root.attrib.get("url", "")
        focus = root.attrib.get("focus", "")

        category = xml_path.parent.name

        qa_pairs = root.findall(".//QAPair")

        for pair in qa_pairs:
            question_node = pair.find("Question")
            answer_node = pair.find("Answer")

            question = clean_text(question_node.text if question_node is not None else "")
            answer = clean_text(answer_node.text if answer_node is not None else "")

            qtype = ""
            if question_node is not None:
                qtype = question_node.attrib.get("qtype", "")

            if question and answer:
                records.append({
                    "category": category,
                    "focus": clean_text(focus),
                    "question": question,
                    "answer": answer,
                    "question_type": qtype,
                    "source": source,
                    "url": url,
                    "file_path": str(xml_path)
                })

    except Exception as e:
        print(f"Error reading {xml_path}: {e}")

    return records


def main():
    print("=" * 70)
    print("PHASE 1A: PROCESSING MEDQUAD DATASET")
    print("=" * 70)

    xml_files = find_medquad_root(MEDQUAD_DIR)

    print(f"Total XML files found: {len(xml_files)}")

    all_records = []

    for i, xml_file in enumerate(xml_files, start=1):
        records = parse_xml_file(xml_file)
        all_records.extend(records)

        if i % 1000 == 0:
            print(f"Processed {i}/{len(xml_files)} XML files...")

    df = pd.DataFrame(all_records)

    print("\nRaw extracted QA pairs:", len(df))

    if df.empty:
        print("No data extracted. Please check MedQuAD folder structure.")
        return

    df = df.drop_duplicates(subset=["question", "answer"])
    df = df[df["question"].str.len() > 5]
    df = df[df["answer"].str.len() > 20]

    df["question_length"] = df["question"].str.split().str.len()
    df["answer_length"] = df["answer"].str.split().str.len()

    df.to_csv(OUTPUT_FILE, index=False, encoding="utf-8-sig")

    print("\nCleaned QA pairs:", len(df))
    print("Saved file:", OUTPUT_FILE)

    print("\nSample records:")
    print(df[["category", "focus", "question", "answer"]].head(5))

    print("\nTop categories:")
    print(df["category"].value_counts().head(10))


if __name__ == "__main__":
    main()