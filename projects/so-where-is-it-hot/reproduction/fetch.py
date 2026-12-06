"""Download the public NASA POWER grid tiles used by the atlas."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import time
from urllib.parse import urlencode
from urllib.request import urlopen

TILES = {
    "tr": [(25.625, 35.625, 35.5, 42.5), (36.25, 45, 35.5, 42.5)],
    "fr": [(-5.625, 3.75, 41.5, 51.5), (4.375, 10, 41.5, 51.5)],
    "de": [(5, 15, 47, 56)],
    "uk": [(-9, 1, 49, 59), (1, 3, 49, 59), (-5, 2, 59, 61)],
    "es": [(-10, 0, 35, 44), (0, 5, 35, 44), (-19, -12, 27, 30)],
    "nl": [(2.5, 8.125, 50.5, 54)],
    "it": [(6.25, 16.25, 35, 45), (16.25, 20, 35, 45), (6.25, 16.25, 45, 48)],
    "pl": [(13.75, 23.125, 48.5, 55), (22.5, 25.625, 48.5, 55)],
}
YEARS = (2026, *range(1991, 2021))
API = "https://power.larc.nasa.gov/api/temporal/daily/regional"


def download(job):
    cache, country, year, index, (west, east, south, north) = job
    path = cache / f"{country}_{year}_{index}.json"
    if path.exists():
        return
    query = urlencode({
        "parameters": "T2M_MAX", "community": "AG", "format": "JSON",
        "time-standard": "UTC", "start": f"{year}0101", "end": f"{year}1202",
        "longitude-min": west, "longitude-max": east,
        "latitude-min": south, "latitude-max": north,
    })
    for attempt in range(3):
        try:
            with urlopen(f"{API}?{query}", timeout=90) as response:
                data = json.load(response)
            if data["header"]["time_standard"] != "UTC" or not data["features"]:
                raise ValueError(f"Unexpected NASA POWER response for {path.name}")
            temp = path.with_suffix(".tmp")
            temp.write_text(json.dumps(data, separators=(",", ":")), encoding="utf-8")
            temp.replace(path)
            return
        except (OSError, ValueError):
            if attempt == 2:
                raise
            time.sleep(2**attempt)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cache", type=Path)
    parser.add_argument("--countries", nargs="+", choices=TILES, default=list(TILES))
    args = parser.parse_args()
    args.cache.mkdir(parents=True, exist_ok=True)
    jobs = [(args.cache, country, year, i, tile) for year in YEARS
            for country in args.countries for i, tile in enumerate(TILES[country])]
    with ThreadPoolExecutor(max_workers=5) as pool:
        for i, _ in enumerate(pool.map(download, jobs), 1):
            if i % 25 == 0 or i == len(jobs):
                print(f"{i}/{len(jobs)} tiles ready", flush=True)


if __name__ == "__main__":
    main()
