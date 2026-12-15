"""Freeze and render the 2026 heat atlas."""
import argparse
from datetime import date, timedelta
import json
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patheffects as effects
from matplotlib.collections import PolyCollection
from matplotlib.patches import Rectangle
import numpy as np
from pyproj import Transformer
import rasterio
from rasterio.windows import Window, from_bounds
import shapely
from shapely.geometry import Point, box, shape
from shapely.ops import transform

from fetch import TILES, YEARS

ROOT = Path(__file__).resolve().parent
COUNTRIES = {
    "tr": ("TUR", "Türkiye", "Türkiye"),
    "fr": ("FRA", "France", "Metropolitan France"),
    "de": ("DEU", "Germany", "Germany"),
    "uk": ("GBR", "United Kingdom", "the United Kingdom"),
    "es": ("ESP", "Spain", "Spain"),
    "nl": ("NLD", "Netherlands", "the European Netherlands"),
    "it": ("ITA", "Italy", "Italy"),
    "pl": ("POL", "Poland", "Poland"),
}
DATES = tuple((date(2026, 1, 1) + timedelta(days=i)).strftime("%m%d") for i in range(336))
EUROPE_CRS = "EPSG:3035"
TURKIYE_CRS = "+proj=laea +lat_0=39 +lon_0=35 +datum=WGS84 +units=m +no_defs"

def map_crs(slug):
    return TURKIYE_CRS if slug == "tr" else EUROPE_CRS
