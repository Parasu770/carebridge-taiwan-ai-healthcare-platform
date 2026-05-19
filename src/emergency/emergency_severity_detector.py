import re


SEVERITY_RULES = [
    {
        "severity": "Critical",
        "keywords": [
            "cannot breathe", "difficulty breathing", "shortness of breath",
            "chest pain", "unconscious", "seizure", "stroke",
            "heart attack", "severe bleeding", "not breathing",
            "face drooping", "speech difficulty", "suicide", "self harm"
        ],
        "action": "Call emergency services or go to the emergency department immediately.",
        "warning": "This may be life-threatening."
    },
    {
        "severity": "High",
        "keywords": [
            "fracture", "broken bone", "unable to walk", "severe pain",
            "high fever", "blood in urine", "blurred vision",
            "burn injury", "pregnancy pain", "head injury"
        ],
        "action": "Visit an emergency department or urgent care as soon as possible.",
        "warning": "This may require urgent medical evaluation."
    },
    {
        "severity": "Medium",
        "keywords": [
            "fever", "vomiting", "diarrhea", "stomach pain",
            "abdominal pain", "dizziness", "headache",
            "ear pain", "urinary pain", "ankle swelling"
        ],
        "action": "Visit a doctor if symptoms continue, worsen, or affect daily activities.",
        "warning": "Monitor symptoms carefully."
    },
    {
        "severity": "Low",
        "keywords": [
            "cold", "cough", "skin rash", "itching",
            "tooth pain", "gum pain", "acne", "sore throat"
        ],
        "action": "Book a regular outpatient appointment if symptoms persist.",
        "warning": "Usually not an emergency, but seek care if symptoms worsen."
    }
]


SEVERITY_RANK = {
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


def detect_severity(user_input):
    text = normalize_text(user_input)
    matches = []

    for rule in SEVERITY_RULES:
        matched_keywords = []

        for keyword in rule["keywords"]:
            if keyword in text:
                matched_keywords.append(keyword)

        if matched_keywords:
            matches.append({
                "severity": rule["severity"],
                "matched_keywords": matched_keywords,
                "action": rule["action"],
                "warning": rule["warning"],
                "score": len(matched_keywords)
            })

    if not matches:
        return {
            "severity": "Low",
            "matched_keywords": [],
            "action": "Visit General Medicine if symptoms continue or you are unsure.",
            "warning": "Go to emergency department if symptoms are severe, sudden, or life-threatening.",
            "score": 0
        }

    matches = sorted(
        matches,
        key=lambda x: (SEVERITY_RANK.get(x["severity"], 0), x["score"]),
        reverse=True
    )

    return matches[0]


def format_severity(result):
    return f"""
Emergency Severity: {result['severity']}
Matched Keywords: {', '.join(result['matched_keywords']) if result['matched_keywords'] else 'None'}
Recommended Action: {result['action']}
Warning: {result['warning']}
Score: {result['score']}
"""


if __name__ == "__main__":
    print("=" * 70)
    print("PHASE 3B: EMERGENCY SEVERITY DETECTION")
    print("=" * 70)

    test_inputs = [
        "I have chest pain and difficulty breathing.",
        "I fell down and I think my ankle is fractured.",
        "I have fever and vomiting.",
        "I have cough and sore throat.",
        "My tooth is painful.",
        "I feel dizzy and have headache.",
        "My friend is unconscious.",
    ]

    for text in test_inputs:
        print("\nUser Input:", text)
        result = detect_severity(text)
        print(format_severity(result))