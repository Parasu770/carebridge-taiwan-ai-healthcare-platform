from pathlib import Path
import pandas as pd
import re


BASE_DIR = Path("E:/healthcare_ai_platform")
KNOWLEDGE_FILE = BASE_DIR / "data/knowledge_base/symptom_department_extended.csv"


URGENCY_RANK = {
    "Critical": 4,
    "High": 3,
    "Medium": 2,
    "Low": 1
}


def normalize_text(text):
    text = str(text).lower()
    text = re.sub(r"[^a-zA-Z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def load_knowledge_base():
    if not KNOWLEDGE_FILE.exists():
        raise FileNotFoundError(f"Knowledge file not found: {KNOWLEDGE_FILE}")

    df = pd.read_csv(KNOWLEDGE_FILE)
    df["symptom_normalized"] = df["symptom"].apply(normalize_text)
    return df


def recommend_department(user_input):
    df = load_knowledge_base()
    text = normalize_text(user_input)

    matches = []

    for _, row in df.iterrows():
        symptom = row["symptom_normalized"]

        score = 0

        if symptom in text:
            score += 5

        symptom_words = symptom.split()
        matched_words = [word for word in symptom_words if word in text]

        score += len(matched_words)

        if score > 0:
            matches.append({
                "symptom": row["symptom"],
                "condition_type": row["condition_type"],
                "department": row["recommended_department"],
                "urgency": row["urgency"],
                "reason": row["reason"],
                "next_action": row["next_action"],
                "emergency_warning": row["emergency_warning"],
                "score": score
            })

    if not matches:
        return {
            "symptom": "Unknown",
            "condition_type": "General",
            "department": "General Medicine",
            "urgency": "Low",
            "reason": "No specific symptom pattern was detected.",
            "next_action": "Visit General Medicine as the first point of care.",
            "emergency_warning": "Go to emergency department if symptoms are severe, sudden, or life-threatening.",
            "score": 0
        }

    matches = sorted(
        matches,
        key=lambda x: (URGENCY_RANK.get(x["urgency"], 0), x["score"]),
        reverse=True
    )

    return matches[0]


def format_recommendation(result):
    return f"""
Detected Symptom: {result['symptom']}
Condition Type: {result['condition_type']}
Recommended Department: {result['department']}
Urgency Level: {result['urgency']}
Reason: {result['reason']}
Next Action: {result['next_action']}
Emergency Warning: {result['emergency_warning']}
Match Score: {result['score']}
"""


if __name__ == "__main__":
    print("=" * 70)
    print("PHASE 3A-2: EXTENDED DEPARTMENT RECOMMENDATION ENGINE")
    print("=" * 70)

    test_inputs = [
        "I fell down and my ankle is swollen.",
        "I have severe chest pain and difficulty breathing.",
        "I have fever and cough.",
        "My stomach is painful and I feel vomiting.",
        "I have skin rash and itching.",
        "My tooth is painful.",
        "I have headache and numbness.",
        "I have pain when urinating.",
        "I feel depressed and anxious.",
        "My vision suddenly became blurry."
    ]

    for text in test_inputs:
        print("\nUser Input:", text)
        result = recommend_department(text)
        print(format_recommendation(result))