PAPER, INK, MUTED, ACCENT = "#faf8f2", "#203037", "#5d635f", "#8d3946"
HEAT = ["#ece9e1", "#f9e3b4", "#f4c88c", "#ecae75", "#dc8a61", "#c46850", "#a74843", "#872e40", "#651a35"]
DIFF = ["#335b82", "#6f9dc0", "#b1ccda", "#e9e6db", "#f3cc9e", "#e6a26d", "#d4794a", "#ad4f32", "#864123"]
HEAT_BINS = {
    "tr": [5, 10, 20, 40, 60, 80, 100],
    "fr": [4, 7, 10, 15, 30, 60, 80], "de": [4, 7, 10, 15, 20, 25, 30],
    "uk": [1, 2, 3, 4, 5, 6, 8], "es": [4, 7, 10, 15, 30, 60, 80],
    "nl": [1, 2, 3, 5, 8, 12, 20], "it": [5, 10, 20, 30, 40, 60, 80],
    "pl": [1, 2, 3, 5, 8, 12, 20],
}
DIFF_BINS = {
    "tr": [-20, -10, -5, -1, 1, 5, 10, 20],
    "fr": [-20, -10, -5, -1, 1, 5, 10, 20, 35, 50],
    "de": [-15, -10, -5, -1, 1, 5, 10, 15],
    "uk": [-1, -.25, -.05, .05, .25, .5, 1, 2],
    "es": [-20, -10, -5, -1, 1, 10, 20, 40],
    "nl": [-4, -2, -1, -.25, .25, 1, 2, 4],
    "it": [-20, -10, -5, -1, 1, 10, 20, 40],
    "pl": [-8, -4, -2, -.5, .5, 2, 4, 8],
}
LOCATIONS = {
    "tr": ("Near Rahmanca, Edirne", "Near Ortaköy, Silopi"),
    "fr": ("Near Uzès, north of Nîmes", "Near Uzès, north of Nîmes"),
    "de": ("Near Meißenheim", "Near Scheibenhardt"),
    "uk": ("Near Broad Hinton", "Near Broad Hinton, Compton"),
    "es": ("Near Alcanó", "Near Carmona"),
    "nl": ("Near Herkenbosch", "Near Herkenbosch"),
    "it": ("Near Sarteano", "Near Sarteano"),
    "pl": ("Near Grębów and Tarnobrzeg", "Near Grębów and Tarnobrzeg"),
}
CITIES = {
    "tr": [
        ("İstanbul", 28.98, 41.01, 5, 13),
        ("Bursa", 29.06, 40.19, 7, -12),
        ("İzmir", 27.14, 38.42, -15, -9),
        ("Ankara", 32.85, 39.93, 0, 12),
        ("Konya", 32.48, 37.87, 0, -12),
        ("Antalya", 30.71, 36.90, -11, -13),
        ("Adana", 35.33, 37.00, -15, -13),
        ("Samsun", 36.33, 41.29, 4, 12),
        ("Kayseri", 35.49, 38.73, 2, 11),
        ("Gaziantep", 37.38, 37.07, -9, -15),
        ("Şanlıurfa", 38.80, 37.17, 2, -28),
        ("Diyarbakır", 40.21, 37.92, 1, 12),
        ("Erzurum", 41.27, 39.90, 7, 11),
        ("Van", 43.38, 38.49, 15, 1),
    ],
    "fr": [("Paris",2.35,48.86,10,13),("Lille",3.06,50.63,19,9),("Rennes",-1.68,48.11,-25,9),("Nantes",-1.55,47.22,-27,-7),("Bordeaux",-.58,44.84,-25,-3),("Lyon",4.84,45.76,25,3),("Toulouse",1.44,43.60,-22,-13),("Marseille",5.37,43.30,14,-18),("Strasbourg",7.75,48.58,27,6),("Dijon",5.04,47.32,19,8),("Nice",7.26,43.71,22,-5),("Ajaccio",8.74,41.92,22,-3)],
    "de": [("Hamburg",9.99,53.55,-15,10),("Berlin",13.4,52.52,17,9),("Cologne",6.96,50.94,-25,7),("Frankfurt",8.68,50.11,-26,6),("Leipzig",12.37,51.34,18,-5),("Stuttgart",9.18,48.78,26,8),("Munich",11.58,48.14,22,-8),("Hanover",9.74,52.38,-21,7),("Dresden",13.74,51.05,23,-15)],
    "uk": [("Belfast",-5.93,54.6,-21,6),("Glasgow",-4.25,55.86,-25,7),("Edinburgh",-3.19,55.95,27,9),("Newcastle",-1.61,54.98,24,4),("Manchester",-2.24,53.48,-30,1),("Birmingham",-1.9,52.48,30,6),("Cardiff",-3.18,51.48,-23,-7),("London",-.128,51.51,25,-6)],
    "es": [("Bilbao",-2.94,43.26,3,11),("Valladolid",-4.73,41.65,-15,9),("Madrid",-3.7,40.42,11,11),("Zaragoza",-.88,41.65,-14,12),("Barcelona",2.17,41.39,24,-11),("Valencia",-.38,39.47,24,6),("Seville",-5.98,37.39,-24,-8),("Málaga",-4.42,36.72,14,-14),("Palma",2.65,39.57,17,-7)],
    "nl": [("Groningen",6.57,53.22,22,8),("Leeuwarden",5.8,53.2,-23,11),("Amsterdam",4.9,52.37,-28,12),("The Hague",4.3,52.08,-30,3),("Rotterdam",4.48,51.92,-31,-10),("Utrecht",5.12,52.09,18,11),("Eindhoven",5.48,51.44,-17,-12),("Arnhem",5.9,51.99,25,-4),("Maastricht",5.69,50.85,22,-7)],
    "it": [("Turin",7.69,45.07,-23,5),("Milan",9.19,45.46,0,17),("Venice",12.33,45.44,24,7),("Bologna",11.34,44.49,23,-6),("Florence",11.25,43.77,-24,5),("Rome",12.5,41.9,-23,0),("Naples",14.27,40.85,-23,-2),("Bari",16.87,41.12,17,8),("Cagliari",9.12,39.22,-11,-10),("Palermo",13.36,38.12,-16,11),("Catania",15.09,37.5,20,-8)],
    "pl": [("Warsaw",21.01,52.23,20,9),("Kraków",19.94,50.06,0,-15),("Gdańsk",18.65,54.35,12,12),("Poznań",16.93,52.41,-22,9),("Wrocław",17.04,51.11,-24,-9),("Łódź",19.46,51.76,4,13),("Lublin",22.57,51.25,20,2),("Szczecin",14.55,53.43,-21,9),("Białystok",23.17,53.13,23,8),("Rzeszów",22.00,50.04,18,-16)],
}


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def geography(slug):
    source = "tr-boundary.geojson" if slug == "tr" else "boundaries.geojson"
    features = read_json(ROOT / "data" / source)["features"]
    g = shape(next(f["geometry"] for f in features if f["properties"]["ADM0_A3"] == COUNTRIES[slug][0]))
    if slug == "fr":
        g = g.intersection(box(-6, 41, 10, 52))
    if slug == "nl":
        g = g.intersection(box(2.5, 50.5, 8.125, 54))
    return g


