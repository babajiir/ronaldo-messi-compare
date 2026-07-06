import json
import time
import requests
from bs4 import BeautifulSoup
from config import PLAYERS, FBREF_BASE, HEADERS, REQUEST_DELAY


def fetch_player_page(player_key):
    player = PLAYERS[player_key]
    url = f"{FBREF_BASE}/{player['fbref_id']}/{player['name']}-Stats"
    print(f"  Fetching {player['full_name']} teammates...")
    resp = requests.get(url, headers=HEADERS)
    resp.raise_for_status()
    time.sleep(REQUEST_DELAY)
    return BeautifulSoup(resp.text, "lxml")


def find_squad_links(soup):
    squad_links = set()
    for a in soup.find_all("a", href=True):
        href = a["href"]
        if "/squads/" in href and href.endswith("-Stats"):
            squad_links.add(href)
    return list(squad_links)


def fetch_squad_players(squad_url):
    url = f"https://fbref.com{squad_url}"
    try:
        resp = requests.get(url, headers=HEADERS)
        resp.raise_for_status()
        time.sleep(REQUEST_DELAY)
        soup = BeautifulSoup(resp.text, "lxml")
        players = []
        table = soup.find("table", {"id": lambda x: x and "stats_standard" in x})
        if table:
            tbody = table.find("tbody")
            if tbody:
                for row in tbody.find_all("tr"):
                    th = row.find("th", {"data-stat": "player"})
                    if th:
                        a = th.find("a")
                        if a:
                            players.append(a.get_text(strip=True))
        return players
    except Exception as e:
        print(f"    Error fetching squad: {e}")
        return []


def scrape_teammates():
    print("=" * 60)
    print("Teammates Scraper")
    print("=" * 60)

    result = {"lionel_messi": [], "cristiano_ronaldo": [], "mutual": []}
    all_squad_players = {}

    for player_key in PLAYERS:
        soup = fetch_player_page(player_key)
        squad_links = find_squad_links(soup)
        print(f"  Found {len(squad_links)} squad links")

        teammate_counts = {}
        for link in squad_links[:10]:
            players = fetch_squad_players(link)
            for p in players:
                teammate_counts[p] = teammate_counts.get(p, 0) + 1

        sorted_teammates = sorted(
            [{"name": k, "matchesTogether": v} for k, v in teammate_counts.items() if k != PLAYERS[player_key]["full_name"]],
            key=lambda x: x["matchesTogether"],
            reverse=True,
        )[:50]

        result[player_key] = sorted_teammates
        all_squad_players[player_key] = set(teammate_counts.keys())
        print(f"  Found {len(sorted_teammates)} teammates for {PLAYERS[player_key]['full_name']}")

    messi_set = all_squad_players.get("lionel_messi", set())
    ronaldo_set = all_squad_players.get("cristiano_ronaldo", set())
    mutual_names = messi_set & ronaldo_set
    result["mutual"] = [
        {"name": name, "messi_seasons": 0, "ronaldo_seasons": 0}
        for name in sorted(mutual_names)
        if name not in [PLAYERS[k]["full_name"] for k in PLAYERS]
    ]
    print(f"  Found {len(result['mutual'])} mutual teammates")

    with open("../src/data/teammates.json", "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2, ensure_ascii=False)
    print("Teammates data written!")
