const editions = [['turkiye','Türkiye','Turkiye'],['austria','Austria','Austria'],['belgium','Belgium','Belgium'],['portugal','Portugal','Portugal'],['switzerland','Switzerland','Switzerland'],['usa','United States','USA'],['canada','Canada','Canada'],['mexico','Mexico','Mexico']];
const atlasPath = import.meta.env.BASE_URL + 'atlas/';
const sourceUrl = 'https://github.com/kenancolak/urban-climate-notes/tree/main/projects/equal-people-unequal-land';

const countries = [
  {
    id: 'france',
    name: 'France',
    asset: 'France',
    shares: '12.5%, 19.7%, 40.8% and 27.0%',
    interpretation: 'The population map covers metropolitan France, including Corsica. The sector containing Paris occupies 12.5% of the mapped area, while the sector covering much of the southwest occupies 40.8%. Each contains about 16.35 million modelled residents. Q is 162.3 km from the area centre. UN Comtrade’s reporting area for France includes Monaco.',
  },
  {
    id: 'germany',
    name: 'Germany',
    asset: 'Germany',
    shares: '19.3%, 16.7%, 29.0% and 35.1%',
    interpretation: 'Each sector contains about 21.09 million modelled residents. The sector containing Berlin and Leipzig covers 2.10 times as much area as the smallest sector, which contains Cologne, Frankfurt and Stuttgart. Q lies 68.8 km west of the area centre.',
  },
  {
    id: 'netherlands',
    name: 'Netherlands',
    asset: 'Netherlands',
    shares: '47.8%, 10.1%, 21.0% and 21.1%',
    interpretation: 'The analysis covers the European Netherlands, with about 4.57 million modelled residents in each sector. The largest sector covers 4.72 times as much area as the smallest. Q lies near Utrecht, 34.3 km southwest of the area centre. The mapped area includes water within the national boundary.',
  },
  {
    id: 'united-kingdom',
    name: 'United Kingdom',
    asset: 'United_Kingdom',
    shares: '41.1%, 29.2%, 18.3% and 11.4%',
    interpretation: 'The analysis includes Northern Ireland. The sector containing London occupies 11.4% of the mapped area and the largest sector occupies 41.1%. Each contains about 17.23 million modelled residents. Q lies 202.6 km southeast of the area centre and 37.2 km from the population centre.',
  },
  {
    id: 'italy',
    name: 'Italy',
    asset: 'Italy',
    shares: '23.5%, 18.2%, 27.3% and 30.9%',
    interpretation: 'The analysis includes Sicily and Sardinia. Each sector contains about 14.70 million modelled residents. Q lies near Florence, 137.7 km from the area centre, and the cutting lines turn 37.12°. Italy’s largest sector is 1.70 times the smallest by area. Its sector areas are more even than Poland’s even though Q lies farther from both centres.',
  },
  {
    id: 'spain',
    name: 'Spain',
    asset: 'Spain',
    shares: '29.4%, 26.2%, 27.2% and 17.2%',
    interpretation: 'The main analysis includes the Canary and Balearic Islands, Ceuta and Melilla, with about 11.84 million modelled residents per sector. Restricting the analysis to mainland Spain shifts Q by 41.9 km. The ratio of the largest area to the smallest falls from 1.71 to 1.47.',
  },
  {
    id: 'poland',
    name: 'Poland',
    asset: 'Poland',
    shares: '27.0%, 32.1%, 15.4% and 25.5%',
    interpretation: 'Each sector contains about 9.56 million modelled residents. The largest sector covers 2.09 times the area of the smallest. The cutting lines turn 10.76° from the map grid. Q lies 42.5 km from the area centre and just 1.55 km from the population centre.',
  },
];