def project(g, projection):
    return transform(projection.transform, g)


def clip_cell(lon, lat, boundary, projection):
    return boundary.intersection(project(box(lon - .3125, lat - .25, lon + .3125, lat + .25), projection))


def read_tiles(cache, slug, year):
    grid = {}
    for i in range(len(TILES[slug])):
        payload = read_json(cache / f"{slug}_{year}_{i}.json")
        if payload["header"]["time_standard"] != "UTC":
            raise ValueError("Expected daily data in UTC")
        for row in payload["features"]:
            key = tuple(row["geometry"]["coordinates"][:2])
            values = grid.setdefault(key, {})
            for day, value in row["properties"]["parameter"]["T2M_MAX"].items():
                prior = values.get(day, -999)
                if prior < -99:
                    values[day] = value
                elif value > -99 and abs(prior - value) >= .011:
                    raise ValueError(f"Conflicting overlap at {slug}, {key}, {day}")
    return grid


def freeze(cache, output, slug):
    projection = Transformer.from_crs(4326, map_crs(slug), always_xy=True)
    boundary = project(geography(slug), projection)
    grid = read_tiles(cache, slug, 2026)
    clips = {key: clip_cell(*key, boundary, projection).area for key in grid}
    keys = [key for key, area in clips.items() if area > 0]
    if not np.isclose(sum(clips.values()), boundary.area, rtol=1e-5):
        raise ValueError(f"Incomplete spatial coverage for {slug}")
    counts = []
    for year in YEARS:
        data = grid if year == 2026 else read_tiles(cache, slug, year)
        values = np.array([[data.get(key, {}).get(f"{year}{d}", -999) for d in DATES] for key in keys])
        if not np.all(np.isfinite(values) & (values > -99)):
            raise ValueError(f"Missing temperatures for {slug}, {year}")
        counts.append((values > 35).sum(axis=1))
    payload = {"years": YEARS, "cells": [[*key, *map(int, values)] for key, values in zip(keys, np.array(counts).T)]}
    output.write_text(json.dumps(payload, separators=(",", ":")) + "\n", encoding="utf-8")


def polygon_parts(geometry):
    if geometry.geom_type == "Polygon":
        if not geometry.is_empty:
            yield geometry
    else:
        for part in getattr(geometry, "geoms", ()):
            yield from polygon_parts(part)


def population_points(path, boundary, water, crs=EUROPE_CRS):
    with rasterio.open(path) as src:
        bounds = transform(Transformer.from_crs(crs, src.crs, always_xy=True).transform, boundary).bounds
        win = from_bounds(*bounds, src.transform).round_offsets().round_lengths()
        win = Window(win.col_off - 2, win.row_off - 2, win.width + 4, win.height + 4)
        grid = src.read(1, window=win, masked=True).filled(0)
        rows, cols = np.nonzero(grid >= 5)
        pop = grid[rows, cols]
        x, y = Transformer.from_crs(src.crs, crs, always_xy=True).transform(
            *(src.window_transform(win) * (cols + .5, rows + .5)))
    order = np.argsort(pop)
    valid = shapely.contains_xy(boundary, x[order], y[order]) & ~shapely.contains_xy(water, x[order], y[order])
    chosen = order[valid]
    return x[chosen], y[chosen], pop[chosen]


