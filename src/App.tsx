import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import logo from '../images/urban-climate-notes-logo.jpg';
import { AcademicAbout, CVPage, ContactPage, ProjectCards, ThemeToggle } from './AcademicProfile';
import { UrbanClimateTodayAustin, UrbanClimateTodayCopenhagen, UrbanClimateTodayArticle, UrbanClimateTodayFinanceUpdate, UrbanClimateTodayArchive } from './UrbanClimateToday';
import { getArticleMarkdown, getHeadings, getSeoForRoute, notes, publicationDate, sectionSearchContent, slugify } from './content';
import type { Note } from './content';
import EqualLand, { EqualLandCard } from './EqualLand';
import HeatAtlas, { HeatAtlasCard } from './HeatAtlas';

const baseUrl = import.meta.env.BASE_URL;

const navigation = [
  { en: 'Research', tr: 'Araştırma', route: '/research' },
  { en: 'Writing', tr: 'Yazılar', route: '/notes' },
  { en: 'Atlases', tr: 'Atlaslar', route: '/atlases' },
  { en: 'About', tr: 'Hakkımda', route: '/about' },
];

type Language = 'en' | 'tr';

function getBrowserRoute() {
  const hashRoute = window.location.hash.startsWith('#/')
    ? window.location.hash.slice(1)
    : undefined;
  if (hashRoute) return hashRoute;

  const pathname = window.location.pathname;
  const route = pathname.startsWith(baseUrl)
    ? pathname.slice(baseUrl.length)
    : pathname.replace(/^\/+/, '');
  return route ? `/${route.replace(/\/+$/, '')}` : '/';
}

function useRoute(initialRoute?: string) {
  const [route, setRoute] = useState(() => initialRoute ?? getBrowserRoute());

  useEffect(() => {
    const updateRoute = () => setRoute(getBrowserRoute());
    window.addEventListener('hashchange', updateRoute);
    window.addEventListener('popstate', updateRoute);
    return () => {
      window.removeEventListener('hashchange', updateRoute);
      window.removeEventListener('popstate', updateRoute);
    };
  }, []);
  return route;
}

function routeHref(route: string) {
  const path = route === '/' ? '' : `${route.replace(/^\/+|\/+$/g, '')}/`;
  return `${baseUrl}${path}`;
}

type AppProps = {
  initialRoute?: string;
};

