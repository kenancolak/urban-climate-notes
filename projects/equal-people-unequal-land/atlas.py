"""Build a country atlas and an auditable local SQLite database."""
import argparse
import csv
import hashlib
import json
from pathlib import Path
import sqlite3
import tempfile
import unicodedata
from zipfile import BadZipFile as ZipFileError
from zipfile import ZipFile

import geopandas as gpd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pycountry
import rasterio
import requests
from pyproj import CRS, Transformer, Geod
from shapely import Point, get_parts, make_valid
from shapely.geometry import mapping
from shapely.ops import transform
from spatial import population_cells, find_root, sector_geom

YEAR = 2025
COLORS = ["#608da4", "#67a99a", "#d2ad72", "#b08cae"]
GEOD = Geod(ellps="WGS84")
ALIASES = {"polonya":"POL", "polska":"POL", "turkiye":"TUR", "hollanda":"NLD",
           "almanya":"DEU", "ispanya":"ESP", "fransa":"FRA", "italya":"ITA",
           "kanada":"CAN", "abd":"USA", "birlesik krallik":"GBR"}

def country(value):
    key = "".join(ch for ch in unicodedata.normalize("NFKD", value.strip().casefold())
                  if not unicodedata.combining(ch)).replace("ı", "i")
    return pycountry.countries.lookup(ALIASES.get(key, value.strip()))

def acquire(url, dest, sources, params=None):
    request = requests.Request("GET", url, params=params).prepare()
    if not dest.exists():
        with requests.get(request.url, timeout=(15, 90), stream=True) as response:
            response.raise_for_status()
            with tempfile.NamedTemporaryFile(dir=dest.parent, delete=False) as tmp:
                temp = Path(tmp.name)
                try:
                    for block in response.iter_content(1024 * 1024):
                        tmp.write(block)
                    tmp.flush()
                    temp.replace(dest)
                finally:
                    temp.unlink(missing_ok=True)
    with dest.open("rb") as handle:
        digest = hashlib.file_digest(handle, "sha256").hexdigest()
    sources[dest.name] = dict(url=request.url, sha256=digest, bytes=dest.stat().st_size)
    return dest

def places(c, fetch, geo, fwd, q, theta):
    path = fetch(f"https://download.geonames.org/export/dump/{c.alpha_2}.zip", "places.zip")
    rows = []
    with ZipFile(path) as archive, archive.open(c.alpha_2 + ".txt") as records:
        for line in records:
            f = line.decode("utf-8").rstrip("\r\n").split("\t")
            if f[6] != "P" or f[7] not in {"PPL", "PPLA", "PPLA2", "PPLA3", "PPLA4", "PPLC"} or int(f[14] or 0) <= 0:
                continue
            lon, lat = float(f[5]), float(f[4])
            if not geo.covers(Point(lon, lat)):
                continue
            x, y = fwd.transform(lon, lat)
            dx, dy = x-q.x, y-q.y
            t = np.deg2rad(theta)
            u = dx*np.cos(t) + dy*np.sin(t)
            v = -dx*np.sin(t) + dy*np.cos(t)
            sector = 1 if u >= 0 and v >= 0 else 2 if v >= 0 else 3 if u < 0 else 4
            rows.append((int(f[0]), f[1], int(f[14]), lon, lat, x, y, sector, f[18]))
    selected = []
    names = set()
    for row in sorted(rows, key=lambda r: (-r[2], r[0])):
        if row[1].casefold() not in names:
            names.add(row[1].casefold())
            selected.append(row)
        if len(selected) == 25:
            break
    return [(i, *r) for i, r in enumerate(selected, 1)]

