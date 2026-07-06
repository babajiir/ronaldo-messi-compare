PLAYERS = {
    "lionel_messi": {
        "fbref_id": "d70ce98e",
        "name": "Lionel-Messi",
        "full_name": "Lionel Messi",
    },
    "cristiano_ronaldo": {
        "fbref_id": "dea698d9",
        "name": "Cristiano-Ronaldo",
        "full_name": "Cristiano Ronaldo",
    },
}

FBREF_BASE = "https://fbref.com/en/players"

COMPETITION_TYPE_MAP = {
    "Premier League": "top5_league",
    "La Liga": "top5_league",
    "Bundesliga": "top5_league",
    "Serie A": "top5_league",
    "Ligue 1": "top5_league",
    "MLS": "other_league",
    "Saudi Pro League": "other_league",
    "Primeira Liga": "other_league",
    "UEFA Champions League": "ucl",
    "Copa del Rey": "cup",
    "Coppa Italia": "cup",
    "FA Cup": "cup",
    "DFB-Pokal": "cup",
    "Coupe de France": "cup",
    "Spanish Super Cup": "cup",
    "Italian Super Cup": "cup",
    "French Super Cup": "cup",
    "UEFA Super Cup": "cup",
    "FIFA Club World Cup": "club_wc",
    "World Cup": "intl_competitive",
    "Copa América": "intl_competitive",
    "European Championship": "intl_competitive",
    "UEFA Nations League": "intl_competitive",
    "Finalissima": "intl_competitive",
    "Friendlies (M)": "intl_friendly",
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Accept-Encoding": "gzip, deflate, br",
    "Referer": "https://www.google.com/",
    "DNT": "1",
    "Connection": "keep-alive",
    "Upgrade-Insecure-Requests": "1",
    "Sec-Fetch-Dest": "document",
    "Sec-Fetch-Mode": "navigate",
    "Sec-Fetch-Site": "none",
    "Sec-Fetch-User": "?1",
    "Cache-Control": "max-age=0",
}

REQUEST_DELAY = 4.0
