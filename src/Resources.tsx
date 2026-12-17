import {useState} from 'react';
import {contactEmail} from './profile';
import cv from './cv-content.json';
const datasets=[
 ['Landsat Collection 2','https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-temperature','Surface temperature at overpass. Mask clouds and fill pixels before conversion.','Uydu geçişindeki yüzey sıcaklığı. Dönüşümden önce bulut ve eksik veri piksellerini maskeleyin.'],
 ['Sentinel-2 L2A','https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED','Use B8 and B4 at 10 m for vegetation. Match seasons when comparing years.','Bitki örtüsü için 10 m B8 ve B4 bantlarını kullanın. Yılları aynı mevsimde karşılaştırın.'],
 ['ERA5-Land','https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land','Hourly reanalysis. Distinguish skin temperature from 2 m air temperature.','Saatlik yeniden analiz. Yüzey ve 2 m hava sıcaklığı farklı değişkenlerdir.'],
 ['NASA POWER','https://power.larc.nasa.gov/docs/services/api/temporal/daily/','Daily maximum air temperature for the heat atlas. A grid cell can include several towns.','Sıcaklık atlasında günlük en yüksek hava sıcaklığı. Bir hücre birden fazla yerleşimi kapsayabilir.'],
 ['GHSL','https://human-settlement.emergency.copernicus.eu/downloadWizard.php','Population and built-up grids. Check the reference year before overlaying layers.','Nüfus ve yapılaşma verileri. Katmanları çakıştırmadan önce referans yılını kontrol edin.'],
 ['WorldPop','https://hub.worldpop.org/geodata/listing?id=136','Modelled population counts. Check how much population remains after boundary clipping.','Modellenmiş nüfus. Sınırla kesme işleminden sonra kalan nüfusu kontrol edin.'],
 ['geoBoundaries','https://www.geoboundaries.org/','Administrative boundaries. Record the boundary version and territorial coverage.','İdari sınırlar. Sürümü ve kapsanan toprakları kaydedin.'],
 ['UN Comtrade','https://comtrade.un.org/en/api-docs','Goods trade by partner. Reporting areas can differ from mapped territories.','Ticaret ortağına göre mal ticareti. Raporlama sınırları haritadaki alandan farklı olabilir.']
];
const terms=[
 ['LST','Land surface temperature','Arazi yüzey sıcaklığı','Temperature of the surface, such as a roof or soil, at observation time.','Gözlem anında çatı veya toprak gibi bir yüzeyin sıcaklığı.'],
 ['SUHI','Surface urban heat island','Yüzey kentsel ısı adası','An urban surface temperature excess relative to a specified non-urban reference.','Kent yüzeyinin tanımlanmış kent dışı referansa göre daha sıcak olması.'],
 ['NDVI','Normalised difference vegetation index','Normalize edilmiş fark bitki indeksi','Uses near-infrared and red reflectance to describe vegetation greenness.','Bitki yeşilliğini yakın kızılötesi ve kırmızı yansıtım üzerinden ifade eder.'],
 ['NDMI','Normalised difference moisture index','Normalize edilmiş fark nem indeksi','A near-infrared and shortwave infrared index sensitive to vegetation water content.','Yakın ve kısa dalga kızılötesi bantlardan hesaplanan, bitki su içeriğine duyarlı indeks.'],
 ['LCZ','Local climate zone','Yerel iklim bölgesi','Groups areas by surface cover, structure and human activity.','Alanları yüzey örtüsü, yapı özellikleri ve insan faaliyetlerine göre gruplar.'],
 ['SVF','Sky view factor','Gökyüzü görüş faktörü','The fraction of hemispheric radiation exchange attributable to the visible sky.','Yarım küresel ışınım alışverişinde görünür gökyüzünün payı.'],
 ['ε','Emissivity','Yayınırlık','Thermal emission relative to a blackbody at the same temperature.','Aynı sıcaklıktaki siyah cisme göre ısıl yayım oranı.']
];
const lab=[
 ['LST','ST_B10','',45000,0,'DN × 0.00341802 + 149 − 273.15'],
 ['NDVI','NIR','Red',0.48,0.16,'(NIR − Red) / (NIR + Red)'],
 ['NDMI','NIR','SWIR',0.48,0.28,'(NIR − SWIR) / (NIR + SWIR)'],
 ['SUHI','Urban °C','Reference °C',43,37,'Urban − Reference']
] as const;
function Lab({tr}:{tr:boolean}){
 const [i,pick]=useState(3);
 const [a,A]=useState('43'),[b,B]=useState('37');
 const x=Number(a),y=Number(b),v=i===0?x*0.00341802+149-273.15:i===3?x-y:(x-y)/(x+y);
 const ok=a.trim()&&(!i||b.trim())&&Number.isFinite(v)&&(i!==0||(Number.isInteger(x)&&x>0&&x<=65535))&&(!(i===1||i===2)||(Math.min(x,y)>=0&&Math.max(x,y)<=1));
 return <section id="lab"><h2>{tr?'Hesaplama araçları':'Calculation tools'}</h2>
 <p>{tr?'Örnek değerleri değiştirin. SUHI için kent sıcaklığını sabit tutup referansı 37’den 40 °C’ye çıkarın. Fark nasıl değişiyor?':'Try changing the reference from 37 to 40 °C while holding urban temperature fixed. How does the surface contrast change?'}</p>
 <div className="atlas-bar">{lab.map(([n,,,u,w],j)=><button key={n} aria-pressed={i===j} onClick={()=>{pick(j);A(String(u));B(String(w))}}>{n}</button>)}</div>
 <div className="atlas-bar"><label>{tr&&i===3?'Kent °C':lab[i][1]} <input type="number" step="any" value={a} onChange={e=>A(e.target.value)}/></label>
 {i!==0&&<label>{tr&&i===1?'Kırmızı':tr&&i===3?'Referans °C':lab[i][2]} <input type="number" step="any" value={b} onChange={e=>B(e.target.value)}/></label>}
 <output>{ok?v.toFixed(i===3||i===0?1:3).replace('.',tr?',':'.')+(i===3||i===0?' °C':''):(tr?'Girdileri kontrol edin':'Check inputs')}</output></div>
 <code>{tr?lab[i][5].replaceAll('Red','Kırmızı').replace('Urban − Reference','Kent − Referans').replaceAll('.',','):lab[i][5]}</code><p>{[
 tr?'Yalnızca Landsat 8/9 Collection 2 Level-2 geçerli ST_B10 değerleri.':'Use only valid Landsat 8/9 Collection 2 Level-2 ST_B10 values.',
 tr?'0–1 aralığında yansıtım girin. Toplam sıfır olamaz.':'Enter reflectance from 0 to 1. The sum must be positive.',
 tr?'Aynı çözünürlükte 0–1 yansıtım değerleri kullanın.':'Use reflectances from 0 to 1 on a common grid.',
 tr?'Aynı tarihte ölçülen ortalama yüzey sıcaklıklarını kullanın. Negatif sonuç kentin daha serin olduğunu gösterir.':'Use mean surface temperatures from the same date. A negative contrast means the city is cooler.'
 ][i]}</p></section>
}
const refs=[
 ['Çolak, K., & Gençel, Z.','2026','Urban–forest land surface temperature change under stability and purity constraints: Antalya, 2017–2025','10.1016/j.uclim.2026.103249','Urban Climate','70','103249','Çolak, Kenan and Gençel, Ziya'],
 ['Çolak, K., Kepenek, E., Gençel, Z., & Ertugay, K.','2022','The use of Geographic Information Systems in preventing illegal excavations for the destruction of cultural heritage','10.31407/ijees12.428','International Journal of Ecosystems and Ecology Science','12','235–244','Çolak, Kenan and Kepenek, E. and Gençel, Ziya and Ertugay, K.']
];
export function Cite({tr,index=0}:{tr:boolean;index?:number}){
 const [a,y,t,d,j,v,p,authors]=refs[index];
 const cite=a+' ('+y+'). '+t+'. '+j+', '+v+(index?'(4)':'')+', '+p+'. https://doi.org/'+d;
 const [msg,set]=useState('');
 const bib='@article{Colak'+y+',\n  author={'+authors+'},\n  title={{'+t+'}},\n  journal={'+j+'}, year={'+y+'}, volume={'+v+'}, '+(index?'number={4}, ':'')+'pages={'+p.replace('–','--')+'}, doi={'+d+'}\n}';
 const ris=['TY  - JOUR',...authors.split(' and ').map(s=>'AU  - '+s),'PY  - '+y,'TI  - '+t,'JO  - '+j,'VL  - '+v,...(index?['IS  - 4','SP  - 235','EP  - 244']:['SP  - 103249']),'DO  - '+d,'ER  - '].join('\r\n');
 return <details className="citations"><summary>{tr?'Atıf ve kaynakça':'Cite this article'} · {y}</summary><p>{cite}</p>
 <div className="atlas-bar"><button onClick={async()=>{try{await navigator.clipboard.writeText(cite);set(tr?'Kopyalandı':'Copied')}catch{set(tr?'Metni seçip kopyalayın':'Select the citation to copy it')}}}>{tr?'Atfı kopyala':'Copy citation'}</button>
 <a href={'data:text/plain;charset=utf-8,'+encodeURIComponent(bib)} download={'Colak'+y+'.bib'}>BibTeX</a>
 <a href={'data:application/x-research-info-systems;charset=utf-8,'+encodeURIComponent(ris)} download={'Colak'+y+'.ris'}>RIS</a><span role="status">{msg}</span></div></details>
}
export default function Resources({tr}:{tr:boolean}){
 const [q,search]=useState('');
 const filter=(row:string[])=>row.join(' ').toLowerCase().includes(q.trim().toLowerCase());
 const links=[['data','Data','Veri'],['methods','Methods & code','Yöntem ve kod'],['lab','Tools','Araçlar'],['read','Reading','Okuma'],['cite','Citations','Atıflar'],['talks','Proceedings','Bildiriler'],['glossary','Glossary','Sözlük'],['collaborate','Collaboration','İşbirliği']];
 return <article className="resources" lang={tr?'tr':'en'}>
 <p className="ey">Urban Climate Notes</p><h1>{tr?'Araştırma kaynakları':'Research resources'}</h1>
 <nav className="atlas-bar">{links.map(([id,en,tu])=><a key={id} href={'#'+id}>{tr?tu:en}</a>)}</nav>
 <section id="data"><h2>{tr?'Veri kütüphanesi':'Data library'}</h2>
 <label>{tr?'Verilerde ve sözlükte ara':'Search datasets and glossary'} <input type="search" value={q} onChange={e=>search(e.target.value)}/></label>
 <div className="shelf">{datasets.filter(filter).map(([n,u,a,b])=><div key={n}><a href={u}>{n}</a><p>{tr?b:a}</p></div>)}</div>
 {!datasets.some(filter)&&<p>{tr?'Eşleşen veri yok.':'No matching datasets.'}</p>}</section>
 <section id="methods"><h2>{tr?'Yöntemler ve açık kod':'Methods & open code'}</h2>
 {[
 ['Antalya','/','/methods/','Compare urban and forest surfaces on matched dates. Open the map on the homepage to inspect individual pixels.','Aynı tarihlerde kent ve orman yüzeylerini karşılaştırın. Ana sayfa haritasında piksel sıcaklıklarını inceleyin.'],
 ['So, Where Is It Hot?','/research/so-where-is-it-hot/#method','https://github.com/kenancolak/urban-climate-notes/tree/main/projects/so-where-is-it-hot/reproduction','Count days strictly above 35 °C and compare the same calendar period with 1991–2020.','35 °C’yi aşan günleri sayıp 1991–2020 döneminin aynı tarihleriyle karşılaştırın.'],
 ['Equal People, Unequal Land','/research/equal-people-unequal-land/#method','https://github.com/kenancolak/urban-climate-notes/tree/main/projects/equal-people-unequal-land','Divide the population into quarters with perpendicular lines and compare the areas.','Dik kesişen iki çizgiyle nüfusu dörde ayırıp alanları karşılaştırın.']
 ].map(([n,u,c,en,tu])=><div key={n}><h3>{n}</h3><p>{tr?tu:en}</p><a href={u}>{tr?'Harita ve yöntem':'Map and method'}</a> · <a href={c}>{n==='Antalya'?(tr?'Araştırma yöntemi':'Study design'):'GitHub'}</a></div>)}</section>
 <Lab tr={tr}/><Examples tr={tr}/>
 <section id="read"><h2>{tr?'Seçili okumalar':'Selected reading'}</h2>
 {[
 ['Antalya','10.1016/j.uclim.2026.103249','/research/#antalya','How do stable land covers change the interpretation of urban warming?','Örtüsü değişmeyen alanlar kentteki ısınmayı yorumlamamızı nasıl etkiler?'],
 ['Austin','10.1093/pnasnexus/pgag421','/today/austin-reflective-pavements/','Does cooler pavement translate into cooler air or greater comfort?','Serinleyen yol kaplaması hava sıcaklığını ve insan konforunu nasıl etkiler?'],
 ['Copenhagen','10.1073/pnas.2422764123','/today/copenhagen-climate-adaptation-housing-costs/','Who bears the housing costs of climate adaptation?','İklim uyumunun konut maliyetlerini kim üstleniyor?']
 ].map(([n,d,u,en,tu])=><p key={d}><strong>{n}</strong> · <a href={u}>{tr?tu:en}</a> · <a href={'https://doi.org/'+d}>DOI</a></p>)}</section>
 <section id="cite"><h2>{tr?'Yayınlara atıf':'Cite my research'}</h2><Cite tr={tr}/><Cite tr={tr} index={1}/></section>
 <section id="talks"><h2>{tr?'Seçili bildiriler':'Selected conference proceedings'}</h2>{cv.find(s=>s.title==='Selected conference proceedings')?.items.map(i=><p key={i.text}>{i.text}</p>)}</section>
 <section id="glossary"><h2>{tr?'Kentsel iklim sözlüğü':'Urban climate glossary'}</h2><div className="shelf">{terms.filter(filter).map(([n,en,tu,a,b])=><div key={n}><strong>{n}</strong><p>{en} · {tu}</p>{tr?b:a}</div>)}</div>{!terms.some(filter)&&<p>{tr?'Eşleşen terim yok.':'No matching terms.'}</p>}</section>
 <section id="collaborate"><h2>{tr?'Araştırma işbirliği':'Research collaboration'}</h2><p>{tr?'Avrupa ve Akdeniz kentlerinde konut gelişimi, kentsel biçim ve sıcaklık ilişkisini karşılaştırmak istiyorum. Uydu görüntülerinin sınıflandırılması, karşılaştırma alanlarının seçimi ve yerel plan kararlarının yorumlanmasına katkı sunabilirim.':'I am interested in comparing how housing development and urban form relate to heat across European and Mediterranean cities. I can contribute satellite image classification, reference area selection and experience interpreting local planning decisions.'}</p><p>{tr?'İlgilendiğiniz kenti, araştırma sorunuzu ve varsa yerel verileri yazabilirsiniz.':'Please include your study area, research question and any local observations you can share.'}</p><a href="/collaboration/">{tr?"Ortak çalışma önerileri":"Joint research questions"}</a> · <a href={'mailto:'+contactEmail}>{contactEmail}</a></section>
 </article>
}

