import ReactMarkdown from 'react-markdown';
import { heatAtlasTurkishCountries, heatAtlasTurkishMethod, heatAtlasTurkishTitle } from './heatAtlasTurkish';
import turkiyeMap from '../images/heat-atlas/turkiye-2026.webp';
import turkiye from '../projects/so-where-is-it-hot/turkiye.md?raw';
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

type AtlasLanguage = 'en' | 'tr';

export function HeatAtlasCard({ language = 'en' }: { language?: AtlasLanguage }) {
  const tr = language === 'tr';
  return (
    <article className="atlas-card atlas-card-research" lang={language}>
      <div className="atlas-card-copy">
        <h2><a href={root}>{tr ? heatAtlasTurkishTitle : heatAtlasTitle}</a></h2>
        <p>{tr ? 'Aşırı sıcaklar nerede sık görülüyor? Sıcak günler nerede artıyor? Ülke haritalarını geçmiş ortalamalarıyla birlikte incele.' : 'Where does extreme heat recur, and where are hot days becoming more frequent? Explore the country maps and their historical baselines.'}</p>
        <a className="text-link" href={root}>{tr ? 'Atlası incele' : 'Explore the atlas'} <span aria-hidden="true">→</span></a>
      </div>
      <img className="atlas-card-map" src={turkiyeMap} width={2400} height={2400} loading="lazy"
        alt={tr ? 'Türkiye’de 2026 sıcak gün sayısını 1991–2020 ortalamasıyla karşılaştıran üç panel' : 'Three maps of Türkiye comparing hot days in 2026 with the 1991–2020 average'} />
    </article>
  );
}

const countries = [
  {
    slug: 'turkiye',
    name: 'Türkiye',
    year: 2026,
    title: 'Türkiye: Days Above 35 °C',
    description: 'Days above 35 °C in Türkiye in 2026 compared with the 1991–2020 average.',
    map: turkiyeMap,
    story: turkiye,
    summary: 'The cell near Ortaköy in Silopi recorded 110 days above 35 °C, the highest count in Türkiye, even though its historical average was 118.9. The largest increase was at the other end of the country, near Rahmanca in Edirne (+20.9 days). The area-weighted national count fell from 15.61 to 14.73 days.',
  },
  {
    slug: 'france',
    name: 'France',
    year: 2026,
    title: 'France: Days Above 35 °C',
    description: 'Days above 35 °C in 2026 compared with the 1991–2020 average in metropolitan France, including Corsica.',
    map: franceMap,
    story: france,
    summary: 'Across metropolitan France, including Corsica, the area-weighted count rose from 1.9 days to 23.5. The grid cell near Uzès had both the most hot days (76) and the largest increase (+62.2 days). The historical map shows how concentrated the 35 °C exceedances used to be. In 2026, they extended across a much broader part of the mainland.',
  },
  {
    slug: 'germany',
    name: 'Germany',
    year: 2026,
    title: 'Germany: Days Above 35 °C',
    description: 'Days above 35 °C in Germany in 2026 compared with the 1991–2020 average.',
    map: germanyMap,
    story: germany,
    summary: 'The largest increase appeared along the Upper Rhine, near Meißenheim (+19.0 days), while the highest count was in a different cell, near Scheibenhardt (21 days). Across Germany, the area-weighted count rose from 0.42 to 4.19 days. The two markers show how even neighbouring parts of the southwest can lead on different measures.',
  },
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    year: 2026,
    title: 'United Kingdom: Days Above 35 °C',
    description: 'Two grid cells in southern England recorded two days above 35 °C, the highest count in the UK map.',
    map: ukMap,
    story: uk,
    summary: 'The exceedances were confined to southern England. Cells near Broad Hinton and Compton tied for the highest count, at two days apiece. Broad Hinton also had the largest increase (+2.0 days), while the area-weighted increase across the UK was only 0.14 days. At a fixed threshold of 35 °C, a local hot spell can leave a small footprint on the national map.',
  },
  {
    slug: 'spain',
    name: 'Spain',
    year: 2026,
    title: 'Spain’s Days Above 35 °C',
    description: 'Where hot days were most frequent in 2026, and where they rose the most above the local average.',
    map,
    story: spain,
    summary: 'The cell near Carmona had the highest count, at 97 days, against a historical average of 70.5. The largest increase was much farther northeast, near Alcanó (+53.9 days). Spain’s area-weighted count rose from 17.0 to 38.8 days. The difference panel draws attention to places gaining many more hot days than usual, even where the 2026 count is lower.',
  },
  {
    slug: 'netherlands',
    name: 'Netherlands',
    year: 2026,
    title: 'Netherlands: Days Above 35 °C',
    description: 'Days above 35 °C in the European Netherlands in 2026 compared with the 1991–2020 average.',
    map: netherlandsMap,
    story: netherlands,
    summary: 'The European Netherlands averaged 0.51 days above the threshold in 2026, against 0.05 historically. A cell on the Limburg border near Herkenbosch recorded six days and also had the largest increase (+5.5 days). On the population overlay, the dense western urban corridor and the largest increase in the southeast stand out in different parts of the map.',
  },
  {
    slug: 'italy',
    name: 'Italy',
    year: 2026,
    title: 'Italy: Days Above 35 °C',
    description: 'Days above 35 °C in Italy in 2026 compared with the 1991–2020 average.',
    map: italyMap,
    story: italy,
    summary: 'The area-weighted count rose from 7.0 to 25.8 days. Both markers point to the cell near Sarteano, with 71 hot days compared with a historical average of 13.3. The maps also show why the baseline matters for Sicily and Sardinia: a place with many hot days can already have had a high historical count.',
  },
  {
    slug: 'poland',
    name: 'Poland',
    year: 2026,
    title: 'Poland: Days Above 35 °C',
    description: 'Days above 35 °C in 2026 compared with the 1991–2020 average in Poland.',
    map: polandMap,
    story: poland,
    summary: 'The area-weighted count rose from 0.48 to 4.26 days. The cell near Grębów, between Tarnobrzeg and Stalowa Wola, had both the highest count (11 days) and the largest increase (+9.6 days). The maps show how several additional hot days can change the local picture where the threshold was rarely crossed in the baseline.',
  },
];