function App({ initialRoute }: AppProps) {
  const route = useRoute(initialRoute);
  const [language, setLanguage] = useState<Language>('en');
  useEffect(() => {
    try {
      const saved = localStorage.getItem('site-language') ?? sessionStorage.getItem('site-language');
      if (saved === 'tr') setLanguage('tr');
    } catch {
      // The default language is available when browser storage is blocked.
    }
  }, []);
  const tr = language === 'tr';
  const label = (en: string, turkish: string) => tr ? turkish : en;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fragment = window.location.hash.slice(1);
    const target = fragment && !fragment.startsWith('/') ? document.getElementById(decodeURIComponent(fragment)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [route]);

  const article = route.startsWith('/notes/')
    ? notes.find((note) => route === `/notes/${note.slug}`)
    : undefined;

  useEffect(() => {
    const seo = getSeoForRoute(route);
    const title = seo.title;
    const description = seo.description;
    const image = seo.image || logo;
    document.title = `${title} | Kenan Çolak`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', `${title} | Kenan Çolak`);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    let imageMeta = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (!imageMeta) {
      imageMeta = document.createElement('meta');
      imageMeta.setAttribute('property', 'og:image');
      document.head.append(imageMeta);
    }
    imageMeta.content = new URL(image, 'https://www.kenancolak.com').href;
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `https://www.kenancolak.com${route === '/' ? '/' : `${route}/`}`);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://www.kenancolak.com${route === '/' ? '/' : `${route}/`}`);
  }, [article, route]);

  return (
    <div className="site-shell">
      <a className="skip-link" lang={language} href="#main-content">{label('Skip to content', 'İçeriğe geç')}</a>
      <header className="site-header" lang={language} onKeyDown={(event) => {
        if (event.key === 'Escape' && mobileMenuOpen) {
          setMobileMenuOpen(false);
          document.getElementById('menu-toggle')?.focus();
        }
      }}>
        <div className="header-inner">
          <a className="brand" href={routeHref('/')} aria-label="Kenan Çolak home">
            <span className="brand-name">Kenan Çolak</span>
          </a>
          <button
            id="menu-toggle"
            className="menu-toggle"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="site-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? label('Close menu', 'Menüyü kapat') : label('Menu', 'Menü')}
          </button>
          <nav
            id="site-navigation"
            className={`site-navigation${mobileMenuOpen ? ' is-open' : ''}`}
            aria-label={label('Main navigation', 'Ana menü')}
          >
            {navigation.map((item) => (
              <a
                key={item.route}
                className={isNavigationActive(route, item.route) ? 'active' : ''}
                aria-current={isNavigationActive(route, item.route) ? 'page' : undefined}
                href={routeHref(item.route)}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item[language]}
              </a>
            ))}
          </nav>
          <Search />
          <ThemeToggle />
          <button className="theme-toggle" type="button" lang={tr ? 'en' : 'tr'} onClick={() => {
            const next = tr ? 'en' : 'tr';
            setLanguage(next);
            try {
              localStorage.setItem('site-language', next);
            } catch {
              // Switching languages still works for the current page.
            }
          }}>{tr ? 'EN' : 'TR'}</button>
        </div>
      </header>

      <main id="main-content" className="page-container">
        {article ? (
          <ArticlePage note={article} />
        ) : route === '/notes' ? (
          <NotesPage />
        ) : route === '/today/austin-reflective-pavements' ? (
          <UrbanClimateTodayAustin />
        ) : route === '/today/copenhagen-climate-adaptation-housing-costs' ? (
          <UrbanClimateTodayCopenhagen />
        ) : route === '/today/cop31-adaptation-finance-negotiations' ? (
          <UrbanClimateTodayFinanceUpdate />
        ) : route === '/today/cop31-urban-climate-finance' ? (
          <UrbanClimateTodayArticle />
        ) : route === '/today' ? (
          <UrbanClimateTodayArchive />
        ) : route === '/methods' ? (
          <MethodsPage />
        ) : route === '/atlases' ? (
          <AtlasesPage language={language} />
        ) : route === '/research/equal-people-unequal-land' ? (
          <EqualLand />
        ) : route === '/research/so-where-is-it-hot' ? (
          <HeatAtlas language={language} />
        ) : route === '/research/so-where-is-it-hot/turkiye' ? (
          <HeatAtlas language={language} country="turkiye" />
        ) : route === '/research/so-where-is-it-hot/spain' ? (
          <HeatAtlas language={language} country="spain" />
        ) : route === '/research/so-where-is-it-hot/united-kingdom' ? (
          <HeatAtlas language={language} country="united-kingdom" />
        ) : route === '/research/so-where-is-it-hot/germany' ? (
          <HeatAtlas language={language} country="germany" />
        ) : route === '/research/so-where-is-it-hot/netherlands' ? (
          <HeatAtlas language={language} country="netherlands" />
        ) : route === '/research/so-where-is-it-hot/italy' ? (
          <HeatAtlas language={language} country="italy" />
        ) : route === '/research/so-where-is-it-hot/france' ? (
          <HeatAtlas language={language} country="france" />
        ) : route === '/research/so-where-is-it-hot/poland' ? (
          <HeatAtlas language={language} country="poland" />
        ) : route === '/research' ? (
          <ResearchPage language={language} />
        ) : route === '/about' ? (
          <AcademicAbout />
        ) : route === '/cv' ? (
          <CVPage />
        ) : route === '/contact' ? (
          <ContactPage />
        ) : route === '/' ? (
          <HomePage language={language} />
        ) : (
          <NotFoundPage />
        )}
      </main>

      <footer className="site-footer">
        <span>© 2026 Kenan Çolak</span>
        <a href={routeHref('/notes')}>Urban Climate Notes · Research & evidence</a>
        <a href={routeHref('/today')}>Urban Climate Today</a>
        <a href={routeHref('/contact')}>{label('Contact', 'İletişim')}</a>
      </footer>
    </div>
  );
}

function isActiveRoute(route: string, href: string) {
  return route === href || (href !== '/' && route.startsWith(`${href}/`));
}

