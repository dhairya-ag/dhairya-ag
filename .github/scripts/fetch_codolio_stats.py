from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen
import json

PROFILE_NAME = "dhairya0403"
PROFILE_URL = "https://codolio.com/profile/" + PROFILE_NAME
PROFILE_API_URL = "https://api.codolio.com/profile?userKey=" + PROFILE_NAME
ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "codolio-stats.json"


def fetch_count():
    request = Request(
        PROFILE_API_URL,
        headers={
            "Accept": "application/json",
            "Referer": PROFILE_URL,
            "User-Agent": "DhairyaPortfolioStats/1.0",
        },
    )
    with urlopen(request, timeout=30) as response:
        payload = json.loads(response.read().decode("utf-8"))

    profile = payload.get("data") or {}
    if profile.get("profileName") != PROFILE_NAME:
        raise RuntimeError("Codolio returned a different profile.")
    platform_profiles = (profile.get("platformProfiles") or {}).get("platformProfiles")
    if not isinstance(platform_profiles, list):
        raise RuntimeError("Codolio profile stats were not available.")

    counts = []
    for platform in platform_profiles:
        stats = platform.get("totalQuestionStats") or {}
        value = stats.get("totalQuestionCounts")
        if value is not None:
            count = int(value)
            if count < 0:
                raise RuntimeError("Codolio returned an invalid solved count.")
            counts.append(count)
    if not counts:
        raise RuntimeError("Codolio returned no platform solved counts.")
    return sum(counts)


def main():
    count = fetch_count()
    previous = {}
    if OUTPUT.exists():
        try:
            previous = json.loads(OUTPUT.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            previous = {}

    if previous.get("questionsSolved") == count:
        print("Codolio total unchanged: " + str(count))
        return

    snapshot = {
        "questionsSolved": count,
        "source": PROFILE_URL,
        "updatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
    }
    OUTPUT.write_text(json.dumps(snapshot, indent=2) + chr(10), encoding="utf-8")
    print("Updated Codolio total: " + str(count))


if __name__ == "__main__":
    main()
