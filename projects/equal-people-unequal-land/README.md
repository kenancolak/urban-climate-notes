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

The script accepts ISO3 codes and supported country names. Enclose names with spaces in quotes.

The script caches data under `sources/` and writes outputs under `results/<ISO3>/`, plus a SQLite database. Use `--root /path/to/workspace` to keep downloads and outputs elsewhere.

The script produces an analysis map, CSV, GeoJSON, input provenance and a JSON summary. The editorial plates on the project page use a separate visual layout. Missing city or trade data are reported in the summary. Countries that cross the antimeridian require a separate profile. Small countries and widely dispersed archipelagos need resolution and sensitivity checks.

The MIT license applies to the Python code in this directory. Source data and the published maps have their own usage terms. The script downloads external data directly from the providers, and the repository includes no raw datasets.

[Turkish usage notes](README_TR.md)
