import { identity, biography } from './profile';
import noteOneSource from '../notes/01-is-the-planet-really-warming.qmd?raw';
import noteTwoSource from '../notes/02-when-the-city-refuses-to-cool.qmd?raw';
import noteThreeSource from '../notes/03-how-much-does-urban-form-matter-for-heat.qmd?raw';
import noteFourSource from '../notes/04-what-temperature-are-we-actually-measuring.qmd?raw';
import noteFiveSource from '../notes/05-can-you-zone-the-wind.qmd?raw';

const optimizedImage = (filename: string) =>
  `${import.meta.env.BASE_URL}images/optimized/${filename}.webp`;

const noteOneCover = optimizedImage('01_Urban_Climate_Notes_Cover');
const noteOneGlobal = optimizedImage('02_Global_Warming_Trend');
const noteOneReno = optimizedImage('03_Reno_Satellite_Context');
const noteOneCity = optimizedImage('04_Reno_City_Context');
const noteTwoCover = optimizedImage('02_Urban_Climate_Notes_Cover');
const noteTwoTokyo = optimizedImage('02_Tokyo_Temperature_Trends');
const noteTwoNight = optimizedImage('03_Tokyo_After_Sunset');
const noteTwoGarden = optimizedImage('04_Uchimizu_Imperial_Gardens');
const noteThreeCover = optimizedImage('03_Urban_Climate_Notes_Cover');
const noteThreeDayNight = optimizedImage('02_Shade_Is_Not_Cooling');
const noteThreeSVF = optimizedImage('03_Urban_Geometry_SVF');
const noteThreeContext = optimizedImage('04_Thermal_Influence');
const noteFourCover = optimizedImage('04_Urban_Climate_Notes_Cover');
const noteFourECOSTRESS = optimizedImage('04_ECOSTRESS_Burn_Risk');
const noteFourStadium = optimizedImage('04_Glendale_Stadium_Surface_Context');
const noteFourNeighborhood = optimizedImage('04_Phoenix_Neighborhood_Thermal_Context');
const noteFourVIIRS = optimizedImage('04_VIIRS_Night_LST');
const noteFiveCover = optimizedImage('05_Stuttgart_Cover');
const noteFiveHills = optimizedImage('05_Stuttgart_Hills');
const noteFivePlanning = optimizedImage('05_Stuttgart_Planning');
const noteFiveNight = optimizedImage('05_Stuttgart_Night');
const noteFiveSUHI = `${import.meta.env.BASE_URL}images/optimized/05_Stuttgart_SUHI_corrected.jpg`;

export type Note = {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  city: string;
  date: string;
  modified?: string;
  categories: string[];
  cover: string;
  source: string;
  imageFiles: Record<string, string>;
};

