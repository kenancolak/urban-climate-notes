import {AboutTR,ContactTR,ProjectsTR,MethodsTR} from './PagesTR';
import {WritingTR, turkish, localLink, normalize} from './WritingTR';
import {Locations, Thesis, WorkNav} from './AcademicWork';
import Resources, { Cite, Collaboration } from './Resources';
import Explorer from './Explorer';
import { profileLinks, contactEmail } from './profile';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as MapPointer } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { AcademicAbout, CVPage, ContactPage, ProjectCards, ThemeToggle } from './AcademicProfile';
import { UrbanClimateTodayAustin, UrbanClimateTodayCopenhagen, UrbanClimateTodayArticle, UrbanClimateTodayFinanceUpdate, UrbanClimateTodayArchive } from './UrbanClimateToday';
import { getArticleMarkdown, getHeadings, getSeoForRoute, notes, publicationDate, sectionSearchContent, slugify } from './content';
import type { Note } from './content';
import EqualLand, { EqualLandCard, PopulationTR } from './EqualLand';
import HeatAtlas, { HeatAtlasCard } from './HeatAtlas';

const baseUrl = import.meta.env.BASE_URL;

const navigation = [
  { en: 'Research', tr: 'Araştırma', route: '/research' },
  { en:'Publications', tr:'Yayınlar', route:'/research/#publications' },
  { en: 'Writing', tr: 'Yazılar', route: '/notes' },
  { en:'Resources',tr:'Kaynaklar',route:'/resources' },
  { en: 'Atlases', tr: 'Atlaslar', route: '/atlases' },
  { en: 'About', tr: 'Hakkımda', route: '/about' },
  {en:'CV',tr:'CV',route:'/cv'}, {en:'Contact',tr:'İletişim',route:'/contact'},
];

type Language = 'en' | 'tr';

function getBrowserRoute() {
  const hashRoute = window.location.hash.startsWith('#/')
    ? window.location.hash.slice(1)
    : undefined;
  if (hashRoute) return hashRoute;

  const pathname = window.location.pathname.replace(/^\/tr(?=\/|$)/,'');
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
  initialRoute?: string; initialLanguage?:Language;
};

