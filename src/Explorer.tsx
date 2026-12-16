import {useState} from 'react';
import land from './land.json';
const entries = [
 ['276','germany','Germany','Almanya'],['840','usa','United States','ABD'],['040','austria','Austria','Avusturya'],['056','belgium','Belgium','Belçika'],['250','france','France','Fransa'],['528','netherlands','Netherlands','Hollanda'],['826','united-kingdom','United Kingdom','Birleşik Krallık'],['724','spain','Spain','İspanya'],['756','switzerland','Switzerland','İsviçre'],['380','italy','Italy','İtalya'],['124','canada','Canada','Kanada'],['484','mexico','Mexico','Meksika'],['616','poland','Poland','Polonya'],['620','portugal','Portugal','Portekiz'],['792','turkiye','Türkiye','Türkiye']
];
const heat=['turkiye','france','germany','united-kingdom','spain','netherlands','italy','poland','usa'];
export default function Explorer({tr}:{tr:boolean}){
 const [id,set]=useState('792');
 const [,,en,name]=entries.find(e=>e[0]===id)!;
 const slug=entries.find(e=>e[0]===id)![1];
 const [zoom,focus]=useState(false);
 return <section className="explorer">
 <div className="atlas-bar"><label>{tr?'Ülke seçin':'Select country'} <select value={id} onChange={e=>{set(e.target.value);focus(false)}}>{[...entries].sort((a,b)=>a[tr?3:2].localeCompare(b[tr?3:2],tr?'tr':'en')).map(([n,,a,b])=><option key={n} value={n}>{tr?b:a}</option>)}</select></label>
 <button onClick={()=>focus(!zoom)}>{zoom?(tr?'Dünya':'World'):(tr?'Avrupa’ya yaklaş':'Zoom to Europe')}</button></div>
 <svg viewBox={zoom?'490 62 269 104':'0 0 1080 455'} aria-hidden="true" style={{width:'100%',background:'#e2edea',display:'block'}}>
 {Object.entries(land).map(([key,d])=>{
 const active=entries.some(e=>e[0]===key);
 return <path d={d} key={key} stroke="white" strokeWidth={zoom?.38:.8} fill={id===key?'#ab4c2b':active?'#236459':'#c1cfc8'} style={{cursor:active?'pointer':'default'}} onClick={()=>active&&set(key)}/>})}</svg>
 <div className="atlas-bar" aria-live="polite"><strong>{tr?name:en}</strong>
 <a href={'/research/equal-people-unequal-land/#'+slug}>{tr?'Nüfus':'Population'} · 2025</a>
 {heat.includes(slug)&&<a href={'/research/so-where-is-it-hot/#'+slug}>{tr?'Sıcaklık':'Heat'} · 2026</a>}</div>
 <small>{tr?'Yeşil ülkelerde harita var. Seçiminiz turuncu. Şematik sınırlar':'Green countries have maps. Orange marks your selection. Generalised boundaries'} · <a href="https://github.com/topojson/world-atlas">Natural Earth / World Atlas</a></small>
 </section>
}
