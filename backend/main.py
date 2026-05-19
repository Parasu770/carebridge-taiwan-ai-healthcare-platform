from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

import sys
import math
from pathlib import Path

import pandas as pd

from src.translation.dataset_translator import DatasetTranslator
from src.translation.nllb_translator import NLLBTranslator
from src.utils.analytics_logger import log_event, load_logs


BASE_DIR = Path("E:/healthcare_ai_platform")
SRC_DIR = BASE_DIR / "src"

sys.path.append(str(SRC_DIR))
sys.path.append(str(SRC_DIR / "retrieval"))

from recommendation.department_recommender import recommend_department
from emergency.emergency_severity_detector import detect_severity
from healthcare_assistant import healthcare_assistant
from evidence_response_generator import generate_evidence_based_response


app = FastAPI(
    title="Multilingual Healthcare AI Assistant",
    description="Evidence-based healthcare navigation assistant for foreigners in Taiwan",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


dataset_translator = DatasetTranslator()
nllb_translator = NLLBTranslator()


class UserQuery(BaseModel):
    query: str


class TranslationQuery(BaseModel):
    text: str
    source_language: str
    target_language: str


@app.get("/")
def home():
    return {
        "message": "Healthcare AI Assistant Backend is running",
        "status": "success"
    }


@app.post("/translate")
def translate_text(query: TranslationQuery):
    dataset_result = dataset_translator.translate(
        query.text,
        query.source_language,
        query.target_language
    )

    if dataset_result["status"] in ["verified_translation", "dataset_translation"]:
        log_event(
            "translation",
            {
                "source_language": query.source_language,
                "target_language": query.target_language,
                "translation_source": dataset_result["source"],
                "status": dataset_result["status"],
            }
        )

        return {
            "source_text": query.text,
            "source_language": query.source_language,
            "target_language": query.target_language,
            "translated_text": dataset_result["translated_text"],
            "pinyin": "",
            "status": dataset_result["status"],
            "source": dataset_result["source"],
            "confidence": dataset_result["confidence"],
            "safety_note": "Translation retrieved from verified or dataset-backed translation memory."
        }

    try:
        translated_text = nllb_translator.translate(
            query.text,
            query.source_language,
            query.target_language
        )

        log_event(
            "translation",
            {
                "source_language": query.source_language,
                "target_language": query.target_language,
                "translation_source": "NLLB",
                "status": "ai_fallback_translation"
            }
        )

        return {
            "source_text": query.text,
            "source_language": query.source_language,
            "target_language": query.target_language,
            "translated_text": translated_text,
            "pinyin": "",
            "status": "ai_fallback_translation_nllb",
            "source": "NLLB",
            "confidence": 0.0,
            "safety_note": "AI fallback translation. Please verify in medical situations."
        }

    except Exception as e:
        return {
            "source_text": query.text,
            "source_language": query.source_language,
            "target_language": query.target_language,
            "translated_text": "Translation failed. Please try again.",
            "pinyin": "",
            "status": "translation_error",
            "source": "none",
            "confidence": 0.0,
            "error": str(e)
        }


@app.post("/recommend")
def recommend(query: UserQuery):
    return recommend_department(query.query)


@app.post("/severity")
def severity(query: UserQuery):
    return detect_severity(query.query)


@app.post("/healthcare-assistant")
def assistant(query: UserQuery):
    return healthcare_assistant(query.query)


@app.post("/evidence-response")
def evidence_response(query: UserQuery):
    return generate_evidence_based_response(query.query)


@app.get("/hospitals")
def get_hospitals():
    hospital_file = BASE_DIR / "data/processed/taiwan_hospitals_clean.csv"
    emergency_file = BASE_DIR / "data/processed/taiwan_emergency_hospitals_clean.csv"
    details_file = BASE_DIR / "data/processed/hospital_verified_details.csv"

    hospitals = pd.read_csv(hospital_file)
    emergency = pd.read_csv(emergency_file)

    if details_file.exists():
        details = pd.read_csv(details_file)
    else:
        details = pd.DataFrame()

    details_map = {}
    if not details.empty:
        for _, row in details.iterrows():
            details_map[str(row.get("name", "")).strip()] = row

    hospital_records = []

    for _, row in hospitals.iterrows():
        name = str(row.get("hospital_name", "")).strip()
        detail = details_map.get(name)

        hospital_records.append({
            "name": name,
            "english_name": str(detail.get("english_name", "")) if detail is not None else "",
            "address": str(row.get("address", "")),
            "phone": str(row.get("phone", "")),
            "county": str(row.get("county", "")),
            "emergency_level": "General Hospital",
            "logo_url": str(detail.get("logo_url", "")) if detail is not None else "",
            "official_website": str(detail.get("official_website", "")) if detail is not None else "",
            "opening_hours": str(detail.get("opening_hours", "")) if detail is not None else "Please verify from hospital",
            "short_description": str(detail.get("short_description", "")) if detail is not None else "Verified hospital record from Taiwan healthcare dataset.",
            "place": str(detail.get("place", "")) if detail is not None else str(row.get("county", "")),
            "language_support": str(detail.get("language_support", "")) if detail is not None else "Please verify from hospital",
            "map_url": f"https://www.google.com/maps/search/?api=1&query={row.get('address', '')}"
        })

    for _, row in emergency.iterrows():
        name = str(row.get("hospital_name", "")).strip()
        detail = details_map.get(name)

        hospital_records.append({
            "name": name,
            "english_name": str(detail.get("english_name", "")) if detail is not None else "",
            "address": "New Taipei City, Taiwan",
            "phone": "Not available",
            "county": "New Taipei City",
            "emergency_level": str(row.get("emergency_level", "")),
            "logo_url": str(detail.get("logo_url", "")) if detail is not None else "",
            "official_website": str(detail.get("official_website", "")) if detail is not None else "",
            "opening_hours": str(detail.get("opening_hours", "")) if detail is not None else "Please verify from hospital",
            "short_description": str(detail.get("short_description", "")) if detail is not None else "Emergency hospital record from Taiwan healthcare dataset.",
            "place": str(detail.get("place", "")) if detail is not None else "New Taipei City",
            "language_support": str(detail.get("language_support", "")) if detail is not None else "Please verify from hospital",
            "map_url": f"https://www.google.com/maps/search/?api=1&query={name}+New+Taipei+City+Taiwan"
        })

    return hospital_records


@app.post("/smart-healthcare-assistant")
def smart_healthcare_assistant(query: UserQuery):
    assistant_result = healthcare_assistant(query.query)
    evidence_result = generate_evidence_based_response(query.query, top_k=3)

    log_event(
        "assistant_query",
        {
            "query": query.query,
            "recommended_department": assistant_result.get("recommended_department"),
            "emergency_severity": assistant_result.get("emergency_severity"),
            "evidence_status": evidence_result.get("status"),
        }
    )

    return {
        "user_query": query.query,
        "recommended_department": assistant_result.get("recommended_department"),
        "emergency_severity": assistant_result.get("emergency_severity"),
        "department_reason": assistant_result.get("department_reason"),
        "next_action": assistant_result.get("department_next_action"),
        "emergency_action": assistant_result.get("emergency_action"),
        "emergency_warning": assistant_result.get("emergency_warning"),
        "doctor_message_english": assistant_result.get("doctor_message_english"),
        "doctor_message_chinese": assistant_result.get("doctor_message_chinese"),
        "doctor_message_pinyin": assistant_result.get("doctor_message_pinyin"),
        "evidence_status": evidence_result.get("status"),
        "evidence_response": evidence_result.get("response"),
        "evidence_records": evidence_result.get("evidence", []),
        "safety_note": (
            "This system provides healthcare navigation support only. "
            "It does not replace doctors or emergency medical services."
        )
    }


def calculate_distance_km(lat1, lon1, lat2, lon2):
    r = 6371
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    delta_phi = math.radians(lat2 - lat1)
    delta_lambda = math.radians(lon2 - lon1)

    a = (
        math.sin(delta_phi / 2) ** 2
        + math.cos(phi1)
        * math.cos(phi2)
        * math.sin(delta_lambda / 2) ** 2
    )

    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return round(r * c, 2)


@app.get("/recommend-hospitals")
def recommend_hospitals(
    department: str = "",
    severity: str = "",
    user_lat: float | None = None,
    user_lng: float | None = None
):
    try:
        hospital_file = BASE_DIR / "data/hospitals/taiwan_hospitals.csv"
        df = pd.read_csv(hospital_file)

        severity_priority_departments = {
            "Critical": ["Emergency Medicine", "Cardiology", "Trauma", "ICU"],
            "High": ["Emergency Medicine", "Orthopedics", "Neurology"],
            "Medium": ["Internal Medicine", "Neurology", "Gastroenterology"],
            "Low": ["General Medicine", "Dermatology", "Dental", "Dentistry"],
        }

        if department:
            df = df[
                df["department"]
                .astype(str)
                .str.contains(department, case=False, na=False)
            ]

        hospitals = []

        for _, row in df.iterrows():
            distance_km = None
            priority_score = 0

            hospital_department = str(row.get("department", ""))

            if severity in severity_priority_departments:
                if hospital_department in severity_priority_departments[severity]:
                    priority_score += 100

            if department:
                if department.lower() in hospital_department.lower():
                    priority_score += 50

            if user_lat is not None and user_lng is not None:
                try:
                    distance_km = calculate_distance_km(
                        user_lat,
                        user_lng,
                        float(row.get("latitude")),
                        float(row.get("longitude"))
                    )
                except Exception:
                    distance_km = None

            hospitals.append({
                "name": row.get("name", ""),
                "city": row.get("city", ""),
                "address": row.get("address", ""),
                "department": row.get("department", ""),
                "phone": row.get("phone", ""),
                "website": row.get("website", ""),
                "google_maps": row.get("google_maps", ""),
                "description": row.get("description", ""),
                "latitude": row.get("latitude", ""),
                "longitude": row.get("longitude", ""),
                "distance_km": distance_km,
                "severity_supported": severity,
                "priority_score": priority_score,
            })

        hospitals = sorted(
            hospitals,
            key=lambda x: (
                -x["priority_score"],
                x["distance_km"] if x["distance_km"] is not None else 9999
            )
        )

        return {
            "recommended_department": department,
            "emergency_severity": severity,
            "total_hospitals": len(hospitals),
            "location_used": user_lat is not None and user_lng is not None,
            "hospitals": hospitals
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }


@app.get("/analytics-summary")
def analytics_summary():
    logs = load_logs()

    assistant_queries = [
        log for log in logs
        if log["event_type"] == "assistant_query"
    ]

    translations = [
        log for log in logs
        if log["event_type"] == "translation"
    ]

    critical_cases = [
        log for log in assistant_queries
        if log["payload"].get("emergency_severity") == "Critical"
    ]

    departments = {}

    for log in assistant_queries:
        dept = log["payload"].get("recommended_department", "Unknown")
        departments[dept] = departments.get(dept, 0) + 1

    translation_sources = {}

    for log in translations:
        src = log["payload"].get("translation_source", "Unknown")
        translation_sources[src] = translation_sources.get(src, 0) + 1

    return {
        "total_queries": len(assistant_queries),
        "total_translations": len(translations),
        "critical_cases": len(critical_cases),
        "department_usage": departments,
        "translation_sources": translation_sources,
        "recent_logs": logs[-10:]
    }