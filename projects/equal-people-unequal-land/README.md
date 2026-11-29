# Equal People, Unequal Land

A reproducible population atlas by Kenan Çolak. It divides a country into four sectors containing equal shares of modelled population, then measures their area shares.

[Project page, methods and country plates](https://www.kenancolak.com/research/equal-people-unequal-land/)

Run from this directory with Python 3.11 or newer and an internet connection.

```sh
python -m pip install -r requirements.txt
```

Run `python atlas.py` and enter the country you want to study when prompted. You can also give the country name on the command line. For example, if you want to study Poland, run:

```sh
python atlas.py Poland
```

The script accepts supported country names and ISO3 codes. Enclose names with spaces in quotes. Use `--root /path/to/workspace` to store downloads and outputs elsewhere.

## Outputs

- `results/<ISO3>/` contains an analysis map, sector, city and trade CSV tables, sector GeoJSON, a JSON summary and source provenance.
- `sources/<ISO3>/` caches the downloaded inputs. Source provenance records each file’s URL, SHA-256 digest and size. Choose a new workspace to download fresh copies.
- `equal_atlas.sqlite` records computed results by country and year. Rerunning an analysis updates its entries.

The editorial plates on the project page use a separate visual layout.

## Method and data sources

The atlas uses 2025 WorldPop Global2 R2025A v1 population estimates and the geoBoundaries gbOpen ADM0 boundary. It selects source cells by their centres and aggregates population into a country-centred 1 km equal-area grid. Cells crossed by the partition lines are split in proportion to their area on each side. Each sector must be within 0.10 percentage points of 25% of the retained population. Among the qualifying solutions evaluated, the script prefers the one closest to the projection axes.

Area shares use the country polygon and may include inland water. The reported population coverage is the share of source raster population retained inside the analysis boundary. The city panel uses GeoNames, where population figures can refer to different years. The trade panel uses 2025 UN Comtrade goods flows and directions from the country’s area centre to its partners’ largest mapped landmasses in Natural Earth.

The analysis requires both a country boundary and a 2025 population raster. The summary records missing city or trade data. Countries that cross the antimeridian require a separate profile. Small countries and widely dispersed archipelagos need resolution and sensitivity checks.

The MIT license applies to the Python code in this directory. Source data and the published maps have their own usage terms. The script downloads external data directly from the providers, and the repository includes no raw datasets.
