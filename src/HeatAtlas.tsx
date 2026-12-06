import ReactMarkdown from 'react-markdown';
import map from '../images/heat-atlas/spain-2026.webp';
import spain from '../projects/so-where-is-it-hot/spain.md?raw';
import ukMap from '../images/heat-atlas/united-kingdom-2026.webp';
import uk from '../projects/so-where-is-it-hot/united-kingdom.md?raw';
import germanyMap from '../images/heat-atlas/germany-2026.webp';
import germany from '../projects/so-where-is-it-hot/germany.md?raw';
import netherlandsMap from '../images/heat-atlas/netherlands-2026.webp';
import netherlands from '../projects/so-where-is-it-hot/netherlands.md?raw';

import italyMap from '../images/heat-atlas/italy-2026.webp';
import italy from '../projects/so-where-is-it-hot/italy.md?raw';

import franceMap from '../images/heat-atlas/france-2026.webp';
import france from '../projects/so-where-is-it-hot/france.md?raw';
import polandMap from '../images/heat-atlas/poland-2026.webp';
import poland from '../projects/so-where-is-it-hot/poland.md?raw';

const root = import.meta.env.BASE_URL + 'research/so-where-is-it-hot/';
export const heatAtlasTitle = 'So, Where Is It Hot?';

export function HeatAtlasCard() {
  return (
    <article className="atlas-card atlas-card-research">
      <div className="atlas-card-copy">
        <h2><a href={root}>{heatAtlasTitle}</a></h2>
        <p>Where does extreme heat recur, and where are hot days becoming more frequent? Explore the country maps and their historical baselines.</p>
        <a className="text-link" href={root}>Explore the atlas <span aria-hidden="true">→</span></a>
      </div>
      <img className="atlas-card-map" src={map} width={2400} height={2400} loading="lazy"
        alt="Three maps of Spain comparing hot days in 2026 with the 1991–2020 average" />
    </article>
  );
}

const countries = [
  {
    slug: 'france',
    name: 'France',
    year: 2026,
    title: 'France: Days Above 35 °C',
    description: 'Days above 35 °C in 2026 compared with the 1991–2020 average in metropolitan France, including Corsica.',
    map: franceMap,
    story: france,
    summary: 'The area-weighted change was +21.57 days above 35 °C. The highest grid-cell count was 76 days.',
  },
  {
    slug: 'germany',
    name: 'Germany',
    year: 2026,
    title: 'Germany: Days Above 35 °C',
    description: 'Days above 35 °C in Germany in 2026 compared with the 1991–2020 average.',
    map: germanyMap,
    story: germany,
    summary: 'The area-weighted count rose by 3.77 days above 35 °C. The highest count was 21 days near Karlsruhe, while the largest increase was farther south along the Upper Rhine.',
  },
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    year: 2026,
    title: 'United Kingdom: Days Above 35 °C',
    description: 'Two grid cells in southern England recorded two days above 35 °C, the highest count in the UK map.',
    map: ukMap,
    story: uk,
    summary: 'Days above 35 °C were confined to southern England. The highest count was two days, and the area-weighted increase across the UK was 0.14 days.',
  },
  {
    slug: 'spain',
    name: 'Spain',
    year: 2026,
    title: 'Spain’s Days Above 35 °C',
    description: 'Where hot days were most frequent in 2026, and where they rose the most above the local average.',
    map,
    story: spain,
    summary: 'Spain averaged 21.8 more days above 35 °C than in 1991–2020, weighted by area. The largest increase occurred in a different place from the highest hot-day count.',
  },
  {
    slug: 'netherlands',
    name: 'Netherlands',
    year: 2026,
    title: 'Netherlands: Days Above 35 °C',
    description: 'Days above 35 °C in the European Netherlands in 2026 compared with the 1991–2020 average.',
    map: netherlandsMap,
    story: netherlands,
    summary: 'A grid cell on the Limburg border recorded six days above 35 °C, against a historical average of half a day. The area-weighted increase across the European Netherlands was 0.46 days.',
  },
  {
    slug: 'italy',
    name: 'Italy',
    year: 2026,
    title: 'Italy: Days Above 35 °C',
    description: 'Days above 35 °C in Italy in 2026 compared with the 1991–2020 average.',
    map: italyMap,
    story: italy,
    summary: 'An area-weighted increase of 18.8 days above 35 °C. The highest count was 71 days in a grid cell in southern Tuscany.',
  },
  {
    slug: 'poland',
    name: 'Poland',
    year: 2026,
    title: 'Poland: Days Above 35 °C',
    description: 'Days above 35 °C in 2026 compared with the 1991–2020 average in Poland.',
    map: polandMap,
    story: poland,
    summary: 'The area-weighted change was +3.78 days above 35 °C. The highest grid-cell count was 11 days.',
  },
];