function App({ initialRoute, initialLanguage }: AppProps) {
  const route = useRoute(initialRoute);
  const language = initialLanguage ?? (typeof window !== 'undefined' && /^\/tr(\/|$)/.test(window.location.pathname)?'tr':'en');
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
    if(!tr && window.location.pathname==='/'){
      try {
        if(localStorage.getItem('site-language')==='tr'){
          window.location.replace('/tr/'+window.location.search+window.location.hash);
          return;
        }
      } catch { /* URL navigation also works without storage. */ }
    }
    const seo = getSeoForRoute(route);
    const [title,description] = (tr && turkish[route]) || [seo.title,seo.description];
    document.documentElement.lang=language;
    function localize(){
      document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]:not([href^="/tr/"]):not([data-original])').forEach(a=>{
        const href=a.getAttribute('href')!;
        if(localLink(href)!==href)a.setAttribute('href',localLink(href));
      });
    }
    const observer=new MutationObserver(localize);
    if(tr){localize(); observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});}
    const image = seo.image || baseUrl + 'urban-climate-notes-share-v2.png';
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
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `https://www.kenancolak.com${tr?"/tr":""}${route === '/' ? '/' : `${route}/`}`);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://www.kenancolak.com${tr?"/tr":""}${route === '/' ? '/' : `${route}/`}`);
    return ()=>observer.disconnect();
  }, [article, route,tr,language]);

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
          <a className="brand" href={routeHref('/')} aria-label={tr?"Kenan Çolak ana sayfa":"Kenan Çolak home"}>
            <span className="brand-name">Kenan Çolak, PhD</span>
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
                href={item.route.includes('#') ? routeHref('/research')+'#publications' : routeHref(item.route)}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item[language]}
              </a>
            ))}
          </nav>
          <Search tr={tr}/>
          <ThemeToggle tr={tr}/>
          <button className="theme-toggle" type="button" lang={tr ? 'en' : 'tr'} onClick={() => {
            try{ localStorage.setItem('site-language',tr?'en':'tr') } catch { /* URL carries the language. */ }
            window.location.assign((tr?'':'/tr')+routeHref(route)+window.location.search+window.location.hash);
          }}>{tr ? 'EN' : 'TR'}</button>
        </div>
      </header>

      <main id="main-content" className="page-container">
        {tr && (article || route==='/notes' || (route.startsWith('/today') && turkish[route])) ? <WritingTR route={route}/> : article ? (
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
          tr?<MethodsTR/>:<MethodsPage />
        ) : route === '/atlases' ? (
          <AtlasesPage language={language} />
        ) : route === '/research/equal-people-unequal-land' ? (
          tr?<PopulationTR/>:<EqualLand />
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
        ) : route === '/research/thesis' ? (
          <Thesis tr={tr}/>
        ) : route === '/research/locations' ? (
          <Locations tr={tr}/>
        ) : route === '/research' ? (
          <ResearchPage language={language} />
        ) : route === '/collaboration' ? (
          <Collaboration tr={tr}/>
        ) : route === '/resources' ? (
          <Resources tr={tr}/>
        ) : route === '/about' ? (
          tr?<AboutTR/>:<AcademicAbout tr={tr} />
        ) : route === '/cv' ? (
          <CVPage tr={tr} />
        ) : route === '/contact' ? (
          tr?<ContactTR/>:<ContactPage />
        ) : route === '/' ? (
          <HomePage language={language} />
        ) : (
          tr?<PageIntro eyebrow="404" title="Sayfa bulunamadı" description="Üst menüden bir bölüm seçebilir veya sitede arama yapabilirsiniz."/>:<NotFoundPage />
        )}
      </main>

      <footer className="site-footer">
        <span>© 2026</span>
        <a href={routeHref('/notes')}>{tr?"Kentsel İklim Notları · Araştırma ve bulgular":"Urban Climate Notes · Research & evidence"}</a>
        <a href={routeHref('/today')}>{tr?"Kentsel İklim Gündemi":"Urban Climate Today"}</a>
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

