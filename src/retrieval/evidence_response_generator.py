from medical_search import search_medical_knowledge


STRONG_CONFIDENCE_DISTANCE = 0.95
WEAK_CONFIDENCE_DISTANCE = 1.05

MEDICAL_KEYWORDS = [
    "pain", "fever", "cough", "breathing", "chest",
    "tooth", "ankle", "headache", "vomiting",
    "depression", "anxiety", "rash", "injury",
    "fracture", "swelling", "infection", "bleeding",
    "dizziness", "numbness", "burn", "vision",
    "stomach", "diarrhea", "throat", "ear"
]


def extract_input_response(document):
    input_text = ""
    response_text = ""

    if "Input:" in document and "Response:" in document:
        parts = document.split("Response:", 1)
        input_text = parts[0].replace("Input:", "").strip()
        response_text = parts[1].strip()
    else:
        response_text = document.strip()

    return input_text, response_text


def has_medical_keyword(user_query):
    query_lower = user_query.lower()
    return any(keyword in query_lower for keyword in MEDICAL_KEYWORDS)


def get_reliable_results(results, user_query):
    reliable_results = []

    for item in results:
        distance = item["distance"]

        if distance <= STRONG_CONFIDENCE_DISTANCE:
            reliable_results.append(item)

    if not reliable_results and results:
        best = results[0]

        if has_medical_keyword(user_query) and best["distance"] <= WEAK_CONFIDENCE_DISTANCE:
            reliable_results.append(best)

    return reliable_results


def generate_evidence_based_response(user_query, top_k=3):
    results = search_medical_knowledge(user_query, top_k=top_k)

    reliable_results = get_reliable_results(results, user_query)

    if not reliable_results:
        return {
            "user_query": user_query,
            "status": "insufficient_evidence",
            "response": (
                "I could not find enough information in the verified knowledge base. "
                "Please consult a healthcare professional or visit a hospital if symptoms are serious."
            ),
            "evidence": [],
            "safety_note": (
                "This system does not provide diagnosis or treatment. "
                "It only provides healthcare navigation support based on stored records."
            )
        }

    evidence_list = []

    for item in reliable_results:
        input_text, response_text = extract_input_response(item["document"])

        evidence_list.append({
            "rank": item["rank"],
            "distance": item["distance"],
            "knowledge_type": item["metadata"].get("knowledge_type"),
            "category": item["metadata"].get("category"),
            "focus": item["metadata"].get("focus"),
            "record_input": input_text,
            "record_response": response_text
        })

    best = evidence_list[0]

    response = (
        "Based on the retrieved verified healthcare record, "
        + best["record_response"]
    )

    return {
        "user_query": user_query,
        "status": "evidence_found",
        "response": response,
        "evidence": evidence_list,
        "safety_note": (
            "This system does not provide diagnosis or treatment. "
            "It only summarizes and retrieves information from the verified knowledge base."
        )
    }


def print_evidence_response(output):
    print("\n" + "=" * 70)
    print("EVIDENCE-BASED MEDICAL RESPONSE")
    print("=" * 70)

    print("\nUser Query:")
    print(output["user_query"])

    print("\nStatus:")
    print(output["status"])

    print("\nSystem Response:")
    print(output["response"])

    print("\nEvidence Records:")
    if not output["evidence"]:
        print("No reliable evidence found.")
    else:
        for ev in output["evidence"]:
            print("\n" + "-" * 70)
            print("Rank:", ev["rank"])
            print("Distance:", round(ev["distance"], 4))
            print("Knowledge Type:", ev["knowledge_type"])
            print("Category:", ev["category"])
            print("Focus:", ev["focus"])
            print("Record Input:", ev["record_input"])
            print("Record Response:", ev["record_response"][:800])

    print("\nSafety Note:")
    print(output["safety_note"])


if __name__ == "__main__":
    print("=" * 70)
    print("PHASE 3F: EVIDENCE-BASED RESPONSE GENERATOR")
    print("=" * 70)

    test_queries = [
        "I fell down and my ankle is swollen",
        "I have chest pain and breathing difficulty",
        "I have fever and cough",
        "My tooth is painful",
        "I feel depressed and anxious",
        "I have a completely unknown symptom xyzabc"
    ]

    for query in test_queries:
        output = generate_evidence_based_response(query, top_k=3)
        print_evidence_response(output)