function Examples({tr}:{tr:boolean}){
 const [threshold,T]=useState(35),[size,S]=useState(2);
 const days=[32,34,35,36,38,39,41,37,33,35];
 const cells=Array.from({length:16},(_,i)=>40+(i%4===1&&Math.floor(i/4)===1?16:0));
 const side=4/size;
 const values=Array.from({length:side*side},(_,i)=>cells.filter((_,k)=>Math.floor(k%4/size)===i%side && Math.floor(k/(4*size))===Math.floor(i/side)).reduce((a,b)=>a+b,0)/(size*size));
 return <div className="shelf"><div><h3>{tr?'Eşik ve sıcak gün sayısı':'Threshold and hot days'}</h3><p>{tr?'Örnek 10 günlük en yüksek hava sıcaklıkları (°C)':'Ten illustrative daily air temperature maxima (°C)'}</p>
 <p>{days.map((v,i)=><span key={i} style={{fontWeight:v>threshold?700:400,textDecoration:v>threshold?'underline':'none'}}>{v} </span>)}</p>
 <label>{tr?'Eşik':'Threshold'} {threshold} °C <input type="range" min="30" max="42" value={threshold} onChange={e=>T(+e.target.value)}/></label>
 <p aria-live="polite">{tr?'Eşiği aşan günler':'Days strictly above threshold'} · {days.filter(x=>x>threshold).length} / 10</p></div>
 <div><h3>{tr?'Hücre boyutu':'Grid size'}</h3><p>{tr?'Örnek yüzey sıcaklıkları (°C). Komşu hücrelerin ortalaması sıcak noktayı nasıl etkiliyor?':'Illustrative surface temperatures (°C). What happens to the hot spot when neighbouring cells are averaged?'}</p>
 <div className="atlas-bar">{[1,2,4].map(s=><button key={s} aria-pressed={s===size} onClick={()=>S(s)}>{s*30} m</button>)}</div>
 <div style={{display:'grid',gridTemplateColumns:'repeat('+side+',1fr)',height:148,gap:2}}>{values.map((v,i)=><span key={i} style={{display:'grid',placeItems:'center',color:'#192732',background:v>44?'#ffab74':v>40?'#ffdc97':'#d9eae3'}}>{v}</span>)}</div></div></div>
}
export function Collaboration({tr}:{tr:boolean}){
 return <article className="resources"><p className="ey">{tr?'Ortak çalışma':'Working together'}</p><h1>{tr?'Araştırma işbirliği':'Research collaboration'}</h1>
 <p>{tr?'Şehir plancısı olarak Türkiye’de on bir yılı aşkın süre koruma ve planlama alanında çalıştım. Bugün plan kararlarının kentlerin ısıl koşullarına nasıl yansıdığını inceliyorum.':'I spent over eleven years working in planning and heritage conservation in Türkiye. I now study how planning decisions shape urban thermal conditions.'}</p>
 <section><h2>{tr?'Birlikte araştırabileceğimiz sorular':'Questions for joint research'}</h2>
 <h3>{tr?'Konut ve arazi kullanımı':'Housing and land use'}</h3><p>{tr?'Benzer konut dokularında önceki arazi kullanımının izini yüzey sıcaklıklarında görebilir miyiz?':'Can we detect the influence of previous land use on surface temperatures in neighbourhoods with similar housing layouts?'}</p>
 <h3>{tr?'Isı ve kamusal alan':'Heat and public space'}</h3><p>{tr?'Sıcak günlerde yaya hareketlerinin saatlere göre dağılımı nasıl değişiyor?':'How does the timing of pedestrian activity change on hot days?'}</p></section>
 <section><h2>{tr?'Nasıl katkı sunabilirim?':'What I can contribute'}</h2><p>{tr?'Uydu görüntülerini sınıflandırabilir, zaman içinde karşılaştırılabilir alanları belirleyebilir ve bulguları yerel planlarla birlikte değerlendirebilirim. Özellikle yerel ölçümler ve planlama geçmişi sunabilen ekiplerle çalışmak istiyorum.':'I can classify satellite imagery, select comparable study areas across time and interpret results alongside planning documents. I am especially interested in working with groups that have local observations or planning histories.'}</p><a href={'mailto:'+contactEmail}>{contactEmail}</a> · <a href="/cv/">CV</a> · <a href="/research/">{tr?'Araştırmalar':'Research'}</a></section></article>
}