def trade(c, fetch, origin):
    base = "https://comtradeapi.un.org/public/v1/preview/C/A/HS"
    reference_path = fetch("https://comtradeapi.un.org/files/v1/app/reference/partnerAreas.json", "comtrade_partners.json")
    reference = {r["id"]: r.get("PartnerCodeIsoAlpha3")
                 for r in json.loads(reference_path.read_text())["results"] if not r.get("isGroup")}
    totals = {}
    for flow in ("M", "X"):
        params = dict(period=YEAR, reporterCode=int(c.numeric), cmdCode="TOTAL",
                      flowCode=flow, partner2Code=0, customsCode="C00", motCode=0, maxRecords=500)
        data = json.loads(fetch(base, f"trade_{flow}.json", params).read_text()).get("data", [])
        if not data or len(data) >= 500:
            raise ValueError(f"Missing or truncated Comtrade {flow} data for {YEAR}")
        pairs = {}
        for r in data:
            iso = r.get("partnerISO") or reference.get(r["partnerCode"])
            if not iso or not pycountry.countries.get(alpha_3=iso) or iso == c.alpha_3:
                continue
            if iso in pairs:
                raise ValueError(f"Duplicate Comtrade {flow} row for {iso}")
            pairs[iso] = float(r["primaryValue"])
        totals[flow] = pairs
    # Rank only individual economies with a published value in both directions.
    partners = sorted(totals["M"].keys() & totals["X"].keys(),
                      key=lambda iso: (-(totals["M"][iso]+totals["X"][iso]), iso))[:10]
    if not partners:
        raise ValueError("No partners with both reported flows")
    boundary_path = fetch("https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_admin_0_countries.geojson", "trade_boundaries.geojson")
    boundaries = gpd.read_file(boundary_path)
    result = []
    for rank, iso in enumerate(partners, 1):
        match = boundaries[boundaries.ADM0_A3 == iso]
        if match.empty:
            match = boundaries[boundaries.ISO_A3_EH == iso]
        bearing = distance = None
        if len(match) == 1:
            parts = get_parts(match.to_crs(6933).geometry.iloc[0])
            mainland = max(parts, key=lambda part: part.area)
            centre = gpd.GeoSeries([mainland.centroid],crs=6933).to_crs(4326).iloc[0]
            az, _, metres = GEOD.inv(*origin, centre.x, centre.y)
            bearing, distance = az % 360, metres / 1000
        result.append((rank, iso, pycountry.countries.get(alpha_3=iso).name,
                       totals["X"][iso], totals["M"][iso], bearing, distance))
    return result

def save_map(path, c, summary, polygons, points, cities, partners):
    fig = plt.figure(figsize=(8, 10), dpi=135, facecolor="#f5f2ea")
    ax = fig.add_axes([.07,.36,.86,.49])
    gpd.GeoSeries(polygons).plot(ax=ax, color=COLORS, edgecolor="#f5f2ea", linewidth=.5)
    for name, point in points.items():
        ax.scatter(point.x, point.y, color="#203448", s=26, zorder=5)
        ax.annotate(name, (point.x,point.y), xytext=(5,5), textcoords="offset points", weight="bold")
    for rank, _, _, _, _, _, x, y, sector, _ in cities:
        ax.scatter(x,y,color=COLORS[sector-1],edgecolor="#23394b",s=70,zorder=6)
        ax.text(x,y,str(rank),ha="center",va="center",fontsize=5,zorder=7)
    ax.axis("off")
    fig.text(.07,.95,c.name.upper()+" / 2025",fontsize=13,color="#395267")
    fig.text(.07,.907,"EQUAL PEOPLE, UNEQUAL LAND",fontsize=23,weight="bold",color="#1d3244")
    fig.text(.07,.874,f'{summary["model_population"]:,.0f} model residents  |  {summary["model_retained_pct"]:.2f}% of source raster population retained',fontsize=10)
    fig.text(.07,.345,"    ".join(f"Q{i+1} {v:.1f}%" for i,v in enumerate(summary["area_shares_pct"]))+"  •  boundary area",fontsize=10)
    if cities:
        bars = fig.add_axes([.075,.125,.57,.17])
        bars.bar(range(1,len(cities)+1),[row[3]/1e6 for row in cities],color=[COLORS[r[8]-1] for r in cities])
        bars.set_xticks(range(1,len(cities)+1),[str(r[0]) for r in cities],fontsize=5)
        bars.set_ylabel("Millions",fontsize=7)
        bars.tick_params(axis="y",labelsize=7)
        bars.set_title("Most populous GeoNames settlements",loc="left",fontsize=9)
    bearing_rows = [r for r in partners if r[5] is not None]
    if bearing_rows:
        compass = fig.add_axes([.71,.10,.22,.20],projection="polar")
        compass.set_theta_zero_location("N")
        compass.set_theta_direction(-1)
        for r in bearing_rows:
            angle, volume = np.deg2rad(r[5]), (r[3]+r[4])/1e9
            compass.plot([angle]*2,[0,volume],lw=1,color="#527689")
            compass.scatter(angle,volume,s=10,color="#24394a")
        compass.set_rlim(0,max((r[3]+r[4])/1e9 for r in bearing_rows)*1.1)
        compass.axvline(np.deg2rad(summary["GQ_bearing_deg"]),color="#222",linestyle="--",lw=1)
        compass.set_yticklabels([])
        compass.set_xticks(np.deg2rad([0,90,180,270]),["N","E","S","W"],fontsize=7)
        compass.set_title("Trade bearings / G→Q",fontsize=8)
    distances = summary["distances_km"]
    fig.text(.07,.078,f'G–P {distances["GP"]:.1f} km    G–Q {distances["GQ"]:.1f} km    P–Q {distances["PQ"]:.1f} km    Area ratio {summary["EPAR"] or 0:.2f}×',fontsize=8)
    fig.text(.07,.052,"WorldPop R2025A · geoBoundaries · GeoNames · UN Comtrade / Natural Earth",fontsize=7)
    fig.text(.07,.034,"Preview · Boundary area may include inland water · Coverage refers to raster retention",fontsize=7)
    fig.savefig(path)
    plt.close(fig)

