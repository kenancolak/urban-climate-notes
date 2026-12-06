"""Check the frozen inputs against the published maxima and national means."""
import math

from atlas import ROOT, analyse

EXPECTED = {
    "tr": (110, 20.9, -.8812699768961816, [(42.5, 37.0)], [(26.25, 41.5)]),
    "fr": (76, 62.1666666667, 21.5716731502, [(4.375, 44.0)], [(4.375, 44.0)]),
    "de": (21, 19.0333333333, 3.7725839280, [(8.125, 49.0)], [(7.5, 48.5)]),
    "uk": (2, 2.0, .1355869232, [(-1.875, 51.5), (-1.25, 51.5)], [(-1.875, 51.5)]),
    "es": (97, 53.9, 21.7755835504, [(-5.625, 37.5)], [(.625, 41.5)]),
    "nl": (6, 5.5, .4578708316, [(6.25, 51.0)], [(6.25, 51.0)]),
    "it": (71, 57.7, 18.8039124104, [(11.875, 43.0)], [(11.875, 43.0)]),
    "pl": (11, 9.6333333333, 3.7768209718, [(21.875, 50.5)], [(21.875, 50.5)]),
}


def main():
    for slug, (peak, change, mean, locations_2, locations_1) in EXPECTED.items():
        result = analyse(slug, ROOT / "data")[-1]
        if (result["peak_count"] != peak
                or not math.isclose(result["peak_change"], change, abs_tol=1e-8)
                or not math.isclose(result["area_weighted"][2], mean, abs_tol=1e-8)
                or sorted(result["most_hot_days"]) != sorted(locations_2)
                or sorted(result["largest_increase"]) != sorted(locations_1)):
            raise SystemExit(f"Verification failed for {slug}: {result}")
        print(f"{slug}: maxima, ties, coordinates and area-weighted change verified")


if __name__ == "__main__":
    main()
