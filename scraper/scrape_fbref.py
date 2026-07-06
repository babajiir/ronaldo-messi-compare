import json
import time
from curl_cffi import requests
from bs4 import BeautifulSoup
from config import PLAYERS, FBREF_BASE, COMPETITION_TYPE_MAP, HEADERS, REQUEST_DELAY


def fetch_player_page(player_key):
    player = PLAYERS[player_key]
    url = f"{FBREF_BASE}/{player['fbref_id']}/{player['name']}-Stats"
    print(f"  Fetching {player['full_name']}...")
    resp = requests.get(url, headers=HEADERS, impersonate="chrome120")
    resp.raise_for_status()
    time.sleep(REQUEST_DELAY)
    return BeautifulSoup(resp.text, "lxml")


def parse_competition_name(th):
    a = th.find("a")
    if a:
        return a.get_text(strip=True)
    return th.get_text(strip=True)


def parse_standard_stats(soup, player_key):
    stats = []
    table = soup.find("table", id="stats_standard_9")
    if not table:
        table = soup.find("table", {"id": lambda x: x and "stats_standard" in x})
    if not table:
        print("  WARNING: Could not find standard stats table")
        return stats

    tbody = table.find("tbody")
    if not tbody:
        return stats

    for row in tbody.find_all("tr"):
        if "class" in row.attrs and ("thead" in row.attrs.get("class", []) or "spacer" in row.attrs.get("class", [])):
            continue

        th = row.find("th")
        if not th or not th.get("data-stat"):
            continue

        competition_cell = row.find("td", {"data-stat": "comp"})
        if not competition_cell:
            continue

        competition = competition_cell.get_text(strip=True)
        season_cell = row.find("th", {"data-stat": "season"})
        season = season_cell.get_text(strip=True) if season_cell else ""

        club_cell = row.find("td", {"data-stat": "team"})
        club = club_cell.get_text(strip=True) if club_cell else ""

        if not season or not competition:
            continue

        def get_val(stat):
            cell = row.find("td", {"data-stat": stat})
            if cell and cell.get_text(strip=True):
                try:
                    return int(cell.get_text(strip=True))
                except ValueError:
                    pass
            return 0

        def get_float_val(stat):
            cell = row.find("td", {"data-stat": stat})
            if cell and cell.get_text(strip=True):
                try:
                    return float(cell.get_text(strip=True))
                except ValueError:
                    pass
            return 0.0

        competition_type = COMPETITION_TYPE_MAP.get(competition, "other")
        goals = get_val("goals")
        assists = get_val("assists")
        apps = get_val("games")
        minutes = get_val("minutes")

        stat_entry = {
            "season": season,
            "club": club,
            "competition": competition,
            "competition_type": competition_type,
            "goals": goals,
            "apps": apps,
            "minutes": minutes,
            "penalties": get_val("pens_made") if get_val("pens_made") else 0,
            "free_kicks": 0,
            "headers": 0,
            "assists": assists,
        }
        stats.append(stat_entry)

    return stats


def scrape_all():
    print("=" * 60)
    print("FBref Scraper - Messi vs Ronaldo")
    print("=" * 60)

    all_data = {}
    for player_key in PLAYERS:
        soup = fetch_player_page(player_key)
        stats = parse_standard_stats(soup, player_key)
        all_data[player_key] = stats
        print(f"  Found {len(stats)} season entries for {PLAYERS[player_key]['full_name']}")

    output_path = "../src/data/goals.json"
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(all_data, f, indent=2, ensure_ascii=False)
    print(f"\nData written to {output_path}")
    print("Done!")


if __name__ == "__main__":
    scrape_all()