export const notes: Note[] = [
  {
    number: '01',
    slug: 'is-the-planet-really-warming',
    title: 'Is the Planet Really Getting Warmer?',
    subtitle: 'Reno, urban climate, and the fading art of reading a place',
    city: 'Reno, Nevada',
    date: 'October 1, 2026',
    categories: ['Urban Climate', 'Climate Change', 'Urban Planning', 'Urban Morphology'],
    cover: noteOneCover,
    source: noteOneSource,
    imageFiles: {
      'notes/01/01_Urban_Climate_Notes_Cover.jpg': noteOneCover,
      'notes/01/02_Global_Warming_Trend.jpg': noteOneGlobal,
      'notes/01/03_Reno_Satellite_Context.jpg': noteOneReno,
      'notes/01/04_Reno_City_Context.jpg': noteOneCity,
    },
  },
  {
    number: '02',
    slug: 'when-the-city-refuses-to-cool',
    title: 'When the City Refuses to Cool',
    subtitle: 'Waiting for the temperature to fall in Tokyo',
    city: 'Tokyo, Japan',
    date: 'October 7, 2026',
    modified: '2026-11-04',
    categories: ['Urban Climate', 'Urban Heat Island', 'Tokyo', 'Urban Planning'],
    cover: noteTwoCover,
    source: noteTwoSource,
    imageFiles: {
      'notes/02/01_Urban_Climate_Notes_Cover.png': noteTwoCover,
      'notes/02/02_Tokyo_Temperature_Trends.png': noteTwoTokyo,
      'notes/02/03_Tokyo_After_Sunset.png': noteTwoNight,
      'notes/02/04_Uchimizu_Imperial_Gardens.png': noteTwoGarden,
    },
  },

{
  number: '03',
  slug: 'how-much-does-urban-form-matter-for-heat',
  title: 'How Much Does Urban Form Matter for Heat?',
  subtitle: 'Hong Kong, street canyons, and the geometry of cooling',
  city: 'Hong Kong',
  date: 'October 12, 2026',
  categories: [
    'Urban Climate',
    'Urban Morphology',
    'Hong Kong',
    'Urban Planning'
  ],
  cover: noteThreeCover,
  source: noteThreeSource,
  imageFiles: {
    'notes/03/01_Urban_Climate_Notes_Cover.png': noteThreeCover,
    'notes/03/02_Shade_Is_Not_Cooling.png': noteThreeDayNight,
    'notes/03/03_Urban_Geometry_SVF.png': noteThreeSVF,
    'notes/03/04_Thermal_Influence.png': noteThreeContext,
  },
},
  {
    number: '04',
    slug: 'what-temperature-are-we-actually-measuring',
    title: 'What Temperature Are We Actually Measuring?',
    subtitle: 'Phoenix, satellite heat maps, and the air above the street',
    city: 'Phoenix, Arizona',
    date: 'October 21, 2026',
    modified: '2026-11-04',
    categories: ['Urban Climate', 'Land Surface Temperature', 'Phoenix', 'Remote Sensing', 'Urban Planning'],
    cover: noteFourCover,
    source: noteFourSource,
    imageFiles: {
      'notes/04/01_Urban_Climate_Notes_Cover.png': noteFourCover,
      'notes/04/02_ECOSTRESS_Burn_Risk.png': noteFourECOSTRESS,
      'notes/04/03_Glendale_Stadium_Surface_Context.png': noteFourStadium,
      'notes/04/04_Phoenix_Neighborhood_Thermal_Context.png': noteFourNeighborhood,
      'notes/04/05_VIIRS_Night_LST.png': noteFourVIIRS,
    },
  },
  {
    number: '05',
    slug: 'can-you-zone-the-wind',
    title: 'Can You Zone the Wind?',
    subtitle: 'Stuttgart, cold-air corridors, and the limits of planning',
    city: 'Stuttgart, Germany',
    date: 'November 2, 2026',
    modified: '2026-11-04',
    categories: ['Urban Climate', 'Planning Law', 'Urban Planning', 'Stuttgart', 'Climate Adaptation'],
    cover: noteFiveCover,
    source: noteFiveSource,
    imageFiles: {
      'notes/05/01_Stuttgart_Cover.webp': noteFiveCover,
      'notes/05/02_Stuttgart_Hills.webp': noteFiveHills,
      'notes/05/03_Stuttgart_Planning.webp': noteFivePlanning,
      'notes/05/04_Stuttgart_Night.webp': noteFiveNight,
      'notes/05/05_Stuttgart_SUHI_corrected.jpg': noteFiveSUHI,
    },
  },
];

export function getArticleMarkdown(source: string) {
  return source
    .replace(/^---\s*[\s\S]*?---\s*/, '')
    .replace(/<!--[\s\S]*?-->\s*/g, '')
    .replace(/^!\[[^\]]*\]\(\.\.\/images\/notes\/[^)]+\)\{[^}]+\}\s*/, '')
    .replace(
      /!\[([^\]]*)\]\(([^)]+)\)\{([^}]+)\}/g,
      (_match, altText: string, imagePath: string, attributes: string) => {
        const figureAlt = attributes.match(/fig-alt="([^"]*)"/)?.[1] ?? altText;
        return `![${figureAlt}](${imagePath})`;
      },
    )
    .replace(
      /<div class="image-caption">\s*([\s\S]*?)\s*<\/div>/g,
      (_match, caption: string) => `*${caption.trim()}*`,
    );
}