def analyse(slug, data_dir):
    raw = read_json(data_dir / f"{slug}.json")
    if tuple(raw["years"]) != YEARS:
        raise ValueError("Unexpected comparison or baseline years")
    keys = [tuple(row[:2]) for row in raw["cells"]]
    counts = np.array([row[2:] for row in raw["cells"]])
    if counts.shape != (len(keys), len(YEARS)) or np.any((counts < 0) | (counts > len(DATES))):
        raise ValueError("Invalid annual counts")
    geo = geography(slug)
    projection = Transformer.from_crs(4326, map_crs(slug), always_xy=True)
    boundary = project(geo, projection)
    cells = [clip_cell(*key, boundary, projection) for key in keys]
    weights = np.array([cell.area for cell in cells])
    current, baseline = counts[:, 0], counts[:, 1:].mean(axis=1)
    delta = current - baseline
    high = np.flatnonzero(current == current.max()).tolist()
    gains = np.flatnonzero(np.isclose(delta, delta.max(), rtol=0, atol=1e-10)).tolist()
    stats = {
        "cells": len(keys), "peak_count": int(current.max()), "peak_change": float(delta.max()),
        "most_hot_days": [keys[i] for i in high], "largest_increase": [keys[i] for i in gains],
        "area_weighted": [float(np.average(arr, weights=weights)) for arr in (current, baseline, delta)],
    }
    return geo, boundary, cells, keys, (current, baseline, delta), high, gains, stats


