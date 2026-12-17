import {useState} from 'react';
import land from './land.json';

const pdf='/files/Kenan_Colak_Academic_Profile.pdf';
const paper='https://doi.org/10.1016/j.uclim.2026.103249';
export function WorkNav({tr}:{tr:boolean}){
 return <nav className="work-links" aria-label={tr?'Akademik bağlantılar':'Academic links'}>
 <a href="/research/thesis/">{tr?'Doktora tezi':'PhD thesis'}</a>
 <a href="/research/locations/">{tr?'Araştırma haritası':'Research map'}</a>
 <a href="/about/#timeline">{tr?'Zaman çizelgesi':'Timeline'}</a>
 <a href="/about/#academic-service">{tr?'Akademik katkılar':'Academic service'}</a>
 <a href={tr?"/files/Kenan_Colak_Academic_Profile_TR.pdf":pdf}>{tr?'Tek sayfalık profil':'One-page profile'} · PDF</a>
 </nav>
}
export function Thesis({tr}:{tr:boolean}){
 const t=(en:string,tu:string)=>tr?tu:en;
 return <article className="work-page">
 <p className="ey">{t('Doctoral research','Doktora araştırması')} · Antalya · 2017–2025</p>
 <h1>{t('How much did Antalya’s urban surfaces warm relative to forests?','Antalya’da kentsel yüzeyler ormana göre ne kadar ısındı?')}</h1>
 <p className="lead">{t('A field that becomes a housing estate changes what a satellite sees. To examine warming on comparable surfaces, I first identified places where land cover had changed very little between the two summers.','Bir tarla konut alanına dönüştüğünde uydunun ölçtüğü yüzey de değişir. Benzer yüzeylerdeki ısınmayı incelemek için önce iki yaz arasında arazi örtüsü çok az değişen alanları belirledim.')}</p>
 <div className="work-result"><strong>{tr?'+1,094':'+1.094'} °C</strong><div>{t('From summer 2017 to summer 2025, mean land surface temperature rose by 2.144 °C in the urban cores and 1.050 °C in the forest cores.','2017 yazından 2025 yazına ortalama yüzey sıcaklığı kentsel çekirdeklerde 2,144 °C, orman çekirdeklerinde 1,050 °C arttı.')}<br/><small>{t('95% confidence interval for the difference in changes: 0.714 to 1.474 °C.','Artışlar arasındaki farkın %95 güven aralığı 0,714–1,474 °C.')}</small></div></div>
 <h2>{t('Which surfaces could I compare?','Hangi yüzeyleri karşılaştırabildim?')}</h2>
 <p>{t('I classified Sentinel-2 imagery for both summers using a random forest. Of 2,190 land cells measuring 300 × 300 m, 83 retained the same dominant class across at least 85% of their area in both years, with at most 10% of the cell changing class. I compared Landsat surface temperatures only at pixel locations with valid observations in both summers.','İki yazın Sentinel-2 görüntülerini rastgele orman yöntemiyle sınıflandırdım. 300 × 300 m boyutundaki 2.190 kara hücresinden 83’ünde aynı sınıf her iki yılda da alanın en az %85’ini kaplıyor ve sınıf değiştiren alan %10’u aşmıyordu. Landsat yüzey sıcaklıklarını yalnızca iki yazda da geçerli gözlem bulunan piksel konumlarında karşılaştırdım.')}</p>
 <figure><a href="/files/Antalya-cores.png"><img src="/files/Antalya-cores.png" alt={t('Study boundary and distribution of retained cells around Antalya Bay. Forest cells cluster in the west.','Antalya Körfezi çevresindeki çalışma alanı ve korunan hücreler. Orman hücreleri batıda yoğunlaşıyor.')}/></a>
 <figcaption>{t('Figure 4.4 from the thesis defence copy. Urban (UU) 47, forest (FF) 17, bare land (BB) 15, agriculture (AA) 4. The main comparison uses UU and FF.','Tezin savunma nüshasından Şekil 4.4. Kent (UU) 47, orman (FF) 17, çıplak yüzey (BB) 15, tarım (AA) 4. Ana karşılaştırma UU ve FF gruplarını kapsıyor.')}</figcaption></figure>
 <h2>{t('What does this mean for planning?','Bu bulgu planlama açısından ne ifade ediyor?')}</h2>
 <p>{t('Of the 47 urban cores, 43 also passed an intervening-year stability check. Among these, the group with the largest average increase by building height consisted of low-rise buildings with large footprints. For a planner, the question is how much ground a building covers and how much vegetation remains alongside it.','47 kentsel çekirdeğin 43’ü ara yıllardaki kararlılık denetimini de geçti. Katlılığa göre yapılan karşılaştırmada en yüksek ortalama artış zeminde geniş yer kaplayan alçak yapıların bulunduğu gruptaydı. Bir plancı için yapının zeminde ne kadar yer kapladığı ve çevresinde ne kadar bitki örtüsü kaldığı da önemli.')}</p>
 <p>{t('These estimates describe selected surfaces in two summers. They cannot establish a citywide air temperature trend or isolate the causal effect of building form.','Bulgular seçilen yüzeylerin iki yaz arasındaki değişimini gösteriyor. Buradan kent genelindeki hava sıcaklığı eğilimi veya yapı biçiminin tek başına etkisi çıkarılamaz.')}</p>
 <h2>{t('Thesis record','Tez künyesi')}</h2>
 <p lang="tr"><em>Kentsel morfoloji ve yüzey kentsel ısı adası ilişkisinde kararlılık temelli bir analiz: Antalya örneği</em></p>
 <p>Kenan Çolak · {t('PhD in Urban and Regional Planning, Akdeniz University, July 2026. Supervisor','Şehir ve Bölge Planlama Doktorası, Akdeniz Üniversitesi, Temmuz 2026. Danışman')} · Prof. Dr. Ziya Gençel</p>
 <p><a href="https://tezara.org/theses/1024963">{t('Thesis record','Tez kaydı')} 1024963</a> · <a href={paper}>{t('Related paper in Urban Climate','Urban Climate makalesi')}</a></p><WorkNav tr={tr}/></article>
}
const milestones=[
 ['2010–2011','After graduating in urban planning from Yıldız Technical University, I joined Beyoğlu Municipality as an urban designer.','Yıldız Teknik Üniversitesinde şehir planlama eğitimimi tamamladım ve Beyoğlu Belediyesinde kentsel tasarımcı olarak çalıştım.'],
 ['2011–2015','I worked on conservation planning at the Kocaeli Regional Conservation Board Directorate.','Kocaeli Kültür ve Tabiat Varlıklarını Koruma Bölge Kurulu Müdürlüğünde koruma planlaması üzerine çalıştım.'],
 ['2015–2023','At the Antalya Regional Conservation Board Directorate, I worked on heritage and planning decisions in 2015–2021 and 2022–2023.','2015–2021 ve 2022–2023 dönemlerinde Antalya Kültür Varlıklarını Koruma Bölge Kurulu Müdürlüğünde koruma ve planlama üzerine çalıştım.'],
 ['2018','My MSc in Transportation at Yıldız Technical University examined pedestrian movement in Antalya’s historic centre, Kaleiçi.','Yıldız Teknik Üniversitesinde Antalya Kaleiçi’nde yaya hareketini incelediğim ulaştırma yüksek lisansını tamamladım.'],
 ['2020','I completed a law degree at Akdeniz University and began my PhD in urban and regional planning.','Akdeniz Üniversitesinde hukuk lisansımı tamamladım ve şehir ve bölge planlama doktorasına başladım.'],
 ['2022','My co-authors and I published a study of GIS applications in heritage protection.','Ortak yazarlarımla kültürel mirasın korunmasında CBS kullanımına ilişkin çalışmamızı yayımladık.','https://doi.org/10.31407/ijees12.428'],
 ['2023','I moved to Canada and continued my research on urban form and surface temperatures.','Kanada’ya taşındım ve kent biçimi ile yüzey sıcaklıkları üzerine araştırmalarımı sürdürdüm.'],
 ['2026','I completed my PhD at Akdeniz University. Our study of stable urban and forest surfaces in Antalya appeared in Urban Climate.','Akdeniz Üniversitesinde doktoramı tamamladım. Antalya’daki kararlı kent ve orman yüzeylerini incelediğimiz makalemiz Urban Climate dergisinde yayımlandı.',paper]
];
export function Timeline({tr}:{tr:boolean}){
 return <section id="timeline" className="work-section"><h2>{tr?'Planlama ve araştırma geçmişim':'Planning and research timeline'}</h2>
 <ol>{milestones.map(([year,en,tu,url])=><li key={year}><strong>{year}</strong><div>{tr?tu:en} {url&&<a href={url}>DOI</a>}</div></li>)}</ol></section>
}
export function Service({tr}:{tr:boolean}){
 return <section className="work-section" id="academic-service"><h2>{tr?'Akademik hizmetler ve davetler':'Academic service and invitations'}</h2>
 <h3>{tr?'Bilimsel hakemlik':'Peer review'}</h3><p>ICONARP International Journal of Architecture and Planning · 2026</p>
 <h3>{tr?'Stüdyo jürileri ve ders katkıları':'Studio juries and teaching invitations'}</h3>
 <p>{tr?'Akdeniz Üniversitesi planlama ve tasarım stüdyolarında jüri üyeliği ve Kentsel Koruma dersinde uzman katkısı için davet aldım.':'Akdeniz University invited me to serve on planning and design studio juries and to contribute to the Urban Conservation course as a guest expert.'}</p>
 <h3>{tr?'Seminer daveti':'Seminar invitation'}</h3><p>{tr?'Türkiye Kentsel Morfoloji Araştırma Ağı’ndan kentsel ısı ve kent morfolojisi konulu bir seminer daveti aldım.':'The Turkish Network of Urban Morphology invited me to speak on urban heat and morphology.'}</p>
 <a href="/resources/#talks">{tr?'Seçili bildiriler':'Selected conference proceedings'}</a></section>
}
const places=[
 ['Antalya',30.71,36.89,'Stable urban and forest surfaces, 2017–2025','Kararlı kent ve orman yüzeyleri, 2017–2025','/research/thesis/'],
 ['Metro Vancouver',-122.98,49.23,'Redevelopment around SkyTrain stations','SkyTrain istasyonları çevresinde yeniden yapılaşma','/research/#metro-vancouver'],
 ['Basel',7.59,47.56,'Hourly pedestrian counts and weather','Saatlik yaya sayımları ve hava koşulları','/research/#current'],
 ['Utrecht',5.12,52.09,'Housing development and land use','Konut gelişimi ve arazi kullanımı','/research/#current'],
 ['Gouda',4.71,52.01,'Housing development and land use','Konut gelişimi ve arazi kullanımı','/research/#current'],
 ['Eindhoven',5.48,51.44,'Housing development and land use','Konut gelişimi ve arazi kullanımı','/research/#current'],
 ['Ede',5.67,52.04,'Housing development and land use','Konut gelişimi ve arazi kullanımı','/research/#current']
] as const;
export function Locations({tr}:{tr:boolean}){
 const [i,choose]=useState(0);
 const [zone,zoom]=useState(0);
 const [name,,,en,tu,url]=places[i];
 const t=(e:string,u:string)=>tr?u:e;
 const states=[t('Published','Yayımlandı'),t('In progress','Devam ediyor')];
 const boxes=['100 58 590 120','492 75 166 81','549 94 12 10'];
 const size=[5,1.8,.24][zone];
 const pick=(n:number)=>{choose(n);zoom(n>=3?2:n===1?0:1)};
 return <article className="work-page locations"><p className="ey">{t('Selected studies','Seçili çalışmalar')}</p>
 <h1>{t('Research locations','Araştırma alanları')}</h1>
 <p>{t('Choose a city to see the study and its status. Points mark approximate city locations. The Dutch cities are grouped at smaller scales.','Çalışmayı ve durumunu görmek için bir kent seçin. Noktalar yaklaşık kent konumlarını gösterir. Hollanda kentleri küçük ölçeklerde birlikte gösterilir.')}</p>
 <div className="atlas-bar">{[t('Overview','Genel görünüm'),t('Europe & Türkiye','Avrupa ve Türkiye'),t('Netherlands','Hollanda')].map((n,j)=><button key={j} aria-pressed={zone===j} onClick={()=>{zoom(j);if(j===2&&i<3)choose(3);if(j===1&&i===1)choose(0)}}>{n}</button>)}</div>
 <svg viewBox={boxes[zone]} aria-hidden="true" style={{width:'100%',maxHeight:430,background:'#e5efee',display:'block'}}>
 {Object.entries(land).map(([k,d])=><path key={k} d={d} fill="#c0d2c9" stroke="white" strokeWidth={size*.12}/>)}
 {places.map(([n,x,y],j)=>{
 if(zone!==2&&j>3)return null;
 const selected=i===j||(zone!==2&&j===3&&i>=3);
 return <g key={n} transform={'translate('+((180+x)*3)+' '+((85-y)*3)+')'} style={{cursor:'pointer'}} onClick={()=>pick(j)}>
 <circle r={size*1.45} fill={selected?'#fff':'transparent'}/><circle r={size} fill={j?'#ac502f':'#124d42'} stroke="white" strokeWidth={size*.18}/>
 <text x={size*(j===4?-1.5:1.5)} y={size*(j===3?-1.75:.5)} textAnchor={j===4?'end':'start'} fontSize={size*1.8} fill="#122e3a" stroke="#f6f8f4" strokeWidth={size*.48} paintOrder="stroke">{zone!==2&&j===3?t('Netherlands','Hollanda'):n}</text></g>})}
 </svg><small>{t('Green · Published / Terracotta · In progress','Yeşil · Yayımlandı / Kiremit · Devam ediyor')} · <a href="https://github.com/topojson/world-atlas">Natural Earth / World Atlas</a></small>
 <div className="atlas-bar">{places.map(([n],j)=><button key={n} aria-pressed={i===j} onClick={()=>pick(j)}>{n}</button>)}</div>
 <div className="work-result" aria-live="polite"><strong>{name}</strong><div><small>{states[i?1:0]}</small><br/>{tr?tu:en}<br/><a href={url}>{i?t('Research overview','Araştırma özeti'):t('Explore the thesis','Tezi inceleyin')}</a></div></div>
 <WorkNav tr={tr}/></article>
}
