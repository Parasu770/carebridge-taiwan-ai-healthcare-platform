from pathlib import Path
import pandas as pd

BASE_DIR = Path("E:/healthcare_ai_platform")

DATA_PATHS = {
    "OPUS": BASE_DIR / "data/raw/opus",
    "Taiwan Healthcare": BASE_DIR / "data/raw/taiwan_healthcare",
    "MedQuAD": BASE_DIR / "data/raw/medquad",
    "MediQA": BASE_DIR / "data/raw/mediqa",
}

print("=" * 70)
print("HEALTHCARE AI PLATFORM - DATASET VERIFICATION")
print("=" * 70)

for name, path in DATA_PATHS.items():
    print(f"\n{name}")
    print("-" * 50)

    if not path.exists():
        print("❌ Folder not found:", path)
        continue

    print("✅ Folder found:", path)

    all_files = list(path.rglob("*"))
    files_only = [f for f in all_files if f.is_file()]

    print("Total files:", len(files_only))

    for f in files_only[:10]:
        print(" -", f.relative_to(path))

print("\n" + "=" * 70)
print("Checking Taiwan healthcare CSV/Excel files")
print("=" * 70)

taiwan_path = BASE_DIR / "data/raw/taiwan_healthcare"

for file in taiwan_path.rglob("*"):
    if file.is_file() and file.suffix.lower() in [".csv", ".xlsx", ".xls"]:
        print(f"\nFile: {file.name}")
        print("Path:", file)

        try:
            if file.suffix.lower() == ".csv":
                df = pd.read_csv(file, encoding="utf-8")
            else:
                df = pd.read_excel(file)

            print("Shape:", df.shape)
            print("Columns:", list(df.columns))
            print(df.head(3))

        except UnicodeDecodeError:
            try:
                df = pd.read_csv(file, encoding="big5")
                print("Shape:", df.shape)
                print("Columns:", list(df.columns))
                print(df.head(3))
            except Exception as e:
                print("❌ Could not read file:", e)

        except Exception as e:
            print("❌ Error:", e)