def render(slug, population, target, data_dir):
    geo, boundary, cells, keys, values, most, largest, stats = analyse(slug, data_dir)
    current, baseline, delta = values
    crs = map_crs(slug)
    projection = Transformer.from_crs(4326, crs, always_xy=True)
    _, country, scope = COUNTRIES[slug]
    water_shapes = read_json(ROOT / "data/lakes.geojson")["features"]
    excluded = {"tr": {"Lake Tuz", "Lake Van", "Beyşehir", "Eğirdir", "Ataturk Barajt"}, "nl": {"IJsselmeer"}, "it": {
        "Lago di Garda", "Lake Garda", "Lago Maggiore", "Lake Maggiore", "Lago di Como", "Lake Como"
    }}.get(slug, set())
    water = shapely.union_all([project(shape(f["geometry"]), projection) for f in water_shapes
                              if f["properties"]["name"] in excluded]).intersection(boundary)
    canary = project(geo.intersection(box(-19, 26, -12, 31)), projection) if slug == "es" else None
    main = boundary.difference(canary) if canary is not None else boundary
    heat_edges = [.00001, *HEAT_BINS[slug]]
    bins = HEAT_BINS[slug]
    heat_labels = ["0", f"<{bins[0]}", *[f"{a}–<{b}" for a, b in zip(bins, bins[1:])], f"{bins[-1]}+"]
    diff_edges = DIFF_BINS[slug]
    diff_colors = DIFF + (["#713421", "#56291f"] if slug == "fr" else [])
    x, y, pop = population_points(population, boundary, water, crs)
    fig = plt.figure(figsize=(12, 12), facecolor=PAPER)

    def put(xpos, ypos, text, **style):
        fig.text(xpos, ypos, text, color=style.pop("color", INK), **style)

    def line(ypos):
        fig.add_artist(plt.Line2D([.065, .935], [ypos, ypos], transform=fig.transFigure, color="#d4c9b9", lw=1))

    def legend(xpos, ypos, width, colors):
        step = width / len(colors)
        for index, color in enumerate(colors):
            fig.add_artist(Rectangle((xpos + index * step, ypos), step - .0015, .01,
                           transform=fig.transFigure, facecolor=color, edgecolor="#d5c9b8", lw=.3))
        return step

    def panel(position, data, colors, edges, bounds, people=False):
        ax = fig.add_axes(position)
        ax.set_aspect("equal")
        ax.axis("off")
        polygons, fills = [], []
        for cell, value in zip(cells, data):
            for part in polygon_parts(cell.intersection(bounds)):
                polygons.append(np.asarray(part.exterior.coords))
                fills.append(colors[np.searchsorted(edges, value, side="right")])
        ax.add_collection(PolyCollection(polygons, facecolors=fills, edgecolors=PAPER, linewidths=.27))
        for part in polygon_parts(bounds):
            ax.plot(*part.exterior.xy, color="#89786a", lw=.55, zorder=2)
            for hole in part.interiors:
                ax.fill(*hole.xy, color=PAPER, zorder=2)
        for lake in polygon_parts(water):
            ax.fill(*lake.exterior.xy, color="#dfeced", zorder=2.5)
        if people:
            visible = shapely.contains_xy(bounds, x, y)
            ax.scatter(x[visible], y[visible], s=.007 * pop[visible]**.65, c="#183035",
                       alpha=np.where(pop[visible] < 150, .20, .61), linewidths=0, zorder=3)
        left, bottom, right, top = bounds.bounds
        ax.set_xlim(left - 23000, right + 23000)
        ax.set_ylim(bottom - 14000, top + 14000)
        return ax

    def mark(ax, inset, index, label, offset):
        cell = cells[index]
        point = Point(*projection.transform(*keys[index]))
        if not cell.covers(point):
            point = cell.representative_point()
        target_ax = inset if inset is not None and canary.covers(point) else ax
        for part in polygon_parts(cell):
            target_ax.plot(*part.exterior.xy, color=PAPER, lw=2.5, zorder=5)
            target_ax.plot(*part.exterior.xy, color=INK, lw=1.25, ls="--" if label == "2" and slug not in {"fr", "pl"} else "-", zorder=5.1)
        target_ax.annotate(label, (point.x, point.y), offset, textcoords="offset points",
                           ha="center", va="center", fontsize=9, color="white", fontweight="bold", zorder=8,
                           bbox={"boxstyle": "round,pad=.30", "fc": INK, "ec": PAPER, "lw": .9},
                           arrowprops={"arrowstyle": "-", "color": INK, "lw": .9})

    put(.065, .945, "So, Where Is It Hot?", fontsize=34, fontweight="bold", color=ACCENT)
    put(.067, .897, f"{country}: Days above 35 °C", fontsize=29, fontweight="bold")
    subheading = "1 January–2 December in every year"
    subheading += {"fr": "  /  Metropolitan France", "nl": "  /  European Netherlands"}.get(slug, "")
    put(.067, .865, subheading, fontsize=13, color=MUTED)
    line(.842)
    for xpos, label, data in [(.065, "2026", current), (.515, "1991–2020 average", baseline)]:
        put(xpos, .808, label, fontsize=16, fontweight="bold")
        ax = panel([xpos, .622, .415, .174], data, HEAT, heat_edges, main)
        inset = (panel([xpos, .623, .13, .045], data, HEAT, heat_edges, canary)
                 if canary is not None else None)
        if label == "2026":
            for j, i in enumerate(most):
                offset = (19,-10) if slug in {"fr","pl"} else ((20,-11) if j % 2 else (-19,11))
                mark(ax, inset, i, "2", offset)

    put(.066, .588, "DAYS ABOVE 35 °C", fontsize=8.5, fontweight="bold")
    step = legend(.235, .581, .695, HEAT)
    for i, label in enumerate(heat_labels):
        put(.235 + (i + .5) * step, .565, label, fontsize=8, ha="center", color=MUTED)
    line(.544)
    put(.065, .510, "More or fewer hot days than usual", fontsize=22, fontweight="bold")
    put(.066, .481, "2026 minus the 1991–2020 average", fontsize=12, color=MUTED)
    ax = panel([.035, .101, .665, .374], delta, diff_colors, diff_edges, main, people=True)
    inset = None
    if canary is not None:
        inset = panel([.067, .105, .19, .072], delta, diff_colors, diff_edges, canary, people=True)
        put(.07, .103, "Canary Islands", fontsize=7.3, color=MUTED)
    if slug == "nl":
        a, b = projection.transform(5.38, 52.72)
        ax.annotate("IJsselmeer", (a, b), (-20, 0), textcoords="offset points",
                    ha="right", fontsize=8.4, color="#526d74", fontstyle="italic", zorder=4)
    for label, lon, lat, ox, oy in CITIES[slug]:
        a, b = projection.transform(lon, lat)
        ax.scatter([a], [b], s=10, c=INK, edgecolor=PAPER, lw=.65, zorder=6)
        ax.annotate(label, (a,b), (ox,oy), textcoords="offset points", ha="center", va="center",
                    fontsize=10.8, color=INK, fontweight="medium", zorder=7,
                    path_effects=[effects.withStroke(linewidth=3.1, foreground=PAPER)],
                    arrowprops={"arrowstyle": "-", "color": "#746d63", "lw": .5, "shrinkA": 3, "shrinkB": 2})
    for j, i in enumerate(largest):
        offset = {"fr":(-27, 9), "pl":(27,-12), "tr":(-15,24)}.get(slug, (-24,12) if j % 2 == 0 else (24,-10))
        mark(ax, inset, i, "1 + 2" if i in most else "1", offset)
    for j, i in enumerate(i for i in most if i not in largest):
        mark(ax, inset, i, "2", (24,-12) if j % 2 == 0 else (25,12))
    for ypos, label, val in [(.411, "1  Largest increase", f"{stats['peak_change']:+.1f} days"),
                             (.302, "2  Most hot days", f"{stats['peak_count']} days")]:
        put(.717, ypos, label, fontsize=11, fontweight="bold")
        put(.715, ypos - .044, val, fontsize=24, fontweight="bold", color=ACCENT)
    first, second = LOCATIONS[slug]
    put(.717, .340, first, fontsize=9.2 if slug in {"fr","pl"} else 9, color=MUTED)
    put(.717, .231, second, fontsize=9.2 if slug in {"fr","pl"} else 9, color=MUTED)
    if slug == "tr":
        i = largest[0]
        put(.717, .320, f"{baseline[i]:.1f} days historically · {current[i]} in 2026", fontsize=8.2, color=MUTED)
    if slug in {"fr","pl","tr"}:
        put(.717, .210, f"Historical average: {baseline[most[0]]:.1f} days", fontsize=8.2, color=MUTED)
    if len(most) > 1:
        put(.717, .208, f"{len(most)} grid cells tied for the highest count", fontsize=8.2, color=MUTED)
    put(.716, .183, "CHANGE IN DAYS", fontsize=8, fontweight="bold")
    step = legend(.716, .162, .214, diff_colors)
    for i, edge in enumerate(diff_edges, 1):
        put(.716 + i * step, .147, f"{edge:+g}".replace("-", "−"), fontsize=6.4, ha="center", color=MUTED)
    put(.716, .121, "●  Population in 1 km cells", fontsize=8, color=MUTED)
    line(.094)
    put(.065, .070, f"{stats['area_weighted'][2]:+.2f} days across {scope} (area-weighted)",
        fontsize=13, fontweight="bold", color=ACCENT)
    put(.065, .045, "NASA POWER daily maximum 2 m air temperature (UTC), 0.5° × 0.625° · GHSL 2025 population · Natural Earth",
        fontsize=8.3, color=MUTED)
    put(.065, .027, "The 30-year baseline excludes 29 February. The 2026 series includes provisional NASA POWER data.",
        fontsize=8.3, color=MUTED)
    put(.935, .070, "Prepared by Kenan Çolak", fontsize=9.5, fontweight="bold", ha="right", color=MUTED)
    fig.savefig(target, dpi=200, facecolor=PAPER)
    plt.close(fig)
    return stats


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("freeze", "stats", "render"))
    parser.add_argument("--countries", nargs="+", choices=COUNTRIES, default=list(COUNTRIES))
    parser.add_argument("--data", type=Path, default=ROOT / "data")
    parser.add_argument("--cache", type=Path)
    parser.add_argument("--population", type=Path)
    parser.add_argument("--output", type=Path, default=ROOT / "output")
    args = parser.parse_args()
    if args.command == "freeze" and args.cache is None:
        parser.error("freeze requires --cache")
    if args.command == "render" and args.population is None:
        parser.error("render requires --population")
    if args.command == "freeze":
        args.data.mkdir(parents=True, exist_ok=True)
        for slug in args.countries:
            freeze(args.cache, args.data / f"{slug}.json", slug)
    elif args.command == "render":
        args.output.mkdir(parents=True, exist_ok=True)
        for slug in args.countries:
            png = args.output / f"{slug}_Hot_Days_2026.png"
            print(slug, json.dumps(render(slug, args.population, png, args.data)), flush=True)
    else:
        for slug in args.countries:
            print(slug, json.dumps(analyse(slug, args.data)[-1]))


if __name__ == "__main__":
    main()
