from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen
import json
import re

PROFILE_URL = "https://codolio.com/profile/dhairya0403"
ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "codolio-stats.json"


class QuestionsSolvedParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.active = False
        self.div_depth = 0
        self.text = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if not self.active and tag == "div" and attributes.get("id") == "total_questions":
            self.active = True
            self.div_depth = 1
        elif self.active and tag == "div":
            self.div_depth += 1

    def handle_endtag(self, tag):
        if self.active and tag == "div":
            self.div_depth -= 1
            if self.div_depth == 0:
                self.active = False

    def handle_data(self, data):
        if self.active:
            self.text.append(data)


def inspect_profile_chunks(html):
    paths = sorted(set(re.findall(r"static/chunks/[^ ]+?\.js", html)))
    print(f"Inspecting {len(paths)} Codolio page chunks for public profile data routes.")
    for path in paths:
        try:
            request = Request("https://codolio.com/_next/" + path, headers={"User-Agent": "Mozilla/5.0"})
            with urlopen(request, timeout=15) as response:
                chunk = response.read().decode("utf-8", errors="replace")
        except Exception as error:
            print(f"Could not inspect chunk {path}: {type(error).__name__}")
            continue
        if "profile" in path.lower():
            print(f"Profile route chunk: {path}")
            start = 0
            while True:
                position = chunk.find("api.codolio.com", start)
                if position < 0:
                    break
                print(chunk[max(0, position - 220):position + 420])
                start = position + len("api.codolio.com")
            for marker in ("totalQuestionStats", "totalQuestionCounts"):
                position = chunk.find(marker)
                if position >= 0:
                    print(f"Profile data shape: {chunk[max(0, position - 180):position + 420]}")


def fetch_count():
    request = Request(
        PROFILE_URL,
        headers={
            "Accept": "text/html",
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        },
    )
    with urlopen(request, timeout=30) as response:
        html = response.read().decode("utf-8", errors="replace")

    parser = QuestionsSolvedParser()
    parser.feed(html)
    words = " ".join(parser.text).split()
    for index, word in enumerate(words[:-2]):
        if word.lower() == "questions" and words[index + 1].lower() == "solved":
            count_text = words[index + 2].replace(",", "")
            if count_text.isdecimal():
                return int(count_text)
    match = re.search(
        r'<div[^>]*id="total_questions"[^>]*>.*?<span[^>]*>\s*([0-9][0-9,]*)\s*</span>',
        html,
        re.IGNORECASE | re.DOTALL,
    )
    if match:
        return int(match.group(1).replace(",", ""))
    title = re.search(r"<title[^>]*>(.*?)</title>", html, re.IGNORECASE | re.DOTALL)
    page_title = title.group(1).strip() if title else html[:200]
    inspect_profile_chunks(html)
    raise RuntimeError("Codolio total not found; response page: " + page_title)


def main():
    count = fetch_count()
    previous = {}
    if OUTPUT.exists():
        try:
            previous = json.loads(OUTPUT.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            previous = {}

    if previous.get("questionsSolved") == count:
        print(f"Codolio total unchanged: {count}")
        return

    snapshot = {
        "questionsSolved": count,
        "source": PROFILE_URL,
        "updatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
    }
    OUTPUT.write_text(json.dumps(snapshot, indent=2) + chr(10), encoding="utf-8")
    print(f"Updated Codolio total: {count}")


if __name__ == "__main__":
    main()