export default function HeatAtlas({ country, language }: { country?: string; language: AtlasLanguage }) {
  const tr = language === 'tr';
  const title = tr ? heatAtlasTurkishTitle : heatAtlasTitle;
  const entry = countries.find(({ slug }) => slug === country);
  if (entry) {
    const translation = tr ? heatAtlasTurkishCountries[entry.slug] : undefined;
    return (
      <article className="prose-page equal-land" lang={language}>
        <header className="page-intro">
          <p className="eyebrow"><a href={root}>{title}</a></p>
          <h1>{translation ? `${translation.name} — 35 °C’yi aşan günler` : entry.title}</h1>
          <p>{translation ? `${entry.year} sıcak gün sayısı ve 1991–2020 ortalaması` : entry.description}</p>
        </header>
        <figure className="heat-atlas-map">
          <a href={entry.map} aria-label={translation ? `${translation.name} haritasını tam boyutta aç` : `Open the full-size ${entry.name} heat map`}>
            <img src={entry.map} width={2400} height={2400}
              alt={translation ? `${translation.name}: 2026’da 35 °C’yi aşan gün sayısı, 1991–2020 ortalaması ve nüfus katmanıyla birlikte fark` : `${entry.name}’s days above 35 °C in ${entry.year}, the 1991–2020 average, and the difference with residential population`} />
          </a>
          <figcaption>{tr ? 'Her yıl 1 Ocak–2 Aralık. Üçüncü panel, yerel geçmiş ortalamaya göre farkı gösteriyor.' : '1 January–2 December in every year. The third panel shows the difference from the local historical average.'}</figcaption>
        </figure>
        {translation ? (
          <>
            <p>{translation.summary}</p>
            <p><strong>1 · En büyük artış.</strong> {translation.markers[0]}</p>
            <p><strong>2 · En fazla sıcak gün.</strong> {translation.markers[1]}</p>
            {entry.slug === 'turkiye' && <p>Her iki işaret de ülke sınırını aşan model hücrelerini gösteriyor. Yer adları, hücrelerin Türkiye’de kalan kesimlerine yakın yerleşimlere ait.</p>}
            <p><a href={root + '#method'}>Harita nasıl hazırlanıyor?</a></p>
          </>
        ) : <ReactMarkdown>{entry.story}</ReactMarkdown>}
      </article>
    );
  }

  return (
    <article className="prose-page equal-land" lang={language}>
      <header className="page-intro">
        <p className="eyebrow">{tr ? 'Araştırma projesi · İklim atlası' : 'Research project · Climate atlas'}</p>
        <h1>{title}</h1>
        <p>{tr ? 'Aşırı sıcaklar nerede sık görülüyor, sıcak günler nerede artıyor?' : 'Where is extreme heat frequent, and where are hot days becoming more common?'}</p>
      </header>
      <p><a href="#method">{tr ? "Yöntem" : "Method"}</a> · <a href="#countries">{tr ? "Ülke haritaları" : "Country maps"}</a></p>

      <section aria-labelledby="method">
        <h2 id="method">{tr ? 'Atlas nasıl hazırlanıyor?' : 'How the atlas is made'}</h2>
        {tr ? <ReactMarkdown>{heatAtlasTurkishMethod}</ReactMarkdown> : (<>
        <p>A count of hot days answers one question. The change from a place’s own historical average answers another. Each country has three panels so both can be read on the same page.</p>
        <ol>
          <li><strong>Count days above 35 °C.</strong> Use the <a href="https://power.larc.nasa.gov/docs/services/api/temporal/daily/">NASA POWER</a> daily maximum air temperature at 2 m. Count days strictly above 35 °C in each 0.5° × 0.625° grid cell. The first panel covers 1 January–2 December 2026, in UTC.</li>
          <li><strong>Establish the local baseline.</strong> Count exceedances over the same calendar dates in each year from 1991 to 2020, skipping 29 February, and average those 30 counts cell by cell. The first two panels share a colour scale so the raw counts can be compared directly within each country.</li>
          <li><strong>Calculate the change.</strong> Subtract the historical average from the 2026 count. Orange shows more hot days than usual and blue shows fewer. Marker 1 shows the largest increase in days. Marker 2 shows the highest 2026 count. Both numbers appear together when the same cell tops both measures. Tied maxima are shown separately.</li>
          <li><strong>Read the population overlay.</strong> The dots show estimated residential population from <a href="https://human-settlement.emergency.copernicus.eu/downloadWizard.php">GHSL 2025</a> at 1 km resolution. Larger dots indicate more residents. The headline country figure weights the change by the area of each temperature cell within the mapped boundary.</li>
        </ol>
        <p>Read the legend on each map before comparing colour intensity across countries. The 35 °C threshold is shared, while the colour bands vary with the range of values. The maps cover gridded air temperature and residential population. Local heat vulnerability also depends on health, housing and access to cooling.</p>
        </>)}
        <p><a href="https://github.com/kenancolak/urban-climate-notes/tree/main/projects/so-where-is-it-hot/reproduction">{tr ? '2026 atlas verisi ve yeniden üretim için Python kodu' : 'Reproduce the 2026 atlas using the frozen cell counts and Python code'}</a>.</p>
      </section>

      <section aria-labelledby="countries">
        <h2 id="countries">{tr ? 'Ülke haritaları' : 'Country maps'}</h2>
        <nav aria-label={tr ? 'Ülke haritaları' : 'Country maps'} className="equal-land-country-links">
          {countries.map(({ slug, name }) => (
            <a key={slug} href={`#${slug}`}>{tr ? heatAtlasTurkishCountries[slug].name : name}</a>
          ))}
          <a href="#usa">{tr?"ABD":"United States"}</a>
        </nav>
        {countries.map(({ slug, name, year, map, summary }) => {
          const translation = tr ? heatAtlasTurkishCountries[slug] : undefined;
          const countryName = translation?.name ?? name;
          const analysis = tr ? `${countryName} incelemesini oku` : `Read the ${countryName} analysis`;
          return (
            <section key={slug} aria-labelledby={slug}>
              <h3 id={slug}>{countryName} · {year}</h3>
              <p>{translation?.summary ?? summary}</p>
              <figure className="heat-atlas-map">
                <a href={root + slug + '/'} aria-label={analysis}>
                  <img src={map} width={2400} height={2400} loading="lazy"
                    alt={tr ? `${countryName} için 35 °C’yi aşan günleri geçmiş ortalamayla karşılaştıran üç panel` : `Three maps comparing ${countryName}’s days above 35 °C with its historical average`} />
                </a>
              </figure>
              <p><a className="text-link" href={root + slug + '/'}>{analysis} <span aria-hidden="true">→</span></a></p>
            </section>
          );
        })}
        <section><h3 id="usa">{tr?'ABD':'United States'} · 2026</h3>
        <p>{tr?'Her yıl 1 Ocak–2 Aralık arasında 35 °C’yi aşan günler.':'Days above 35 °C from 1 January to 2 December in each year.'}</p>
        {['heat','states'].map((k,i)=><a key={k} href={'/atlas/usa-'+k+'.webp'}><img loading="lazy" src={'/atlas/usa-'+k+'.webp'} alt={i?'Texas & California · 2026':'United States · 2026 vs 1991–2020'}/></a>)}</section>
      </section>
    </article>
  );
}
