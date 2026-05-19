from recommendation.department_recommender import recommend_department
from emergency.emergency_severity_detector import detect_severity


EMERGENCY_PHRASES = {
    "ankle": {
        "english": "I fell down and my ankle is swollen.",
        "traditional_chinese": "我摔倒了，我的腳踝腫了。",
        "pinyin": "Wǒ shuāidǎo le, wǒ de jiǎohuái zhǒng le."
    },
    "fracture": {
        "english": "I think I may have a fracture.",
        "traditional_chinese": "我覺得我可能骨折了。",
        "pinyin": "Wǒ juéde wǒ kěnéng gǔzhé le."
    },
    "chest pain": {
        "english": "I have severe chest pain.",
        "traditional_chinese": "我胸口很痛。",
        "pinyin": "Wǒ xiōngkǒu hěn tòng."
    },
    "breathing": {
        "english": "I have difficulty breathing.",
        "traditional_chinese": "我呼吸困難。",
        "pinyin": "Wǒ hūxī kùnnán."
    },
    "fever": {
        "english": "I have a fever.",
        "traditional_chinese": "我發燒了。",
        "pinyin": "Wǒ fāshāo le."
    },
    "default": {
        "english": "I need to see a doctor.",
        "traditional_chinese": "我需要看醫生。",
        "pinyin": "Wǒ xūyào kàn yīshēng."
    }
}


def get_emergency_phrase(user_input):
    text = user_input.lower()

    for key, phrase in EMERGENCY_PHRASES.items():
        if key != "default" and key in text:
            return phrase

    return EMERGENCY_PHRASES["default"]


def healthcare_assistant(user_input):
    department_result = recommend_department(user_input)
    severity_result = detect_severity(user_input)
    phrase = get_emergency_phrase(user_input)

    response = {
        "user_input": user_input,
        "recommended_department": department_result["department"],
        "department_reason": department_result["reason"],
        "department_next_action": department_result["next_action"],
        "department_emergency_warning": department_result["emergency_warning"],
        "detected_condition_type": department_result["condition_type"],
        "detected_symptom": department_result["symptom"],
        "emergency_severity": severity_result["severity"],
        "emergency_action": severity_result["action"],
        "emergency_warning": severity_result["warning"],
        "matched_emergency_keywords": severity_result["matched_keywords"],
        "doctor_message_english": phrase["english"],
        "doctor_message_chinese": phrase["traditional_chinese"],
        "doctor_message_pinyin": phrase["pinyin"],
        "safety_note": "This system does not provide medical diagnosis. It provides healthcare navigation support only."
    }

    return response


def print_response(response):
    print("\n" + "=" * 70)
    print("HEALTHCARE ASSISTANT RESPONSE")
    print("=" * 70)

    print("\nUser Input:")
    print(response["user_input"])

    print("\nDetected Symptom:")
    print(response["detected_symptom"])

    print("\nCondition Type:")
    print(response["detected_condition_type"])

    print("\nRecommended Department:")
    print(response["recommended_department"])

    print("\nEmergency Severity:")
    print(response["emergency_severity"])

    print("\nReason:")
    print(response["department_reason"])

    print("\nNext Action:")
    print(response["department_next_action"])

    print("\nEmergency Warning:")
    print(response["department_emergency_warning"])

    print("\nDoctor Communication Message:")
    print("English:", response["doctor_message_english"])
    print("Chinese:", response["doctor_message_chinese"])
    print("Pinyin:", response["doctor_message_pinyin"])

    print("\nSafety Note:")
    print(response["safety_note"])


if __name__ == "__main__":
    print("=" * 70)
    print("PHASE 3C: INTEGRATED HEALTHCARE ASSISTANT ENGINE")
    print("=" * 70)

    test_inputs = [
        "I fell down and my ankle is swollen.",
        "I have severe chest pain and difficulty breathing.",
        "I have fever and cough.",
        "My stomach is painful and I feel vomiting.",
        "My tooth is painful.",
    ]

    for text in test_inputs:
        result = healthcare_assistant(text)
        print_response(result)