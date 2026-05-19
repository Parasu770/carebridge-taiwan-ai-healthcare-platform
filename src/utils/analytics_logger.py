import json
from pathlib import Path
from datetime import datetime


BASE_DIR = Path("E:/healthcare_ai_platform")
LOG_FILE = BASE_DIR / "data/analytics/usage_logs.json"


def log_event(event_type, payload):
    LOG_FILE.parent.mkdir(parents=True, exist_ok=True)

    if LOG_FILE.exists():
        with open(LOG_FILE, "r", encoding="utf-8") as f:
            logs = json.load(f)
    else:
        logs = []

    logs.append({
        "timestamp": datetime.now().isoformat(timespec="seconds"),
        "event_type": event_type,
        "payload": payload
    })

    with open(LOG_FILE, "w", encoding="utf-8") as f:
        json.dump(logs, f, ensure_ascii=False, indent=2)


def load_logs():
    if not LOG_FILE.exists():
        return []

    with open(LOG_FILE, "r", encoding="utf-8") as f:
        return json.load(f)