function Search({tr}:{tr:boolean}) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];

    if(tr)return Object.entries(turkish).map(([route,[title,description,content]])=>({
      title,description,href:localLink(routeHref(route)),type:route.startsWith('/notes/')?'Not':route.startsWith('/today/')?'Yazı':'Sayfa',
      searchable:normalize([title,description,content,route,sectionSearchContent.find(s=>s.href===route)?.content].join(' '))
    })).filter(item=>terms.every(t=>item.searchable.includes(normalize(t)))).slice(0,6);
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
  }, [query,tr]);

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
  }, [query,tr]);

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
      <form className={`search-form${isOpen ? ' is-open' : ''}`} role="search" onClick={e=>{if(e.target===e.currentTarget) inputRef.current?.focus()}} onSubmit={(event) => event.preventDefault()}>
        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.6" />
          <path d="m16 16 4.1 4.1" />
        </svg>
        <label className="visually-hidden" htmlFor="site-search">{tr?"Sitede ara":"Search this site"}</label>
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
          placeholder={tr?"Sitede ara":"Search the site"}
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
            aria-label={tr?"Aramayı temizle":"Clear search"}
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
            <span>{tr?(results.length?'Arama sonuçları':'Sonuç bulunamadı'):results.length ? 'Search results' : 'No results'}</span>
            {results.length > 0 && <span>{results.length} {tr?'sonuç':results.length === 1 ? 'match' : 'matches'}</span>}
          </div>
          {results.length ? (
            <ul role="listbox" aria-label={tr?"Arama sonuçları":"Search results"}>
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
              <p>{tr?'“'+query.trim()+'” için sonuç bulunamadı.':'No pages match “'+query.trim()+'”.'}</p>
              <span>{tr?"Tokyo, sıcaklık veya uzaktan algılama gibi konuları deneyin.":"Try a topic like Tokyo, heat, or remote sensing."}</span>
            </div>
          )}
          {results.length > 0 && (
            <div className="search-results-footer">
              <span><kbd>↑</kbd><kbd>↓</kbd>{tr?" gezin":" to navigate"}</span>
              <span><kbd>Enter</kbd>{tr?" aç":" to open"}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Publication({tr}:{tr:boolean}) {
  return <section className="pub">
    <div><strong className="ey">{tr?'Seçili yayın':'Selected publication'}</strong><br/><em>Urban Climate · 2026</em></div>
    <h2><a href={paper}>Urban–forest land surface temperature change under stability and purity constraints: Antalya, 2017–2025</a></h2>
    <a href={paper}>{tr?'Makaleyi oku':'Read article'}</a>
  </section>;
}
const paper='https://doi.org/10.1016/j.uclim.2026.103249';
function Current({tr}:{tr:boolean}) {
  return <section className="ongoing" id="current"><h2 className="ey">{tr?'Devam eden araştırmalar':'Current research'}</h2><div>
  {[
    tr?['Hollanda','Tarım ve sanayi alanlarının konuta dönüşümü yüzey sıcaklığını nasıl değiştiriyor?']:['Netherlands','How does converting farmland and industrial sites to housing change surface temperatures?'],
    tr?['İsviçre','Basel’de kısa süreli yaya sayımları yağışlı günlerdeki değişimi yakalıyor mu?']:['Switzerland','Do short pedestrian counts capture changes in foot traffic on rainy days in Basel?'],
    tr?['Akdeniz','Antik kentlerde ısıl maruziyet ölçümleri referans alanına ne kadar duyarlı?']:['Mediterranean','How sensitive are estimates of heat exposure at archaeological sites to the choice of reference area?']
  ].map(([name,q])=><article key={name}><h3>{name}</h3>{q}</article>)}
  </div></section>;
}
// Row-major GeoTIFF cells. Zero marks water in this cloud-free crop.
function TemperatureMap({ tr, large, url, title, expand }: { expand?: () => void; tr: boolean; large?: boolean; url: string; title: string }) {
  const [grid, setGrid] = useState<DataView | null>(null);
  const [failed, setFailed] = useState(false);
  const [point, setPoint] = useState<number[] | null>(null);
  useEffect(() => {
    if (!point || grid || failed) return;
    let active = true;
    temperatureGrid ??= fetch(baseUrl + 'atlas/antalya-20260813-c10.bin').then(async r => {
      if (!r.ok || !r.body) throw Error();
      const data = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      if (data.byteLength !== 1200 * 630 * 2) throw Error();
      return new DataView(data);
    });
    temperatureGrid.then(data => { if(active) setGrid(data); }, () => { if(active) setFailed(true); });
    return () => { active = false; };
  }, [!!point, grid, failed]);
  const [x,y] = point ?? [0,0];
  const v = grid?.getUint16(2 * (1200*y+x), true);
  const value = failed ? (tr ? 'Veri yüklenemedi' : 'Data unavailable') : v === undefined ? '…' : v === 0 ? (tr ? 'Su yüzeyi' : 'Water surface') : ((v+300)/10).toFixed(1).replace('.',tr?',':'.') + ' °C';
  function locate(e: MapPointer<HTMLImageElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setPoint([Math.max(0, Math.min(1199,Math.floor((e.clientX-r.left)*1200/r.width))),Math.max(0,Math.min(629,Math.floor((e.clientY-r.top)*630/r.height)))]);
  }
  return <span className="thermal" onPointerLeave={e=>{if(e.pointerType==='mouse') setPoint(null)}}>
    <img src={url} width="1200" height="630" alt={title} onClick={e=>{if((e.nativeEvent as PointerEvent).pointerType==='mouse') expand?.()}} onPointerDown={locate} onPointerMove={e=>{if(e.pointerType!=='touch') locate(e)}}
      tabIndex={large?0:undefined} onKeyDown={e=>{
        const delta: Record<string,number[]> = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
        const d=delta[e.key]; if(!d) return;
        e.preventDefault(); setPoint([Math.min(1199,Math.max(0,(point?x:600)+d[0])),Math.min(629,Math.max(0,(point?y:315)+d[1]))]);
      }} />
    {point && <><i style={{left:(x+.5)/12+'%',top:(y+.5)/6.3+'%'}}/><b aria-live="polite" style={{left:Math.min(80,Math.max(20,x/12))+'%',top:y/6.3+'%',transform:y<130?'translate(-50%,14px)':'translate(-50%,calc(-100% - 14px))'}}>{value}</b></>}
  </span>;
}
let temperatureGrid: Promise<DataView> | undefined;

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
          <p className="ey">{tr?'Şehir plancısı ve araştırmacı':'Urban planner & researcher'}</p>
          <h1>{tr?'Kentsel İklim ve Mekânsal Planlama':'Urban Climate and Spatial Planning'}</h1>
          <p>{tr?'Kentlerin fiziksel yapısı ve arazi kullanımı değiştiğinde yüzey sıcaklıkları nasıl değişiyor? Bu sorunun planlama kararları açısından ne anlama geldiğini araştırıyorum.':'I study how changes in urban form and land use shape surface temperatures and what that means for planning decisions.'}</p>
          <p>{tr?'Uydu gözlemleri, mekânsal analiz ve makine öğrenmesiyle farklı kentlerdeki değişimi zaman içinde izliyorum.':'I use satellite observations, spatial analysis and machine learning to track these changes across cities and over time.'}</p>
          <div className="actions"><a className="primary-action" href={routeHref('/research')}>{tr?'Araştırmalarım':'View research'}</a><a href={routeHref('/research')+'#publications'}>{tr?'Yayınlar':'Publications'}</a><a href={routeHref('/cv')}>CV</a></div>
          <div className="actions links">{profileLinks.map(l=>l.url && <a key={l.label} href={l.url}>{l.label}</a>)}<a href={'mailto:'+contactEmail}>{tr?'E-posta':'Email'}</a></div>
        </div>
        <figure>
          <TemperatureMap expand={()=>mapDialog.current?.showModal()} tr={tr} url={mapUrl} title={mapTitle}/>
          <button className="lst-open" type="button" onClick={() => mapDialog.current?.showModal()} aria-haspopup="dialog">
            <span>{tr ? 'Haritayı büyüt ve yöntemi incele' : 'Enlarge map and view method'}</span>
          </button>
          <figcaption>{caption}<br/>{tr?'Piksel sıcaklığı için üzerine gelin veya dokunun.':'Hover or tap for surface temperature.'}</figcaption>
          <dialog ref={mapDialog} className="lst-dialog" aria-labelledby="lst-title">
            <button type="button" onClick={() => mapDialog.current?.close()}>{tr ? 'Kapat' : 'Close'} ×</button>
            <h2 id="lst-title">{mapTitle}</h2>
            <TemperatureMap tr={tr} large url={mapUrl} title={mapTitle}/>
            <small>{tr?'Sıcaklığı görmek için harita üzerinde gezinin, dokunun veya ok tuşlarını kullanın.':'Hover, tap or use the arrow keys to inspect surface temperatures.'} <a href={mapUrl}>{tr?'Tam boyut':'Full size'}</a></small>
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
      <Publication tr={tr}/><div className="work-links"><a href="/research/thesis/">{tr?"Doktora tezi":"PhD thesis"}</a><a href="/research/locations/">{tr?"Araştırma haritası":"Research map"}</a><a href={tr?"/files/Kenan_Colak_Academic_Profile_TR.pdf":"/files/Kenan_Colak_Academic_Profile.pdf"}>{tr?"Tek sayfalık profil":"One-page profile"} · PDF</a></div><Current tr={tr}/>
      <div className="home-grid">
        <section><h2>{tr?'Akademik gelişmeler':'Academic updates'}</h2>
        <p>{tr?'Kasım 2026 · Antalya çalışmamız ':'November 2026 · Our Antalya study appeared in '}<a href={paper}>Urban Climate</a>{tr?' dergisinde yayımlandı.':'.'}</p>
        <p>{tr?'Temmuz 2026 · Akdeniz Üniversitesinde Şehir ve Bölge Planlama doktoramı tamamladım.':'July 2026 · I completed my PhD in Urban and Regional Planning at Akdeniz University.'}</p></section>
        <section><h2>{tr?'Yazılar ve yorumlar':'Writing & commentary'}</h2>
        <p><a href={routeHref('/today/austin-reflective-pavements')}>{tr?'Sokakları mı, insanları mı serinletiyoruz?':'Are We Cooling Streets or People?'}</a></p>
        <a href={routeHref('/notes')}>{tr?"Kentsel İklim Notları":"Urban Climate Notes"}</a> · <a href={routeHref('/today')}>{tr?"Kentsel İklim Gündemi":"Urban Climate Today"}</a></section>
        <section><h2>{tr?'Atlaslar ve açık araştırma':'Atlases & open research'}</h2>
        <p><a href={routeHref('/research/so-where-is-it-hot')}>{tr?"Tamam da neresi sıcak?":"So, Where Is It Hot?"}</a></p>
        <a href={routeHref('/research/equal-people-unequal-land')}>{tr?"Eşit Nüfus, Eşitsiz Alan":"Equal People, Unequal Land"}</a> · <a href="https://github.com/kenancolak">GitHub</a></section>
        <section><h2>{tr?'Araştırma işbirlikleri':'Research collaboration'}</h2>
        <p>{tr?'Avrupa ve Akdeniz kentlerinde arazi kullanımı, kent morfolojisi ve sıcağa maruz kalma üzerine karşılaştırmalı çalışmalar için işbirliğine açığım.':'I welcome collaborations comparing land use, urban form and heat exposure across European and Mediterranean cities.'}</p>
        <a href={routeHref('/collaboration')}>{tr?'İşbirliği alanları':'Collaboration interests'}</a> · <a href={'mailto:'+contactEmail}>{contactEmail}</a></section>
      </div>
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
      <Explorer tr={tr}/>
      <EqualLandCard tr={tr}/>
      <HeatAtlasCard language={language} />
    </div>
  );
}