export function getHeadings(markdown: string) {
  return markdown
    .split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => {
      const title = line.slice(3).trim();
      return { title, id: slugify(title) };
    });
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export const sectionSearchContent = [
  { title: 'PhD thesis · Antalya', href:'/research/thesis', description:'Stable urban and forest surfaces in Antalya, 2017–2025. Doctoral research at Akdeniz University by Kenan Çolak.', content:'Doctoral thesis surface urban heat island morphology Landsat Antalya doktora tezi kararlı çekirdekler' },
  { title: 'Research locations', href:'/research/locations', description:'Explore selected studies in Türkiye, Canada, Switzerland and the Netherlands.', content:'Map Antalya Metro Vancouver Utrecht Ede Gouda Eindhoven Basel araştırma haritası' },
  { title: 'Are We Cooling Streets or People?', href: '/today/austin-reflective-pavements', description: 'Austin’s reflective pavement trial raises questions about surface temperature, pedestrian comfort and how cities measure climate adaptation.', content: 'Austin Texas reflective pavement asphalt urban heat surface temperature air temperature thermal comfort Antalya December 2026' },
  { title: 'Copenhagen: The Cost of Living in a Safer City', href: '/today/copenhagen-climate-adaptation-housing-costs', description: 'A Copenhagen housing study examines how climate adaptation and sewer infrastructure costs could affect rents, raising questions about urban density, housing affordability and climate justice.', content: 'Copenhagen Denmark Hørgården housing rent climate adaptation stormwater drainage urban morphology climate justice November 2026' },
  {
    title: 'Urban Climate Today', href: '/today',
    description: 'Independent analysis of contemporary urban climate developments, evidence and policy.',
    content: 'Urban Climate Today news climate policy evidence cities COP31 Antalya resilience urban finance',
  },
  {
    title: 'COP31 in Antalya: How Will Climate Finance Reach Cities?',
    href: '/today/cop31-urban-climate-finance',
    description: 'The Antalya Compact, SURFF and the challenge of financing urban climate adaptation.',
    content: 'COP31 Antalya Compact SURFF Sustainable Urban Resilience Financing Facility climate finance buildings UN-Habitat 2026',
  },
  { title: 'COP31 in Antalya: Climate Finance Is Back on the Negotiating Table', href: '/today/cop31-adaptation-finance-negotiations', description: 'The revised COP31 negotiating draft removed a proposed adaptation finance target, raising questions about urban implementation.', content: 'COP31 Antalya adaptation finance negotiations 120 billion SURFF climate cities 21 November 2026' },
  { title: 'Curriculum vitae', href: '/cv', description: 'Kenan Çolak’s academic profile and CV.', content: 'Curriculum vitae academic profile' },
  { title: 'Contact', href: '/contact', description: 'Academic collaboration and verified profile links.', content: 'Contact academic collaboration postdoctoral research' },
  {
    title: 'Methods',
    href: '/methods',
    description: 'Land surface temperature, air temperature, urban heat islands, remote sensing, GIS and morphology.',
    content:
      'Satellite-derived land surface temperature measures the thermal state of the Earth surface and is not the same as air temperature. Meteorological observations measure atmospheric conditions close to the surface and are essential for human thermal exposure. Urban heat island describes the temperature difference between urban environments and less urbanized surroundings. Remote sensing sources include Landsat, Sentinel-2, MODIS and ECOSTRESS. Google Earth Engine processes large satellite archives. Urban form influences solar exposure, shading, ventilation, heat storage, surface properties and vegetation. Long-term comparisons require stable, comparable areas.',
  },
  {
    title:'Research collaboration', href:'/collaboration', description:'Joint research on land use, urban heat and pedestrian activity.', content:'Research collaboration urban climate partnership postdoc işbirliği',
  },
  {
    title:'Research resources', href:'/resources', description:'Urban climate datasets, methods, code and interactive tools.', content:'LST NDVI NDMI SUHI datasets readings terminology citations BibTeX RIS collaboration glossary kaynaklar sözlük',
  },
  {
    title: 'Atlases',
    href: '/atlases',
    description: 'Explore country maps of population geography and extreme heat.',
    content: 'Equal People, Unequal Land population atlas and So, Where Is It Hot? climate atlas',
  },
  {
    title: 'So, Where Is It Hot?',
    href: '/research/so-where-is-it-hot',
    description: 'A climate atlas of extreme heat and population exposure.',
    content: 'Extreme heat atlas hot days 35 degrees population exposure climate normals 1991–2020 maps',
  },
  {
    title: 'Türkiye: Days Above 35 °C',
    href: '/research/so-where-is-it-hot/turkiye',
    description: 'Days above 35 °C in Türkiye in 2026 compared with the 1991–2020 average, with residential population.',
    content: 'Türkiye Turkey 2026 heat atlas hot days 35 degrees NASA POWER GHSL population',
  },
  {
    title: 'Spain’s Days Above 35 °C',
    href: '/research/so-where-is-it-hot/spain',
    description: 'Where hot days were most frequent in Spain in 2026 and where they rose the most above the 1991–2020 average.',
    content: 'Spain heat atlas 2026 35 degrees daily maximum temperature Seville population GHSL NASA POWER',
  },
  {
    title: 'United Kingdom: Days Above 35 °C',
    href: '/research/so-where-is-it-hot/united-kingdom',
    description: 'Days above 35 °C in the United Kingdom in 2026, compared with the 1991–2020 average.',
    content: 'United Kingdom UK Britain England 2026 heat atlas 35 degrees population exposure NASA POWER',
  },
  {
    title: 'Germany: Days Above 35 °C',
    href: '/research/so-where-is-it-hot/germany',
    description: 'Days above 35 °C in Germany in 2026, compared with the 1991–2020 average.',
    content: 'Germany Deutschland 2026 heat atlas 35 degrees hot days population exposure NASA POWER',
  },
  {
    title: 'Netherlands: Days Above 35 °C',
    href: '/research/so-where-is-it-hot/netherlands',
    description: 'Days above 35 °C in the European Netherlands in 2026, compared with the 1991–2020 average.',
    content: 'Netherlands Holland Limburg 2026 heat atlas 35 degrees hot days population exposure NASA POWER',
  },
  {
    title: 'Italy: Days Above 35 °C',
    href: '/research/so-where-is-it-hot/italy',
    description: 'Days above 35 °C in Italy in 2026, compared with the 1991–2020 average.',
    content: 'Italy Italia Sicily Sardinia 2026 heat atlas 35 degrees hot days population exposure NASA POWER',
  },
  {
    title: 'France: Days Above 35 °C',
    href: '/research/so-where-is-it-hot/france',
    description: 'Days above 35 °C in 2026 compared with the 1991–2020 average in metropolitan France, including Corsica.',
    content: 'France 2026 heat atlas 35 degrees population exposure NASA POWER',
  },
  {
    title: 'Poland: Days Above 35 °C',
    href: '/research/so-where-is-it-hot/poland',
    description: 'Days above 35 °C in 2026 compared with the 1991–2020 average in Poland.',
    content: 'Poland 2026 heat atlas 35 degrees population exposure NASA POWER',
  },
  {
    title: 'Equal People, Unequal Land',
    href: '/research/equal-people-unequal-land',
    description: 'A population atlas with four equal-population sectors per country. Read the method and explore 15 countries.',
    content: 'Population geography atlas WorldPop equal population sectors spatial concentration France Germany Netherlands United Kingdom Italy Spain Poland trade compass Python GitHub',
  },
  {
    title: 'Research',
    href: '/research',
    description: 'Urban climate, urban morphology, remote sensing and climate-responsive planning.',
    content:
      'Urban Climate Notes examines how global climate processes interact with local urban environments, how physical city structure influences thermal conditions, and how Earth observation monitors urban surfaces and thermal change. Research connects environmental measurements with urban form, land use and planning, translating evidence into questions for policy, design and adaptation. Current work examines long-term urban thermal change, stability and comparability of urban and reference areas, and whether remotely sensed temperature changes reflect climate or urban form.',
  },
  {
    title: 'About',
    href: '/about',
    description: 'About the independent research and science communication project and its creator, Kenan Çolak.',
    content: biography,
  },
];