export default function HeatAtlas({ country }: { country?: string }) {
  const entry = countries.find(({ slug }) => slug === country);
  if (entry) {
    return (
      <article className="prose-page equal-land" lang="en">
        <header className="page-intro">
          <p className="eyebrow"><a href={root}>{heatAtlasTitle}</a></p>
          <h1>{entry.title}</h1>
          <p>{entry.description}</p>
        </header>
        <figure className="heat-atlas-map">
          <a href={entry.map} aria-label={`Open the full-size ${entry.name} heat map`}>
            <img src={entry.map} width={2400} height={2400}
              alt={`${entry.name}’s days above 35 °C in ${entry.year}, the 1991–2020 average, and the difference with residential population`} />
          </a>
          <figcaption>1 January–2 December in every year. The third panel shows the difference from the local historical average.</figcaption>
        </figure>
        <ReactMarkdown>{entry.story}</ReactMarkdown>
      </article>
    );
  }

  return (
    <article className="prose-page equal-land" lang="en">
      <header className="page-intro">
        <p className="eyebrow">Research project · Climate atlas</p>
        <h1>{heatAtlasTitle}</h1>
        <p>Where is extreme heat frequent, and where are hot days becoming more common?</p>
      </header>
      <p><a href="#method">Method</a> · <a href="#countries">Country maps</a></p>

      <section aria-labelledby="method">
        <h2 id="method">How the atlas is made</h2>
        <ol>
          <li><strong>Count hot days.</strong> Each day is counted when the <a href="https://power.larc.nasa.gov/docs/services/api/temporal/daily/">NASA POWER</a> daily maximum 2 m air temperature is above 35 °C. The temperature grid is 0.5° × 0.625° and days use UTC.</li>
          <li><strong>Calculate the local baseline.</strong> For each cell, average its hot-day counts from 1991 to 2020. Each year uses the same calendar dates as the comparison year, excluding 29 February.</li>
          <li><strong>Map the difference.</strong> Subtract the historical average from the comparison-year count. The first two maps use the same colour scale. On the third map, orange indicates more hot days and blue indicates fewer. Marker 1 identifies the largest increase. Marker 2 identifies the highest current-year count. A combined marker means both occur in the same cell.</li>
          <li><strong>Add population.</strong> The dots on the difference map show <a href="https://human-settlement.emergency.copernicus.eu/downloadWizard.php">GHSL 2025 residential population</a>. Larger dots indicate more residents. Country summaries are area-weighted using the mapped boundary.</li>
        </ol>
        <p>The 35 °C threshold is shared across countries. The maps use gridded air-temperature estimates and show where hot days overlap with residential population. Local heat vulnerability also depends on factors such as health, housing and access to cooling.</p>
      </section>

      <section aria-labelledby="countries">
        <h2 id="countries">Country maps</h2>
        <nav aria-label="Country maps" className="equal-land-country-links">
          {countries.map(({ slug, name }) => <a key={slug} href={`#${slug}`}>{name}</a>)}
        </nav>
        {countries.map(({ slug, name, year, map, summary }) => (
          <section key={slug} aria-labelledby={slug}>
            <h3 id={slug}>{name} · {year}</h3>
            <p>{summary}</p>
            <figure className="heat-atlas-map">
              <a href={root + slug + '/'} aria-label={`Read the ${name} analysis`}>
                <img src={map} width={2400} height={2400} loading="lazy"
                  alt={`Three maps comparing ${name}’s days above 35 °C with its historical average`} />
              </a>
            </figure>
            <p><a className="text-link" href={root + slug + '/'}>Read the {name} analysis <span aria-hidden="true">→</span></a></p>
          </section>
        ))}
      </section>
    </article>
  );
}