export function EqualLandCard({ featured = false,tr=false }: { tr?:boolean; featured?: boolean }) {
  const href = import.meta.env.BASE_URL + 'research/equal-people-unequal-land/';
  return (
    <article className={featured ? 'atlas-card atlas-card-featured' : 'atlas-card atlas-card-research'}>
      <div className="atlas-card-copy">
        <h2><a href={href}>{tr?"Eşit Nüfus, Eşitsiz Alan":"Equal People, Unequal Land"}</a></h2>
        <p>{tr?"Nüfusu dört eşit parçaya ayırırsak her birine ne kadar alan düşer? 15 ülkenin haritasını karşılaştırın.":"How much land does each quarter of a country’s population occupy? Explore 15 country maps."}</p>
        <a className="text-link" href={href}>{tr?"Nüfus atlasını inceleyin":"Explore the atlas"} <span aria-hidden="true">→</span></a>
      </div>
      <img src="/atlas/population-cover.jpg" width={1200} height={628} alt="" className="atlas-card-map" loading="lazy" />
    </article>
  );
}

export default function EqualLand() {
  return (
    <article className="prose-page equal-land">
      <header className="page-intro">
        <p className="eyebrow">Research project · Population geography</p>
        <h1>Equal People, Unequal Land</h1>
        <img src="/atlas/population-cover.jpg" width={1200} height={628} alt="" className="atlas-title-art" />
        <p>If four sectors hold the same share of a country’s population, how different are their areas?</p>
      </header>
      <p><a href="#method">Method</a> · <a href={sourceUrl}>Python code on GitHub</a></p>
      <nav aria-label="Country maps" className="equal-land-country-links">
        {countries.map(({ id, name }) => <a key={id} href={`#${id}`}>{name}</a>)}
        {editions.map(([id,n])=><a key={id} href={'#'+id}>{n}</a>)}
      </nav>
      <section aria-labelledby="method">
        <h2 id="method">How the atlas is made</h2>
        <p>The method applies a problem from discrete geometry called <a href="https://www.maths.ed.ac.uk/~v1ranick/papers/matousek1x.pdf">mass equipartition</a>. Here the mass is modelled population. Two perpendicular lines divide that population into four equal shares. We then measure how much of the country lies in each sector. Administrative regions play no role in drawing the lines.</p>
        <ol>
          <li><strong>Prepare the population and boundary.</strong> The original seven European maps use <a href="https://hub.worldpop.org/geodata/listing?id=136">WorldPop Global2 R2025A v1</a>, the constrained, UN-adjusted population counts for 2025 at approximately 1 km resolution, and the <a href="https://www.geoboundaries.org/api">geoBoundaries gbOpen ADM0</a> country boundary. We keep source cells whose centres fall inside the boundary and aggregate their population into 1 km squares on a country-centred Lambert azimuthal equal-area grid. The map reports the share of source raster population retained.</li>
          <li><strong>Find the intersection and angle.</strong> For each trial angle, we place each line at the population-weighted median in its perpendicular direction. Each line then divides the population in half. We rotate the pair until each of the four sectors approaches 25%. The code scans a coarser grid, then refines candidate angles on the 1 km grid. When a line crosses a square, we allocate its population in proportion to the area on each side. We accept a maximum deviation of 0.10 percentage points and prefer the solution closest to the projection axes among those found.</li>
          <li><strong>Measure areas and distances.</strong> We clip each sector to the country outline. Area shares use that polygon as the denominator and may include inland water. The largest share divided by the smallest gives the area ratio. G is the area centroid, P is the population-weighted centroid, and Q is the lines’ intersection. We report distances on the WGS84 ellipsoid. The grid angle describes the lines’ rotation. The compass bearing describes the direction from G to Q, measured clockwise from north.</li>
          <li><strong>Read the trade compass.</strong> The companion graphic ranks partners by recorded bilateral goods imports plus exports in 2025, using <a href="https://comtrade.un.org/en/api-docs">UN Comtrade</a>. A spoke points from G toward the centre of the partner’s largest mapped landmass in <a href="https://www.naturalearthdata.com/">Natural Earth</a>. Its length represents trade value. A similar direction by itself provides no evidence that trade shaped the population pattern.</li>
        </ol>
        <h3>What to check before comparing countries</h3>
        <p>Several angles may satisfy the population target. A country’s outline, the territories included and the resolution of the population data can change the result. Small states and widely dispersed archipelagos need separate checks. An equal-population sector can contain disconnected pieces of land. The published figures are pilot results for the territorial scopes shown.</p>
        <p><a href={sourceUrl}>Download the Python code and see how to reproduce the calculations on GitHub →</a></p>
      </section>
      <section aria-labelledby="countries">
        <h2 id="countries">Country maps</h2>
        {countries.map(({ id, name, asset, shares, interpretation }) => (
          <section key={name} aria-labelledby={id}>
            <h3 id={id}>{name} · 2025</h3>
            <p>From Q1 to Q4, the sectors cover {shares} of the country’s mapped area. {interpretation}</p>
            <div className="equal-land-maps">
              {(['Population', 'Trade'] as const).map((kind) => {
                const url = `${atlasPath}${asset}_2025_${kind}.webp`;
                const caption = kind === 'Population' ? 'Population density and sector areas' : 'Trade compass and partner totals';
                return <figure key={kind}><a href={url}><img src={url} width={1080} height={1350} loading="lazy" alt={`${name}, 2025. ${caption}.`} /></a><figcaption>{caption}</figcaption></figure>;
              })}
            </div>
          </section>
        ))}
        {editions.map(([id,n,file])=><section key={id}><h3 id={id}>{n} · 2025</h3>
          <a href={atlasPath+file+'-quarters.webp'}><img loading="lazy" src={atlasPath+file+'-quarters.webp'} alt={n+' population quarters, mapped area shares and trade partners'}/></a>
          {['USA','Canada'].includes(file)&&<a href={atlasPath+file+'-regions.webp'}>{file==='USA'?'Texas & California':'British Columbia & Ontario'} · Regional maps</a>}
        </section>)}
      </section>
    </article>
  );
}

