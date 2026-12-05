import ReactMarkdown from 'react-markdown';
import map from '../images/heat-atlas/spain-2026.webp';
import spain from '../projects/so-where-is-it-hot/spain.md?raw';

const root = import.meta.env.BASE_URL + 'research/so-where-is-it-hot/';
export const heatAtlasTitle = 'So, Where Is It Hot?';

export function HeatAtlasCard() {
  return (
    <article className="atlas-card atlas-card-research">
      <div className="atlas-card-copy">
        <h2><a href={root}>{heatAtlasTitle}</a></h2>
        <p>Where does extreme heat recur, and where are hot days becoming more frequent? Explore the first country map, Spain.</p>
        <a className="text-link" href={root}>Explore the atlas <span aria-hidden="true">→</span></a>
      </div>
      <img className="atlas-card-map" src={map} width={2400} height={2400} loading="lazy"
        alt="Three maps of Spain comparing hot days in 2026 with the 1991–2020 average" />
    </article>
  );
}

export default function HeatAtlas({ country }: { country?: 'spain' }) {
  if (country === 'spain') {
    return (
      <article className="prose-page equal-land" lang="en">
        <header className="page-intro">
          <p className="eyebrow"><a href={root}>{heatAtlasTitle}</a></p>
          <h1>Spain’s Days Above 35 °C</h1>
          <p>Where hot days were most frequent in 2026, and where they rose the most above the local average.</p>
        </header>
        <figure className="heat-atlas-map">
          <a href={map} aria-label="Open the full-size Spain heat atlas map">
            <img src={map} width={2400} height={2400}
              alt="Spain’s days above 35 °C in 2026, the 1991–2020 average, and the difference overlaid with residential population" />
          </a>
          <figcaption>1 January–2 December in every year. The third panel shows 2026 minus the local historical average.</figcaption>
        </figure>
        <ReactMarkdown>{spain}</ReactMarkdown>
      </article>
    );
  }

  return (
    <section className="prose-page equal-land" lang="en">
      <header className="page-intro">
        <p className="eyebrow">Research project · Climate atlas</p>
        <h1>{heatAtlasTitle}</h1>
        <p>A climate atlas of extreme heat and population exposure.</p>
      </header>
      <p>Each country map compares the number of days above 35 °C with the 1991–2020 average for the same dates. A third panel shows where hot days became more or less frequent and where people live.</p>
      <h2>Country maps</h2>
      <ul><li><a href={root + 'spain/'}>Spain · 2026</a></li></ul>
    </section>
  );
}
