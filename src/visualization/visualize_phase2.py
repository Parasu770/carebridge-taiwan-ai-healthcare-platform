import matplotlib
matplotlib.rcParams['font.family'] = ['Microsoft JhengHei']
matplotlib.rcParams['axes.unicode_minus'] = False
from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt


BASE_DIR = Path("E:/healthcare_ai_platform")
PROCESSED_DIR = BASE_DIR / "data/processed"
OUTPUT_DIR = BASE_DIR / "outputs/figures/phase2"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def save_bar_chart(data, title, xlabel, ylabel, filename, rotation=45):
    plt.figure(figsize=(12, 6))
    data.plot(kind="bar")
    plt.title(title)
    plt.xlabel(xlabel)
    plt.ylabel(ylabel)
    plt.xticks(rotation=rotation, ha="right")
    plt.tight_layout()
    plt.savefig(OUTPUT_DIR / filename, dpi=300)
    plt.close()


def visualize_medquad():
    df = pd.read_csv(PROCESSED_DIR / "medquad_clean.csv")

    category_counts = df["category"].value_counts()
    save_bar_chart(
        category_counts,
        "MedQuAD Medical Category Distribution",
        "Medical Category",
        "Number of Q&A Pairs",
        "medquad_category_distribution.png"
    )

    question_types = df["question_type"].value_counts()
    save_bar_chart(
        question_types,
        "MedQuAD Question Type Distribution",
        "Question Type",
        "Count",
        "medquad_question_type_distribution.png"
    )

    plt.figure(figsize=(10, 6))
    plt.hist(df["answer_length"], bins=50)
    plt.title("MedQuAD Answer Length Distribution")
    plt.xlabel("Answer Length (Words)")
    plt.ylabel("Frequency")
    plt.tight_layout()
    plt.savefig(OUTPUT_DIR / "medquad_answer_length_distribution.png", dpi=300)
    plt.close()

    print("MedQuAD visualizations created.")


def visualize_translation():
    df = pd.read_csv(PROCESSED_DIR / "translation_pairs_clean.csv")

    lang_counts = df["language_pair"].value_counts()
    save_bar_chart(
        lang_counts,
        "OPUS Translation Language Pair Distribution",
        "Language Pair",
        "Number of Translation Pairs",
        "opus_language_pair_distribution.png"
    )

    source_lang_counts = df["source_language"].value_counts()
    save_bar_chart(
        source_lang_counts,
        "Source Language Coverage",
        "Language",
        "Number of Sentences",
        "opus_source_language_coverage.png"
    )

    print("Translation visualizations created.")


def visualize_taiwan_healthcare():
    hospitals = pd.read_csv(PROCESSED_DIR / "taiwan_hospitals_clean.csv")
    emergency = pd.read_csv(PROCESSED_DIR / "taiwan_emergency_hospitals_clean.csv")
    institutions = pd.read_csv(PROCESSED_DIR / "taiwan_medical_institutions_clean.csv")

    hospital_county = hospitals["county"].value_counts()
    save_bar_chart(
        hospital_county,
        "Taiwan Hospital Count by County",
        "County",
        "Number of Hospitals",
        "taiwan_hospital_count_by_county.png"
    )

    emergency_levels = emergency["emergency_level"].value_counts()
    save_bar_chart(
        emergency_levels,
        "Emergency Hospital Classification",
        "Emergency Level",
        "Number of Hospitals",
        "taiwan_emergency_hospital_classification.png",
        rotation=0
    )

    institution_count = institutions["address"].str.extract(r"([\u4e00-\u9fff]{2,3}[市縣])")[0].value_counts()
    save_bar_chart(
        institution_count,
        "Medical Institution Distribution by City/County",
        "City/County",
        "Number of Institutions",
        "taiwan_medical_institution_distribution.png"
    )

    print("Taiwan healthcare visualizations created.")


def visualize_knowledge_base():
    df = pd.read_csv(PROCESSED_DIR / "healthcare_knowledge_base.csv")

    type_counts = df["knowledge_type"].value_counts()
    save_bar_chart(
        type_counts,
        "Unified Healthcare Knowledge Base Distribution",
        "Knowledge Type",
        "Number of Records",
        "knowledge_base_type_distribution.png"
    )

    print("Knowledge base visualization created.")


def main():
    print("=" * 70)
    print("PHASE 2: VISUALIZATION AND ANALYTICS SYSTEM")
    print("=" * 70)

    visualize_medquad()
    visualize_translation()
    visualize_taiwan_healthcare()
    visualize_knowledge_base()

    print("\nAll Phase 2 visualizations saved in:")
    print(OUTPUT_DIR)


if __name__ == "__main__":
    main()