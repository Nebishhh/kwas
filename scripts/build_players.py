"""Build src/data/players.json from data/raw/players.csv.

Source: Kaggle davidcariboo/player-scores (Transfermarkt).
Run: python3 scripts/build_players.py
"""
import csv
import json
from collections import Counter
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw" / "players.csv"
OUT = ROOT / "src" / "data" / "players.json"

# Ages are computed against this fixed date so the data never drifts.
AGE_REFERENCE_DATE = date(2025, 8, 15)  # start of the 2025/26 Premier League season
PL_COMPETITION_ID = "GB1"
# The raw file has stale "GB1" rows for relegated clubs; the real league has 20 clubs.
PL_CLUB_COUNT = 20
# Only the most valuable players can be picked as the mystery player (all stay searchable).
ANSWER_POOL_SIZE = 350


def age_on(dob: date, ref: date) -> int:
    return ref.year - dob.year - ((ref.month, ref.day) < (dob.month, dob.day))


def main() -> None:
    with RAW.open(newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        print("Columns:", reader.fieldnames)
        rows = list(reader)

    latest = max(int(r["last_season"]) for r in rows if r["last_season"])
    current = [
        r for r in rows
        if r["last_season"] == str(latest)
        and r["current_club_domestic_competition_id"] == PL_COMPETITION_ID
    ]
    counts = Counter(r["current_club_name"] for r in current)
    clubs = {name for name, _ in counts.most_common(PL_CLUB_COUNT)}

    players = []
    for r in current:
        if r["current_club_name"] not in clubs:
            continue
        if not (r["date_of_birth"] and r["position"] and r["sub_position"]
                and r["country_of_citizenship"]):
            continue
        dob = date.fromisoformat(r["date_of_birth"][:10])
        players.append({
            "id": int(r["player_id"]),
            "name": r["name"],
            "club": r["current_club_name"],
            "position": r["position"],
            "sub_position": r["sub_position"],
            "nationality": r["country_of_citizenship"],
            "age": age_on(dob, AGE_REFERENCE_DATE),
            "_mv": int(float(r["market_value_in_eur"] or 0)),
        })

    ranked = sorted(players, key=lambda p: (-p["_mv"], p["id"]))
    pool = {p["id"] for p in ranked[:ANSWER_POOL_SIZE]}
    for p in players:
        p["answer_pool"] = p["id"] in pool
        del p["_mv"]
    players.sort(key=lambda p: p["name"])

    payload = {
        "season": f"{latest}/{str(latest + 1)[-2:]}",
        "age_reference_date": AGE_REFERENCE_DATE.isoformat(),
        "players": players,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Latest season: {latest}; clubs: {len(clubs)}; players kept: {len(players)}")
    print(f"Answer pool: {len(pool)}")


if __name__ == "__main__":
    main()
