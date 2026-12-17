#!/usr/bin/env python3
"""Export Vietnam Food Composition DB to JSON files for the Astro static site."""
import json
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "api"
SHARD_DIR = OUT_DIR / "vietnam-nutrients"
DB_PATH = ROOT / "data" / "nutrition" / "nutrition_final_with_core.sqlite"
FALLBACK_FOODS = OUT_DIR / "vietnam-foods.json"
LEGACY_MONOLITH = OUT_DIR / "vietnam-nutrients.json"

OUT_DIR.mkdir(parents=True, exist_ok=True)


def remove_legacy_monolith() -> None:
    if LEGACY_MONOLITH.exists():
        LEGACY_MONOLITH.unlink()
        print(f"  Removed legacy {LEGACY_MONOLITH.relative_to(ROOT)}.")


def load_nutrients_from_shards():
    if not SHARD_DIR.exists():
        return []
    shard_files = sorted(SHARD_DIR.glob("*.json"))
    if not shard_files:
        return []
    nutrients_list = []
    for shard_path in shard_files:
        grouped = json.loads(shard_path.read_text(encoding="utf-8"))
        if isinstance(grouped, dict):
            for code in sorted(grouped.keys()):
                records = grouped[code]
                if isinstance(records, list):
                    nutrients_list.extend(records)
    return nutrients_list


def sanitize_food_rows(rows):
    cleaned = []
    seen_codes = set()
    excluded = []
    for item in rows:
        code = str(item.get("code") or "")
        name = str(item.get("name_vi") or "").strip()
        if not name or name.isdigit():
            excluded.append((code, name, "malformed_name"))
            continue
        if code and code in seen_codes:
            excluded.append((code, name, "duplicate_code"))
            continue
        if code:
            seen_codes.add(code)
        cleaned.append(item)
    return cleaned, excluded


def write_nutrient_shards(nutrients_list) -> None:
    SHARD_DIR.mkdir(parents=True, exist_ok=True)
    for stale in SHARD_DIR.glob("*.json"):
        stale.unlink()

    shards = {}
    for rec in nutrients_list:
        code = str(rec.get("code") or "")
        prefix = code[:2] if len(code) >= 2 else (code or "misc")
        if prefix not in shards:
            shards[prefix] = {}
        if code not in shards[prefix]:
            shards[prefix][code] = []
        shards[prefix][code].append(rec)

    for prefix, grouped in sorted(shards.items()):
        (SHARD_DIR / f"{prefix}.json").write_text(
            json.dumps(grouped, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
    print(f"  {len(shards)} nutrient shards written to {SHARD_DIR.relative_to(ROOT)}.")


def copy_fallback() -> None:
    if not FALLBACK_FOODS.exists():
        raise FileNotFoundError("Fallback public/api/vietnam-foods.json is missing.")

    nutrients_list = load_nutrients_from_shards()
    if not nutrients_list:
        raise FileNotFoundError("Fallback nutrient shards are missing from public/api/vietnam-nutrients/.")

    foods_list = json.loads(FALLBACK_FOODS.read_text(encoding="utf-8"))
    foods_list, excluded = sanitize_food_rows(foods_list)
    FALLBACK_FOODS.write_text(json.dumps(foods_list, ensure_ascii=False, indent=1), encoding="utf-8")
    remove_legacy_monolith()
    write_nutrient_shards(nutrients_list)
    print("[export_vietnam_json] sqlite3 unavailable, reused checked-in JSON exports and nutrient shards.")
    print(f"  Foods: {len(foods_list)}")
    print(f"  Excluded malformed/duplicate rows: {len(excluded)}")
    print(f"  Nutrients: {len(nutrients_list)}")


try:
    import sqlite3
except Exception:
    copy_fallback()
    raise SystemExit(0)

if not DB_PATH.exists():
    copy_fallback()
    raise SystemExit(0)

db = sqlite3.connect(DB_PATH)
db.row_factory = sqlite3.Row

# ── 1. Foods (core nutrition) ──
print("Exporting foods...")
rows = db.execute("SELECT * FROM nutrition_core ORDER BY stt").fetchall()
foods_list = []
raw_foods = []
for r in rows:
    d = dict(r)
    d.pop("per", None)
    for k, v in d.items():
        if v is None:
            d[k] = None
    raw_foods.append(d)

foods_list, excluded_source_rows = sanitize_food_rows(raw_foods)

(OUT_DIR / "vietnam-foods.json").write_text(
    json.dumps(foods_list, ensure_ascii=False, indent=1),
    encoding="utf-8",
)
print(f"  {len(foods_list)} foods written.")
print(f"  {len(excluded_source_rows)} malformed/duplicate source rows excluded from public lookup.")

# ── 2. All nutrients ──
print("Exporting nutrients...")
rows = db.execute("SELECT * FROM nutrients ORDER BY stt, id").fetchall()
nutrients_list = []
for r in rows:
    d = dict(r)
    for k, v in d.items():
        if v is None:
            d[k] = None
    nutrients_list.append(d)

remove_legacy_monolith()
print(f"  {len(nutrients_list)} nutrient records sharded.")
write_nutrient_shards(nutrients_list)

print("\nDone.")
db.close()