function isNavigationActive(route: string, href: string) {
  const isAtlasProject = isActiveRoute(route, '/research/equal-people-unequal-land')
    || isActiveRoute(route, '/research/so-where-is-it-hot');
  if (isAtlasProject && href === '/atlases') return true;
  if (isAtlasProject && href === '/research') return false;
  return isActiveRoute(route, href) || (href === '/notes' && isActiveRoute(route, '/today'));
}

function Search() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];

    const noteResults = notes
      .map((note) => {
        const markdown = getArticleMarkdown(note.source);
        return {
          title: note.title,
          href: routeHref(`/notes/${note.slug}`),
          description: `${note.city} · ${note.subtitle}`,
          type: 'Field note',
          searchable: `${note.title} ${note.city} ${note.subtitle} ${note.categories.join(' ')} ${markdown}`,
        };
      })
      .filter((item) => terms.every((term) => item.searchable.toLowerCase().includes(term)));
    const pageResults = sectionSearchContent
      .filter((page) => terms.every((term) =>
        `${page.title} ${page.description} ${page.content}`.toLowerCase().includes(term),
      ))
      .map((page) => ({
        title: page.title,
        href: routeHref(page.href),
        description: page.description,
        type: 'Guide',
        searchable: `${page.title} ${page.description}`,
      }));

    return [...noteResults, ...pageResults].slice(0, 6);
  }, [query]);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!searchRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', closeOnOutsideClick);
    return () => document.removeEventListener('mousedown', closeOnOutsideClick);
  }, []);

  useEffect(() => {
    const focusSearchShortcut = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        !(event.target instanceof HTMLElement && (
          event.target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)
        ))
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', focusSearchShortcut);
    return () => document.removeEventListener('keydown', focusSearchShortcut);
  }, []);

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  function selectResult(index: number) {
    const result = results[index];
    if (result) window.location.assign(result.href);
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (event.key === 'ArrowDown' && results.length) {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === 'ArrowUp' && results.length) {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) => (index <= 0 ? results.length - 1 : index - 1));
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      selectResult(activeIndex);
    }
  }

  return (
    <div className="search-wrap" ref={searchRef}>
      <form className={`search-form${isOpen ? ' is-open' : ''}`} role="search" onSubmit={(event) => event.preventDefault()}>
        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.6" />
          <path d="m16 16 4.1 4.1" />
        </svg>
        <label className="visually-hidden" htmlFor="site-search">Search this site</label>
        <input
          ref={inputRef}
          id="site-search"
          type="search"
          role="combobox"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search the site"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={isOpen && Boolean(query.trim())}
          aria-controls={isOpen && query.trim() ? 'search-results' : undefined}
          aria-activedescendant={isOpen && activeIndex >= 0 ? `search-result-${activeIndex}` : undefined}
        />
        {query && (
          <button
            className="search-clear"
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery('');
              setIsOpen(true);
              inputRef.current?.focus();
            }}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" /></svg>
          </button>
        )}
        {!query && <kbd className="search-shortcut" aria-hidden="true">/</kbd>}
      </form>
      {isOpen && query.trim() && (
        <div className="search-results" id="search-results">
          <div className="search-results-heading">
            <span>{results.length ? 'Search results' : 'No results'}</span>
            {results.length > 0 && <span>{results.length} {results.length === 1 ? 'match' : 'matches'}</span>}
          </div>
          {results.length ? (
            <ul role="listbox" aria-label="Search results">
              {results.map((result, index) => (
                <li key={result.href} role="presentation">
                  <a
                    id={`search-result-${index}`}
                    role="option"
                    aria-selected={activeIndex === index}
                    className={activeIndex === index ? 'is-active' : ''}
                    href={result.href}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="search-result-type">{result.type}</span>
                    <strong>{result.title}</strong>
                    <span className="search-result-description">{result.description}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="search-empty">
              <span className="search-empty-icon" aria-hidden="true">⌕</span>
              <p>No pages match “{query.trim()}”.</p>
              <span>Try a topic like Tokyo, heat, or remote sensing.</span>
            </div>
          )}
          {results.length > 0 && (
            <div className="search-results-footer">
              <span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span>
              <span><kbd>Enter</kbd> to open</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function HomePage({ language }: { language: Language }) {
  const tr = language === 'tr';
  const mapDialog = useRef<HTMLDialogElement>(null);
  const mapUrl = baseUrl + 'atlas/antalya-lst-20260813.webp';
  const mapTitle = tr ? 'Antalya · Arazi yüzey sıcaklığı' : 'Antalya · Land surface temperature';
  const caption = (tr ? 'Antalya · 13 Ağustos 2026' : 'Antalya · 13 August 2026') + ' · Landsat 9 · 35–55 °C';
  return (
    <div className="editorial-home" lang={language}>
      <section className="editorial-hero">
        <div>
          <h1>Kenan Çolak</h1>
          <p className="editorial-subtitle">{tr ? 'Kentsel iklim ve planlama' : 'Urban climate and planning'}</p>
          <p className="editorial-intro">{tr
            ? 'Kentlerin nasıl değiştiğini ve bu değişimin yüzey sıcaklığına nasıl yansıdığını inceliyorum.'
            : 'I study how cities change and how those changes affect land surface temperature.'}</p>
          <a className="primary-action" href={routeHref('/research')}>{tr ? 'Araştırmalarım' : 'Explore my research'}</a>
          <a className="editorial-cv" href={routeHref('/cv')}>CV</a>
        </div>
        <figure>
          <button className="lst-open" type="button" onClick={() => mapDialog.current?.showModal()} aria-haspopup="dialog">
            <img src={mapUrl} width="1200" height="630" alt={mapTitle} />
            <span>{tr ? 'Haritayı büyüt ve yöntemi incele' : 'Enlarge map and view method'}</span>
          </button>
          <figcaption>{caption}</figcaption>
          <dialog ref={mapDialog} className="lst-dialog" aria-labelledby="lst-title">
            <button type="button" onClick={() => mapDialog.current?.close()}>{tr ? 'Kapat' : 'Close'} ×</button>
            <h2 id="lst-title">{mapTitle}</h2>
            <a href={mapUrl}><img src={mapUrl} width="1200" height="630" alt={mapTitle} /></a>
            <div className="lst-key"><span>≤35</span><span>40</span><span>45</span><span>50</span><span>≥55 °C</span></div>
            <p>{caption} · 11:34 TRT</p>
            <h3>{tr ? 'Haritayı nasıl hazırladım?' : 'How I made this map'}</h3>
            <p>{tr ? 'Antalya merkezi ve çevresini kapsayan 36 × 18,9 km’lik alanı Landsat 9 Collection 2 Level-2 görüntüsünden kestim. ST_B10 bandındaki değerleri aşağıdaki formülle Celsius derecesine çevirdim. Harita, uydu geçişi sırasındaki arazi yüzey sıcaklığını gösteriyor. Hava sıcaklığı bu ölçümden farklı olabilir.' : 'I cropped a Landsat 9 Collection 2 Level-2 scene to a 36 × 18.9 km area around central Antalya. I converted the digital numbers in the ST_B10 band to degrees Celsius using the formula below. The map shows land surface temperature at the time of overpass. Air temperature can differ.'}</p>
            <code>°C = ST_B10 × 0.00341802 + 149 − 273.15</code>
            <p>{tr ? 'QA_PIXEL bandıyla bulut, genişletilmiş bulut, sirüs, bulut gölgesi, kar ve eksik verileri maskeledim. Su yüzeylerini açık maviyle gösterdim. 35 °C ve altı ile 55 °C ve üzeri ölçeğin uç renklerini paylaşır.' : 'I used QA_PIXEL to mask clouds, dilated clouds, cirrus, cloud shadows, snow and missing data. Water appears in light blue. Values at or below 35 °C and at or above 55 °C use the respective end colours.'}</p>
            <small>LC09_L2SP_178034_20260813_20260815_02_T1 · <a href="https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-temperature">USGS Landsat Surface Temperature</a></small>
          </dialog>
        </figure>
      </section>
      <section className="editorial-updates" aria-label={tr ? 'Yazılar' : 'Writing'}>
        <article>
          <p>{tr ? 'Son haber' : 'Latest news'}</p>
          <h2><a href={routeHref('/today/austin-reflective-pavements')}>{tr ? 'Sokakları mı, insanları mı serinletiyoruz?' : 'Are We Cooling Streets or People?'}</a></h2>
        </article>
        <article>
          <p>{tr ? 'Okuma notları' : 'Reading notes'}</p>
          <h2><a href={routeHref('/notes')}>{tr ? 'Kentsel İklim Notları' : 'Urban Climate Notes'}</a></h2>
        </article>
      </section>
    </div>
  );
}

function NotesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Writing"
        title="Published Notes"
        description="Cities, data and scientific literature as ways to understand how climate change is experienced in the places where we live."
      />
      <p><a className="text-link" href={routeHref('/today')}>Urban Climate Today archive</a></p>
      <div className="notes-grid notes-grid-list">
        {notes.map((note) => <NoteCard key={note.slug} note={note} />)}
      </div>
      <section className="coming-next">
        <p className="eyebrow">Explore the latest note</p>
        <h2>Can You Zone the Wind?</h2>
        <p>Stuttgart, cold-air corridors, and the limits of planning.</p>
        <a className="text-link" href={routeHref('/notes/can-you-zone-the-wind')}>Read Note 05 <span aria-hidden="true">→</span></a>
      </section>
    </>
  );
}

function NoteCard({ note }: { note: Note }) {
  return (
    <article className="note-card">
      <a className="note-image" href={routeHref(`/notes/${note.slug}`)} tabIndex={-1} aria-hidden="true">
        <img src={note.cover} alt="" loading="lazy" />
      </a>
      <div className="note-card-body">
        <p className="note-number">Urban Climate Notes #{note.number} <span>·</span> {note.city}</p>
        <h3><a href={routeHref(`/notes/${note.slug}`)}>{note.title}</a></h3>
        <p>{note.subtitle}.</p>
        <a className="text-link" href={routeHref(`/notes/${note.slug}`)}>Read note <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}

function ArticlePage({ note }: { note: Note }) {
  const markdown = useMemo(() => getArticleMarkdown(note.source), [note.source]);
  const headings = useMemo(() => getHeadings(markdown), [markdown]);
  const nextNote = notes.find((item) => Number(item.number) === Number(note.number) + 1);
  const [activeHeading, setActiveHeading] = useState(headings[0]?.id ?? '');

  useEffect(() => {
    let frame = 0;
    const updateActiveHeading = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const atPageBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
        const visibleHeading = [...headings].reverse().find((heading) => {
          const element = document.getElementById(heading.id);
          return element !== null && element.getBoundingClientRect().top <= 160;
        });
        const nextActive = atPageBottom
          ? headings[headings.length - 1]?.id
          : visibleHeading?.id ?? headings[0]?.id;

        if (nextActive) setActiveHeading(nextActive);
      });
    };

    updateActiveHeading();
    window.addEventListener('scroll', updateActiveHeading, { passive: true });
    window.addEventListener('resize', updateActiveHeading);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActiveHeading);
      window.removeEventListener('resize', updateActiveHeading);
    };
  }, [headings]);

  return (
    <article className="article-page">
      <a className="back-link" href={routeHref('/notes')}>← All notes</a>
      <header className="article-header">
        <p className="eyebrow">Urban Climate Notes #{note.number} · {note.city}</p>
        <h1>{note.title}</h1>
        <p className="article-subtitle">{note.subtitle}</p>
        <div className="article-meta">
          <span>By Kenan Çolak</span>
          <time dateTime={publicationDate(note)}>Published: {note.date}</time>
          {note.modified && <time dateTime={note.modified}>Updated: {new Date(`${note.modified}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time>}
        </div>
        <div className="category-list" aria-label="Topics">
          {note.categories.map((category) => <span key={category}>{category}</span>)}
        </div>
      </header>
      <img
        className="article-cover"
        src={note.cover}
        alt={`${note.title} cover`}
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="article-layout">
        <aside className="table-of-contents">
          <p>In this note</p>
          <nav aria-label="On this page">
            {headings.map((heading) => (
              <a
                key={heading.id}
                href={`#${heading.id}`}
                className={activeHeading === heading.id ? 'active' : ''}
                aria-current={activeHeading === heading.id ? 'location' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  setActiveHeading(heading.id);
                  document.getElementById(heading.id)?.scrollIntoView({
                    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                    block: 'start',
                  });
                }}
              >
                {heading.title}
              </a>
            ))}
          </nav>
        </aside>
        <div className="article-body">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ children }) => <h2 id={slugify(String(children))}>{children}</h2>,
              img: ({ src, alt }) => {
                const assetKey = src?.replace(/^(\.\.\/)?images\//, '');
                const asset = assetKey ? note.imageFiles[assetKey] : undefined;
                return <img src={asset ?? src} alt={alt ?? ''} loading="lazy" />;
              },
              a: ({ href, children }) => (
                <a
                  href={href}
                  target={href?.startsWith('http') ? '_blank' : undefined}
                  rel={href?.startsWith('http') ? 'noreferrer' : undefined}
                >
                  {children}
                </a>
              ),
            }}
          >
            {markdown}
          </ReactMarkdown>
        </div>
      </div>
      <nav className="article-pagination" aria-label="Note navigation">
        {notes.filter((item) => item.number !== note.number).map((other) => (
          <a key={other.slug} href={routeHref(`/notes/${other.slug}`)}>
            <span>{Number(other.number) < Number(note.number) ? 'Previous note' : 'Next note'}</span>
            <strong>{other.title}</strong>
          </a>
        ))}
        {!nextNote && (
          <div className="upcoming-note">
            <span>Coming next</span>
            <strong>More urban climate stories are on the way.</strong>
          </div>
        )}
      </nav>
    </article>
  );
}

function MethodsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Measurement & evidence"
        title="How do we measure urban climate?"
        description="Urban climate can be observed at several spatial and temporal scales. This section explains the methods behind the evidence presented in the articles."
      />
      <div className="prose-page">
        <h2>Stability and Comparability</h2>
        <p>Long-term comparisons of urban thermal change are only meaningful when the areas being compared remain sufficiently stable. Changes in land cover or urban form can otherwise be mistaken for climatic change. My research addresses this by selecting comparison areas whose physical characteristics remain largely unchanged over the study period, and by testing how sensitive the results are to the way those areas are defined. Data sources include Landsat, Sentinel-2 and ERA5-Land, processed with Google Earth Engine.</p>
        <h2>Land Surface Temperature</h2>
        <p>Satellite-derived Land Surface Temperature (LST) measures the thermal state of the Earth’s surface. It is not the same as air temperature.</p>
        <h2>Air Temperature</h2>
        <p>Meteorological observations measure atmospheric conditions close to the surface and are essential for understanding human thermal exposure.</p>
        <h2>Urban Heat Island</h2>
        <p>The Urban Heat Island describes the temperature difference between urban environments and their less urbanized surroundings. Different definitions and measurement approaches can produce different estimates.</p>
        <h2>Remote Sensing</h2>
        <p>Key sources include Landsat, Sentinel-2, MODIS and ECOSTRESS.</p>
        <h2>Google Earth Engine</h2>
        <p>Google Earth Engine allows large satellite archives to be processed consistently across long time periods and large geographic areas.</p>
        <h2>Urban Morphology</h2>
        <p>Urban form can influence solar exposure, shading, ventilation, heat storage, surface properties and vegetation availability.</p>

      </div>
    </>
  );
}

