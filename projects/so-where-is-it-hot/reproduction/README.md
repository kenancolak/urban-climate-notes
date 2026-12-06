# Reproduce the 2026 heat atlas

This release freezes the eight-country edition of **So, Where Is It Hot?** in atlas order: Türkiye, France, Germany, United Kingdom, Spain, Netherlands, Italy and Poland.

- **Threshold:** a day counts if the NASA POWER daily maximum 2 m air temperature is strictly greater than 35 °C.
- **Comparison window:** 1 January–2 December 2026 in UTC. The 1991–2020 baseline uses the same month-day pairs with 29 February omitted.
- **Maps:** 2026 counts, mean historical counts, and their difference. The lower panel adds 2025 GHSL residential population at 1 km. Marker 1 is the largest increase in days. Marker 2 is the highest 2026 count. Every tied maximum is retained.
- **Geography:** temperature cells are clipped to Natural Earth boundaries in equal-area projections (EPSG:3035 for the original seven countries and an azimuthal equal-area projection centred on Türkiye for the Türkiye map). The national summary is weighted by clipped cell area. France covers metropolitan France including Corsica. The Netherlands covers its European territory. The Canary Islands have their own inset on the Spain map.
- **Frozen inputs:** the eight JSON files in `data/` hold each included cell’s coordinates and annual exceedance counts. Their order is labelled by the `years` array. The boundaries and lake polygons used by the renderer are checked in as GeoJSON. The full GHSL raster is an external dependency.

## Run the release

Use Python 3.12 and install the listed dependency versions.

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python verify.py
python atlas.py stats
```

For PNG output, download and extract the public [GHSL GHS-POP 2025 release](https://jeodpp.jrc.ec.europa.eu/ftp/jrc-opendata/GHSL/GHS_POP_GLOBE_R2023A/GHS_POP_E2025_GLOBE_R2023A_54009_1000/V1-0/GHS_POP_E2025_GLOBE_R2023A_54009_1000_V1_0.zip). Check the extracted TIFF against `GHSL-SHA256.txt`. The renderer reads that TIFF at its native resolution.

```sh
release_dir="$PWD"
(cd /path/to/extracted-ghsl && sha256sum -c "$release_dir/GHSL-SHA256.txt")
python atlas.py render --population /path/to/extracted-ghsl/GHS_POP_E2025_GLOBE_R2023A_54009_1000_V1_0.tif --output output
```

Rendering uses the frozen annual counts and makes no network requests. Pixel-level PNG output may differ across platforms. The website’s published artwork remains in its existing image directory.

## Rebuild the annual counts from daily data

Use [NASA POWER Daily API](https://power.larc.nasa.gov/docs/services/api/temporal/daily/) to fetch the tiles and write regenerated counts outside the frozen release dataset. NASA POWER can revise its provisional observations or model estimates, so a fresh download can differ from the release snapshot.

```sh
python fetch.py cache
python atlas.py freeze --cache cache --data regenerated
python atlas.py stats --data regenerated
```

Boundaries and lake outlines come from [Natural Earth](https://www.naturalearthdata.com/). Nearby place names are fixed for the release and are geographic references for model cells.