def run(c, root):
    iso = c.alpha_3
    cache = root / "sources" / iso
    out = root / "results" / iso
    cache.mkdir(parents=True, exist_ok=True)
    out.mkdir(parents=True, exist_ok=True)
    sources = {}
    def fetch(url, name, params=None):
        return acquire(url, cache / name, sources, params)
    filename = f"{iso.lower()}_pop_{YEAR}_CN_1km_R2025A_UA_v1.tif"
    raster = fetch(f"https://data.worldpop.org/GIS/Population/Global_2015_2030/R2025A/{YEAR}/{iso}/v1/1km_ua/constrained/{filename}", filename)
    meta = json.loads(fetch(f"https://www.geoboundaries.org/api/current/gbOpen/{iso}/ADM0/", "boundary_metadata.json").read_text())
    geo = make_valid(gpd.read_file(fetch(meta["gjDownloadURL"], "boundary.geojson")).to_crs(4326).geometry.union_all())
    if geo.is_empty or geo.bounds[2]-geo.bounds[0] >= 180:
        raise ValueError("Boundary is empty or crosses the antimeridian. A scope-specific profile is required.")
    centre = geo.centroid
    crs = CRS.from_proj4(f"+proj=laea +lat_0={centre.y} +lon_0={centre.x} +datum=WGS84 +units=m")
    forward = Transformer.from_crs(4326, crs, always_xy=True)
    inverse = Transformer.from_crs(crs, 4326, always_xy=True)
    land = make_valid(transform(forward.transform, geo))
    with rasterio.open(raster) as source:
        if source.crs.to_epsg() != 4326:
            raise ValueError("Expected WGS84 WorldPop raster")
        total = 0.
        for _, window in source.block_windows(1):
            block = source.read(1, window=window, masked=True).compressed()
            total += block[np.isfinite(block) & (block > 0)].sum(dtype=np.float64)
        x,y,w,audit = population_cells(source, {iso:(geo.bounds,geo)}, forward)
    best, candidates = find_root(x,y,w)
    pts = {"G":land.centroid, "P":Point(np.average(x,weights=w),np.average(y,weights=w)),
           "Q":Point(best["Q_x"],best["Q_y"])}
    polygons = sector_geom((pts["Q"].x,pts["Q"].y),best["theta_deg"],land)
    areas = np.array([p.area for p in polygons]) / 1e6
    if not np.isclose(areas.sum(),land.area/1e6,rtol=1e-8):
        raise ValueError("Sector areas do not sum to boundary area")
    ll = {k:inverse.transform(p.x,p.y) for k,p in pts.items()}
    vectors = {a+b:GEOD.inv(*ll[a],*ll[b]) for a,b in ("GP","GQ","PQ")}
    shares = areas / areas.sum()
    summary = dict(country=c.name,iso3=iso,year=YEAR,model_population=float(w.sum()),
                   source_raster_population=float(total),model_retained_pct=100*float(w.sum())/total,
                   mask_audit=audit, boundary_id=meta.get("boundaryID"),
                   crs=crs.to_string(), population_shares_pct=best["shares"].tolist(),
                   area_shares_pct=(100*shares).tolist(),max_deviation_pp=float(best["deviation_pp"]),
                   EPAR=float(shares.max()/shares.min()) if shares.min() else None,
                   QAI=float(.5*np.abs(shares-.25).sum()),theta_deg=float(best["theta_deg"]),
                   GQ_bearing_deg=vectors["GQ"][0]%360,centres_lonlat=ll,
                   distances_km={k:v[2]/1000 for k,v in vectors.items()},angle_candidates=candidates)
    diagnostics = {}
    try:
        cities = places(c,fetch,geo,forward,pts["Q"],best["theta_deg"])
    except (requests.RequestException, ValueError, KeyError, ZipFileError) as exc:
        cities = []
        diagnostics["cities"] = str(exc)
    try:
        partners = trade(c,fetch,ll["G"])
    except (requests.RequestException, ValueError, KeyError, OSError) as exc:
        partners = []
        diagnostics["trade"] = str(exc)
    bearings = [row for row in partners if row[5] is not None]
    if bearings:
        angle = summary["GQ_bearing_deg"]
        gap = lambda az: abs((az-angle+180)%360-180)
        closest = min(bearings,key=lambda row: gap(row[5]))
        vector = sum((row[3]+row[4])*np.exp(1j*np.deg2rad(row[5])) for row in bearings)
        summary["trade_bearings"] = {
            "closest_partner_iso3": closest[1], "closest_gap_deg": gap(closest[5]),
            "trade_weighted_bearing_deg": float(np.rad2deg(np.angle(vector))%360) if abs(vector)>0 else None,
        }
    summary["panel_errors"] = diagnostics
    summary["city_count"] = len(cities)
    summary["trade_partner_count"] = len(partners)
    with sqlite3.connect(root / "equal_atlas.sqlite") as db:
        tables = {
            "countries": ("summary_json TEXT", [(json.dumps(summary,ensure_ascii=False),)]),
            "sources": ("file TEXT, url TEXT, sha256 TEXT, bytes INTEGER", [(name,s["url"],s["sha256"],s["bytes"]) for name,s in sources.items()]),
            "sectors": ("sector INTEGER, model_population REAL, population_pct REAL, area_km2 REAL, area_pct REAL", [(i+1,float(best["q_pop"][i]),float(best["shares"][i]),float(areas[i]),float(100*shares[i])) for i in range(4)]),
            "cities": ("rank INTEGER, geonames_id INTEGER, name TEXT, population INTEGER, lon REAL, lat REAL, x_m REAL, y_m REAL, sector INTEGER, record_modified TEXT", cities),
            "trade": ("rank INTEGER, partner_iso3 TEXT, partner TEXT, exports_usd REAL, imports_usd REAL, bearing_deg REAL, distance_km REAL", partners),
        }
        for name,(schema,rows) in tables.items():
            db.execute(f"CREATE TABLE IF NOT EXISTS {name} (iso3 TEXT, year INTEGER, {schema})")
            db.execute(f"DELETE FROM {name} WHERE iso3=? AND year=?", (iso,YEAR))
            placeholders = ",".join("?" for _ in range(2+len(schema.split(","))))
            db.executemany(f"INSERT INTO {name} VALUES ({placeholders})", [(iso,YEAR,*row) for row in rows])
            if name in ("cities","trade","sectors"):
                with (out / f"{name}.csv").open("w",newline="",encoding="utf-8") as handle:
                    writer = csv.writer(handle)
                    writer.writerow([col.split()[0] for col in schema.split(",")])
                    writer.writerows(rows)
    (out/"summary.json").write_text(json.dumps(summary,indent=2,ensure_ascii=False),encoding="utf-8")
    (out/"sources.json").write_text(json.dumps(sources,indent=2),encoding="utf-8")
    features = [{"type":"Feature","properties":{"sector":i+1,"area_pct":float(100*shares[i])},
                 "geometry":mapping(transform(inverse.transform,p))} for i,p in enumerate(polygons)]
    (out/"sectors.geojson").write_text(json.dumps({"type":"FeatureCollection","features":features}))
    save_map(out/"atlas_1080x1350.png",c,summary,polygons,pts,cities,partners)
    print(json.dumps(summary,indent=2,ensure_ascii=False))

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("country",nargs="?")
    parser.add_argument("--root",type=Path,default=Path(__file__).resolve().parent)
    args = parser.parse_args()
    try:
        run(country(args.country or input("Country name: ")),args.root)
    except (ValueError, LookupError, RuntimeError, requests.RequestException, OSError) as exc:
        parser.exit(1,f"Could not generate the atlas: {exc}\n")