// Preserve editorial calendar dates across build/browser time zones.
export function publicationDate(note: Note) {
  const date = note.source.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
  if (!date) throw new Error(`Missing publication date: ${note.slug}`);
  return date;
}

const atlasCovers: Record<string, string> = {
  '/research/equal-people-unequal-land': '/atlas/population-cover.jpg',
  '/research/so-where-is-it-hot': '/atlas/heat-cover.jpg',
};

export function getSeoForRoute(route: string) {
  if (route === '/today/austin-reflective-pavements') return { title: 'Are We Cooling Streets or People?', description: 'Austin’s reflective pavement trial raises questions about surface temperature, pedestrian comfort and how cities measure climate adaptation.', image: '', type: 'article', publishedTime: '2026-12-02T00:00:00Z', modifiedTime: '', author: 'Kenan Çolak', keywords: ['Austin','Reflective Pavement','Urban Heat','Thermal Comfort','Urban Planning'] };
  if (route === '/today/copenhagen-climate-adaptation-housing-costs') return { title: 'Copenhagen: The Cost of Living in a Safer City', description: 'A Copenhagen housing study examines how climate adaptation and sewer infrastructure costs could affect rents, raising questions about urban density, housing affordability and climate justice.', image: '', type: 'article', publishedTime: '2026-11-25T00:00:00Z', modifiedTime: '', author: 'Kenan Çolak', keywords: ['Copenhagen','Housing','Climate Adaptation','Urban Morphology','Climate Finance'] };
  if (route === '/today/cop31-adaptation-finance-negotiations') return { title: 'COP31 in Antalya: Climate Finance Is Back on the Negotiating Table', description: 'The COP31 draft removed a proposed adaptation finance benchmark. What does that mean for cities trying to finance climate adaptation?', image: '', type: 'article', publishedTime: '2026-11-21T00:00:00Z', modifiedTime: '', author: 'Kenan Çolak', keywords: ['COP31','Antalya','Adaptation Finance','Urban Climate','Urban Planning'] };
  if (route === '/today/cop31-urban-climate-finance') {
    return {
      title: 'COP31 in Antalya: How Will Climate Finance Reach Cities?',
      description: 'A closer look at the Antalya Compact, SURFF and what it takes to turn urban climate commitments into financed neighbourhood-level projects.',
      image: '',
      type: 'article',
      publishedTime: '2026-11-19T00:00:00Z',
      modifiedTime: '',
      author: 'Kenan Çolak',
      keywords: ['COP31', 'Urban Climate', 'Climate Finance', 'Antalya', 'Climate Adaptation'],
    };
  }
  const article = notes.find((note) => route === `/notes/${note.slug}`);
  if (article) {
    return {
      title: article.title,
      description: `${article.subtitle}. An evidence-based urban climate note from ${article.city}.`,
      image: article.cover,
      type: 'article',
      publishedTime: `${publicationDate(article)}T00:00:00Z`,
      modifiedTime: article.modified,
      author: 'Kenan Çolak',
      keywords: article.categories,
    };
  }

  const page = sectionSearchContent.find((item) => item.href === route);
  if (page) {
    return {
      title: page.title,
      description: page.description,
      image: atlasCovers[route] ?? '',
      type: 'website',
      publishedTime: '',
      author: 'Kenan Çolak',
      keywords: ['urban climate', 'urban planning', 'climate research'],
    };
  }

  if (route === '/notes') {
    return {
      title: 'Published Notes',
      description: 'Evidence-based urban climate stories about cities, data and scientific literature.',
      image: '',
      type: 'website',
      publishedTime: '',
      author: 'Kenan Çolak',
      keywords: ['urban climate', 'climate change', 'urban heat', 'cities'],
    };
  }

  if (route === '/') {
    return {
      title: 'Urban climate researcher',
      description: identity,
      image: '',
      type: 'website',
      publishedTime: '',
      author: 'Kenan Çolak',
      keywords: ['urban climate', 'urban planning', 'climate research', 'remote sensing'],
    };
  }

  return {
    title: 'Page not found',
    description: 'The requested page could not be found.',
    image: '',
    type: 'website',
    publishedTime: '',
    author: 'Kenan Çolak',
    keywords: ['urban climate'],
  };
}