function ResearchPage({ language }: { language: Language }) {
  const tr=language==='tr';
  return <><PageIntro eyebrow={tr?'Araştırma alanları':'Research areas'} title={tr?'Araştırmalar':'Research'} description={tr?'Kentsel iklim, kent morfolojisi ve arazi kullanımı, mekânsal planlama ve erişilebilirlik.':'Urban climate, urban morphology and land use, spatial planning and accessibility.'}/>
  <WorkNav tr={tr}/>
  <section id="publications" style={{scrollMarginTop:140}}><h2>{tr?'Hakemli yayınlar':'Peer-reviewed publications'}</h2><Publication tr={tr}/><Cite tr={tr}/><p><a href="https://doi.org/10.31407/ijees12.428">The use of Geographic Information Systems in preventing illegal excavations for the destruction of cultural heritage</a> · IJEES, 2022</p><Cite tr={tr} index={1}/><a href={routeHref('/cv')}>{tr?'Akademik özgeçmiş':'Academic CV'}</a></section>
  <Current tr={tr}/><section><h2>{tr?'Yöntemler ve veriler':'Methods & data'}</h2><p>{tr?'Antalya’da Landsat yüzey sıcaklıklarını Sentinel-2 arazi örtüsü verileriyle birlikte inceliyorum. Zaman içindeki değişimi karşılaştırmak için rastgele orman sınıflandırmasıyla belirlediğim alanlardan özelliklerini koruyanları seçiyorum. Basel’de ise saatlik yaya sayımlarını hava koşullarıyla eşleştiriyorum.':'In Antalya, I combine Landsat surface temperatures with Sentinel-2 land cover data. I use random forest classification to identify areas that retain their land cover over time. In Basel, I match hourly pedestrian counts with weather observations.'}</p></section><h2>{tr?'Araştırma projeleri':'Research projects'}</h2>{tr?<ProjectsTR/>:<ProjectCards/>}
  <h2>{tr?'Açık araştırma ve atlaslar':'Open research & atlases'}</h2><a href="https://github.com/kenancolak">GitHub</a><HeatAtlasCard language={language}/><EqualLandCard tr={tr}/></>;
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