const names:Record<string,string>={france:'Fransa',germany:'Almanya',netherlands:'Hollanda','united-kingdom':'Birleşik Krallık',italy:'İtalya',spain:'İspanya',poland:'Polonya',turkiye:'Türkiye',austria:'Avusturya',belgium:'Belçika',portugal:'Portekiz',switzerland:'İsviçre',usa:'Amerika Birleşik Devletleri',canada:'Kanada',mexico:'Meksika'};
const insights:Record<string,string>={
 france:'Korsika dâhil metropol Fransa’da her bölgede yaklaşık 16,35 milyon kişi yaşıyor. Paris’in bulunduğu bölge alanın %12,5’ini kaplarken güneybatının büyük kısmını içeren bölgenin payı %40,8. Q ile alan merkezi arasındaki mesafe 162,3 km. UN Comtrade’in Fransa verileri Monako’yu da içeriyor.',
 germany:'Her bölgenin tahmini nüfusu 21,09 milyon. Berlin ve Leipzig’in bulunduğu bölgenin alanı Köln, Frankfurt ve Stuttgart’ı içeren en küçük bölgenin 2,10 katı. Q, alan merkezinin 68,8 km batısında.',
 netherlands:'Hollanda’nın Avrupa’daki topraklarında her bölgeye yaklaşık 4,57 milyon kişi düşüyor. En büyük bölge en küçüğün 4,72 katı. Q, Utrecht yakınlarında, alan merkezinin 34,3 km güneybatısında. Ülke sınırı içindeki su yüzeyleri hesaba dâhil.',
 'united-kingdom':'Kuzey İrlanda dâhil edildiğinde her bölgede yaklaşık 17,23 milyon kişi bulunuyor. Londra’nın yer aldığı bölgenin alan payı %11,4, en büyük bölgeninki %41,1. Q, alan merkezinin 202,6 km güneydoğusunda ve nüfus merkezinden 37,2 km uzakta.',
 italy:'Sicilya ve Sardinya dâhil her bölgenin tahmini nüfusu 14,70 milyon. Q, Floransa yakınında, alan merkezinden 137,7 km uzakta. Çizgilerin dönüş açısı 37,12°. En büyük bölge en küçüğün 1,70 katı. Q her iki merkeze de Polonya’dakinden daha uzak olmasına rağmen alan payları birbirine daha yakın.',
 spain:'Kanarya ve Balear adaları ile Ceuta ve Melilla’yı içeren hesapta her bölgede yaklaşık 11,84 milyon kişi var. Yalnızca ana karayı hesaba kattığımızda Q noktası 41,9 km yer değiştiriyor. En büyük alanın en küçüğe oranı 1,71’den 1,47’ye düşüyor.',
 poland:'Her bölge yaklaşık 9,56 milyon kişiyi barındırıyor. En büyük bölge en küçüğün 2,09 katı. Çizgiler koordinat ızgarasına göre 10,76° dönük. Q, alan merkezinden 42,5 km, nüfus merkezinden ise yalnızca 1,55 km uzakta.'
};
export function PopulationTR(){
 return <article className="prose-page equal-land" lang="tr">
 <header className="page-intro"><p className="eyebrow">Araştırma projesi · Nüfus coğrafyası</p><h1>Eşit Nüfus, Eşitsiz Alan</h1>
        <img src="/atlas/population-cover.jpg" width={1200} height={628} alt="" className="atlas-title-art" /><p>Bir ülkeyi, her parçasında nüfusun dörtte biri yaşayacak biçimde iki dik çizgiyle bölsek bu parçaların büyüklükleri ne kadar farklı olurdu?</p></header>
 <p><a href="#method">Yöntem</a> · <a href="#countries">Ülke haritaları</a> · <a href={sourceUrl}>GitHub’daki Python kodu</a></p>
 <nav className="equal-land-country-links" aria-label="Ülkeler">{Object.keys(names).sort((a,b)=>names[a].localeCompare(names[b],'tr')).map(id=><a key={id} href={'#'+id}>{names[id]}</a>)}</nav>
 <section><h2 id="method">Haritaları nasıl hazırladım?</h2>
 <p>Çıkış noktası, ayrık geometrideki <a href="https://www.maths.ed.ac.uk/~v1ranick/papers/matousek1x.pdf">kütleyi eşit parçalara bölme</a> problemi. Buradaki kütle, nüfus modelindeki kişi sayısı. Birbirine dik iki çizginin yerini ve açısını nüfusa göre belirledim. İl veya eyalet sınırları çizgilerin konumunu etkilemedi.</p>
 <h3>Nüfus verisi ve ülke sınırları</h3><p>İlk yedi Avrupa haritasında <a href="https://hub.worldpop.org/geodata/listing?id=136">WorldPop Global2 R2025A v1</a> veri setinin yerleşim dağılımıyla sınırlandırılmış, Birleşmiş Milletler tahminlerine uyarlanmış 2025 nüfus değerlerini kullandım. Yaklaşık 1 km çözünürlükteki hücrelerden merkezi <a href="https://www.geoboundaries.org/api">geoBoundaries gbOpen ADM0</a> ülke sınırı içinde kalanları seçtim. Nüfusu ülke merkezli Lambert azimutal eş alan projeksiyonunda 1 km²’lik karelerde topladım. Kapsama oranı, kaynak verideki nüfusun ne kadarının hesaba girdiğini gösteriyor.</p>
 <h3>İki çizgi nerede kesişiyor?</h3><p>Her denemede çizgileri, kendilerine dik yöndeki nüfus ağırlıklı medyandan geçirdim. Böylece her çizgi nüfusu ikiye ayırıyor. Dört parçanın her biri %25’e yaklaşana kadar çizgileri birlikte döndürdüm. Önce daha kaba bir ızgarada tarama yaptım, ardından aday açıları 1 km’lik ızgarada sınadım. Çizginin kestiği bir karenin nüfusunu iki tarafta kalan alanla orantılı paylaştırdım.</p>
 <p>Her parça için %25’ten en fazla 0,10 yüzde puan sapmaya izin verdim. Birden fazla çözüm bulduğumda projeksiyon eksenlerine en yakın olanı seçtim.</p>
 <h3>Haritadaki işaretler</h3>
 <ul><li><b>G</b> ülke alanının geometrik merkezi, <b>P</b> nüfus ağırlıklı merkez, <b>Q</b> ise çizgilerin kesiştiği nokta.</li><li><b>Q1–Q4</b> dört nüfus bölgesini gösteriyor. Yüzdeler, her birinin haritalanan ülke alanındaki payı. Sınırlar iç suları da kapsayabilir.</li><li><b>EPAR</b> en büyük alanın en küçük alana oranı. Örneğin 4,72 değeri aynı nüfusun bir bölgede diğerinin 4,72 katı alana yayıldığını gösteriyor.</li><li>Uzaklıklar WGS84 elipsoidi üzerinde hesaplandı. Izgara açısı çizgilerin ne kadar döndüğünü, pusula açısı ise kuzeyden saat yönünde ölçülen G–Q doğrultusunu gösteriyor.</li></ul>
 <h3>Ticaret pusulası nasıl okunur?</h3><p>Ticaret ortaklarını <a href="https://comtrade.un.org/en/api-docs">UN Comtrade</a> verilerindeki 2025 yılı karşılıklı mal ithalatı ve ihracatı toplamına göre sıraladım. Her kol G’den, ticaret ortağının <a href="https://www.naturalearthdata.com/">Natural Earth</a> haritasındaki en büyük kara parçasının merkezine yöneliyor. Kolun uzunluğu ticaret değerini gösteriyor. G–Q doğrultusuyla benzerlik, ticaretin nüfus dağılımını belirlediğini kanıtlamaz.</p>
 <h3>Ülkeleri karşılaştırırken</h3><p>Ülkenin biçimi, kapsanan adalar ve verinin çözünürlüğü sonucu değiştirebilir. Bir bölgenin parçaları birbirine bitişik olmayabilir. Küçük ülkeler ve geniş alana yayılan takımadalar ayrıca incelenmeli. Bu ilk sonuçlar haritada gösterilen sınırlar için geçerli.</p>
 <a href={sourceUrl}>Python kodunu ve hesaplama adımlarını inceleyin →</a></section>
 <section><h2 id="countries">Ülke haritaları</h2><p>Haritaların üzerindeki özgün İngilizce gösterimlerde “share of mapped area” alan payını, “trade compass” ticaret pusulasını ifade ediyor. Haritaya dokunarak tam boyutlu açabilirsiniz.</p>
 {countries.map(({id,asset,shares})=><section key={id}><h3 id={id}>{names[id]} · 2025</h3><p>Q1’den Q4’e alan payları sırasıyla {shares.match(/[\d.]+%/g)?.map(n=>'%'+n.slice(0,-1).replace('.',',')).join(' · ')}.</p><p>{insights[id]}</p><div className="equal-land-maps">{['Population','Trade'].map((k,i)=>{const u=atlasPath+asset+'_2025_'+k+'.webp',label=i?'Ticaret pusulası ve ticaret hacimleri':'Nüfus yoğunluğu ve alan payları';return <figure key={k}><a href={u}><img src={u} loading="lazy" width="1080" height="1350" alt={names[id]+' · '+label}/></a><figcaption>{label}</figcaption></figure>})}</div></section>)}
 {editions.map(([id,,file])=><section key={id}><h3 id={id}>{names[id]} · 2025</h3><a href={atlasPath+file+'-quarters.webp'}><img loading="lazy" src={atlasPath+file+'-quarters.webp'} alt={names[id]+' nüfus bölgeleri, alan payları ve ticaret ortakları'}/></a>{['USA','Canada'].includes(file)&&<a href={atlasPath+file+'-regions.webp'}>{file==='USA'?'Teksas ve Kaliforniya':'Britanya Kolumbiyası ve Ontario'} · Bölgesel haritalar</a>}</section>)}</section></article>
}