function AtlasesPage({ language }: { language: Language }) {
  const tr = language === 'tr';
  return (
    <div lang={language}>
      <PageIntro
        eyebrow={tr ? 'Araştırma projeleri' : 'Research projects'}
        title={tr ? 'Atlaslar' : 'Atlases'}
        description={tr ? 'Nüfus coğrafyası ve aşırı sıcaklar üzerine ülke haritaları.' : 'Explore country maps of population geography and extreme heat.'}
      />
      <EqualLandCard />
      <HeatAtlasCard language={language} />
    </div>
  );
}

function ResearchPage({ language }: { language: Language }) {
  return <><PageIntro eyebrow="Research projects" title="Research" description="Urban climate, urban form and population geography." /><EqualLandCard /><HeatAtlasCard language={language} /><ProjectCards /><section className="prose-page" aria-labelledby="research-areas"><h2 id="research-areas">Research areas</h2><ul>{['Urban Climate', 'Urban Morphology', 'Remote Sensing', 'GIS and Spatial Analysis', 'Climate-Responsive Planning'].map(area => <li key={area}>{area}</li>)}</ul></section></>;
}

function NotFoundPage() {
  return (
    <PageIntro
      eyebrow="Page not found"
      title="This page has moved."
      description="Try the notes archive or use the search field to find what you are looking for."
    />
  );
}

function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <header className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}


export default App;
