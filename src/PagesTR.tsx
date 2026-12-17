import {WorkNav,Timeline,Service} from './AcademicWork';
import {ProfileLinks} from './AcademicProfile';
import {contactEmail} from './profile';
import cv from './cv-tr.json';
export function AboutTR(){
 return <><header className="page-intro"><p className="eyebrow">Hakkımda</p><h1>Kenan Çolak</h1><p>Şehir plancısı ve kentsel iklim araştırmacısı</p></header><WorkNav tr/><div className="prose-page">
 <p>{cv[0].items[0].text}</p><p>Akdeniz Üniversitesinde tamamladığım doktoranın ardından Metro Vancouver’da SkyTrain istasyonlarının çevresindeki dönüşümü inceliyorum. Özellikle uydu verilerinden öğrendiklerimizi plan kararlarına nasıl aktarabileceğimizle ilgileniyorum.</p>
 <Timeline tr/><Service tr/>{[0,6,9,10].map((k,i)=><section key={k} id={['research-practice','legal-qualification','writing-project','music-interests'][i]}><h2>{k===0?'Araştırma ve meslek pratiği':cv[k].title}</h2><p>{cv[k].items[k===0?1:0].text}</p></section>)}
 <p><a href="/cv/">Özgeçmiş</a> · <a href="/collaboration/">Akademik işbirliği</a> · <a href="/contact/">İletişim</a></p>
 <h2>Yazılar hakkında</h2><p>Kentsel İklim Notları, araştırma bulgularını gündelik kent yaşamından örneklerle anlattığım bağımsız bir bilim iletişimi projesi.</p><a href="/notes/">Yazıları inceleyin</a></div></>
}
export function ContactTR(){return <><header className="page-intro"><p className="eyebrow">İletişim</p><h1>Akademik işbirliği</h1><p>Kentsel iklim, kent morfolojisi ve planlama alanlarında doktora sonrası araştırmalara ve ortak çalışmalara açığım.</p></header><div className="prose-page"><a className="primary-action" href={'mailto:'+contactEmail}>{contactEmail}</a><h2>Akademik profiller</h2><ProfileLinks/></div></>}
export function ProjectsTR(){
 return <div className="academic-projects">{[
 ['antalya','Urban Climate dergisinde yayımlandı','Antalya’da kent morfolojisi ve yüzey kentsel ısı adası','Fiziksel özellikleri değişmeyen alanları esas aldığımızda kent morfolojisi ile yüzey kentsel ısı adası şiddeti arasında nasıl bir ilişki görüyoruz?','Antalya, Türkiye','Landsat yüzey sıcaklığı, morfolojik göstergeler ve kararlı referans alanları.'],
 ['metro-vancouver','Devam ediyor','Metro Vancouver’da SkyTrain istasyonları çevresinde yeniden yapılaşma','İstasyonların çevresinde yeniden yapılaşan alanlarda yüzey sıcaklığı, benzer özelliklerini koruyan alanlara göre nasıl değişiyor?','Metro Vancouver, Kanada','Uydu verilerinden elde edilen yüzey sıcaklıklarının benzer alanlarla karşılaştırılması.'],
 ['europe','Planlanıyor','Avrupa’da korunan kent dokularında sıcaklık değişimi','Kent dokusunun büyük ölçüde korunduğu tarihi alanlarda yüzey sıcaklığı zaman içinde nasıl değişiyor?','Seçilecek Avrupa kentleri','Landsat 8 ve 9 verileriyle 2013–2026 döneminde kentler arası karşılaştırma.']
 ].map(([id,status,name,q,area,m],i)=><article key={id} className="project-card" id={id}><div className="project-topline"><span>0{i+1}</span><span className="project-status">{status}</span></div><h2>{name}</h2><dl><dt>Araştırma sorusu</dt><dd>{q}</dd><dt>Çalışma alanı</dt><dd>{area}</dd><dt>Veri ve yöntem</dt><dd>{m}</dd></dl>{!i&&<p><a href="/methods/">Yöntemler</a> · <a href="https://doi.org/10.1016/j.uclim.2026.103249">Makaleyi okuyun</a></p>}</article>)}</div>
}
export function MethodsTR(){return <article className="work-page"><p className="ey">Ölçüm ve bulgular</p><h1>Kentsel iklimi nasıl ölçüyoruz?</h1><p>Kentsel iklimi farklı mekân ve zaman ölçeklerinde inceleyebiliriz. Yazılarda kullandığım yöntemleri burada kısaca açıklıyorum.</p>
<h2>Kararlılık ve karşılaştırılabilirlik</h2><p>Bir yerde arazi örtüsü veya yapılaşma değiştiğinde bunun sıcaklığa etkisini iklimdeki değişimle karıştırabiliriz. Uzun dönemli karşılaştırmalar için fiziksel özelliklerini büyük ölçüde koruyan alanları seçiyor, seçme ölçütlerini değiştirdiğimde sonuçların ne kadar değiştiğini inceliyorum. Landsat, Sentinel-2 ve ERA5-Land verilerini Google Earth Engine ile işliyorum.</p>
<h2>Arazi yüzey sıcaklığı</h2><p>Uydu gözlemlerinden hesaplanan yüzey sıcaklığı (LST), örneğin çatının veya toprağın sıcaklığıdır. Aynı yerdeki hava sıcaklığı farklı olabilir.</p>
<h2>Hava sıcaklığı</h2><p>Meteoroloji istasyonları yere yakın atmosfer koşullarını ölçer. İnsanların maruz kaldığı sıcaklığı değerlendirmek için bu ölçümlere ihtiyaç duyarız.</p>
<h2>Kentsel ısı adası</h2><p>Kent ile çevresindeki daha az yapılaşmış alanlar arasındaki sıcaklık farkıdır. Referans alanının seçimi, ölçüm zamanı ve ölçülen sıcaklığın türü sonucu etkiler.</p>
<h2>Uzaktan algılama</h2><p>Başlıca veri kaynakları arasında Landsat, Sentinel-2, MODIS ve ECOSTRESS var.</p>
<h2>Google Earth Engine</h2><p>Geniş alanları ve uzun dönemleri kapsayan uydu arşivlerini aynı işlem adımlarıyla incelemeyi sağlar.</p>
<h2>Kent morfolojisi</h2><p>Kentin fiziksel biçimi güneşlenmeyi, gölgeyi, hava dolaşımını, ısı depolanmasını, yüzey özelliklerini ve bitki örtüsüne ayrılabilecek alanı etkiler.</p><a href="/resources/#lab">Hesaplama araçlarını deneyin</a></article>}
