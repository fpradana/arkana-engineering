"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {insights} from "../lib/insights";
import {projects,caps,T} from "../lib/content";
import {useT} from "./Shell";
import Art from "./Art";
const acts:[T,T][]=[
 [["The system","Sistemnya"],["Three spans, four piers. Girders carry each span.","Tiga bentang, empat pilar. Gelagar memikul tiap bentang."]],
 [["The anatomy","Anatominya"],["Road, deck, girders, bearings and caps separate in turn.","Jalan, dek, gelagar, perletakan, dan kepala pilar terpisah berurutan."]],
 [["The intelligence","Kecerdasannya"],["Bearings pass load downward and let the deck move with heat.","Perletakan meneruskan beban dan membiarkan dek bergerak karena panas."]],
 [["Reassembled","Disatukan"],["Every interface is a design decision. Six disciplines meet here.","Setiap antarmuka adalah keputusan desain. Enam disiplin bertemu di sini."]]];
const nodes=[[50,10],[85,30],[85,72],[50,90],[15,72],[15,30]];
const related=(a:number,b:number)=>caps[a].p.some(i=>caps[b].p.includes(i));
const flows=["M20 45h80m-40-30v60M140 45a30 30 0 1 0 60 0a30 30 0 1 0-60 0","M20 45h80l60-30h200M100 45l60 30h200","M20 45h140l40-30 40 30-40 30-40-30M240 45h140M200 75v12H60V50","M20 75h90V55h90V35h90V15h90"];
const Scene=dynamic(()=>import("./Scene"),{ssr:false,loading:()=> <div className="hero-loading" role="status"><Art kind={0}/><small>ARKANA / 01 — STRUCTURAL SYSTEM</small></div>});
const stages:[T,T][]=[
 [["Discover","Kenali"],["Survey needs and site limits. Output: design brief. Decide: what must not fail?","Telaah kebutuhan dan batasan tapak. Hasil: brief desain. Putuskan: apa yang tidak boleh gagal?"]],
 [["Design","Rancang"],["Compare options. Output: drawings and interfaces. Decide: which trade-off is acceptable?","Bandingkan opsi. Hasil: gambar dan antarmuka. Putuskan: kompromi mana yang dapat diterima?"]],
 [["Validate","Validasi"],["Independent review of assumptions. Output: issue log. Decide: is evidence sufficient?","Tinjauan independen atas asumsi. Hasil: log isu. Putuskan: apakah bukti cukup?"]],
 [["Deliver","Serahkan"],["Support construction and handover. Output: as-built records. Decide: can it be maintained?","Dampingi konstruksi dan serah terima. Hasil: dokumen as-built. Putuskan: dapatkah dirawat?"]]];
export default function Home(){
 const t=useT();const x=useRef(0);const hero=useRef<HTMLElement>(null);
 const [act,setAct]=useState(0),slide=useRef<HTMLInputElement>(null),[c,setC]=useState(0),[s,setS]=useState(0);
 const go=(n:number)=>{x.current=n;setAct(Math.min(4,Math.floor(n*5)));if(slide.current)slide.current.value=String(n)};
 useEffect(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;gsap.registerPlugin(ScrollTrigger);
  const st=ScrollTrigger.create({trigger:hero.current,start:"top top",end:"bottom bottom",onUpdate:q=>go(q.progress)});return()=>st.kill()},[]);
 return <main>
  <section ref={hero} className="hero"><div className="stage" data-act={act}><div className="canvas"><Scene x={x} cine pick={["","girders","","bearings",""][act]}/></div>
   <div className="hero-index" aria-hidden="true"><span>ARK / 01</span><span>{t(["STRUCTURAL SYSTEM","SISTEM STRUKTUR"])}</span><span>0{act+1} / 05</span></div><h1>{t(["Engineering","Merekayasa"])}<br/>{t(["what comes","masa"])}<br/>{t(["next.","depan."])}</h1>
   {acts.map(([h,b],i)=><div key={i} className={"note"+(act===i+1?" on":"")} aria-hidden={act!==i+1}><h2>{t(h)}</h2><p>{t(b)}</p></div>)}
   <label>{t(["Sequence: move to take the structure apart","Sekuens: geser untuk mengurai struktur"])}<input ref={slide} type="range" min="0" max="1" step=".01" defaultValue="0" onChange={e=>go(+e.target.value)}/><small>{t(["Conceptual geometry, not an engineering calculation.","Geometri konseptual, bukan perhitungan teknik."])}</small></label></div></section>
  <section id="system" className="light"><h2>{t(["One system, six disciplines","Satu sistem, enam disiplin"])}</h2><div className="system">
   <div className="net"><svg viewBox="0 0 100 100" aria-hidden>{nodes.map((n,i)=>nodes.slice(i+1).map((m,j)=>{const on=(i===c&&related(c,i+j+1))||(i+j+1===c&&related(c,i));return <line key={i+"-"+j} x1={n[0]} y1={n[1]} x2={m[0]} y2={m[1]} className={on?"on":""}/>}))}</svg>
    {caps.map((k,i)=><button key={i} style={{left:nodes[i][0]+"%",top:nodes[i][1]+"%"}} aria-pressed={c===i} onClick={()=>setC(i)}>{t(k.name)}</button>)}</div>
   <article aria-live="polite"><h3>{t(caps[c].name)}</h3><p>{t(caps[c].out)}</p><p>{t(["Works with: ","Bekerja dengan: "])}{caps.filter((_,i)=>i!==c&&related(c,i)).map(k=>t(k.name)).join(", ")}</p>{caps[c].p.map(i=><Link key={i} href={"/projects/"+projects[i].slug}>{projects[i].name}</Link>)}</article></div><p><Link href="/capabilities">{t(["Explore capabilities →","Jelajahi kapabilitas →"])}</Link> · <Link href="/industries">{t(["Industries →","Industri →"])}</Link></p></section>
  <section id="projects"><h2>{t(["Concept expeditions","Ekspedisi konsep"])}</h2><p>{t(["All six are fictional studies. Swipe or scroll sideways.","Keenamnya studi fiktif. Geser ke samping."])}</p>
   <Link className="action" href="/projects">{t(["Explore all studies ↗","Jelajahi semua studi ↗"])}</Link><ol className="rail">{projects.map((p,i)=><li key={p.slug}><Link href={"/projects/"+p.slug}><b>0{i+1}</b><Art kind={p.kind}/><strong>{p.name}</strong><span>{t(p.problem)}</span></Link></li>)}</ol></section>
  <section id="method" className="light"><h2>{t(["How decisions are made","Cara keputusan diambil"])}</h2><div className="steps">{stages.map((q,i)=><button key={i} aria-pressed={s===i} onClick={()=>setS(i)}>{i+1}. {t(q[0])}</button>)}</div><svg className="flow" viewBox="0 0 400 90" aria-hidden><path d={flows[s]}/></svg><p className="big" aria-live="polite">{t(stages[s][1])}</p><p><Link href="/about">{t(["Our engineering philosophy →","Filosofi rekayasa kami →"])}</Link></p></section>
  <section id="responsibility"><Art kind={5}/><h2 className="huge">{t(["Safety is designed in before anyone arrives on site.","Keselamatan dirancang sebelum siapa pun tiba di lokasi."])}</h2><p>{t(["We aim to identify risks early, check quality against stated criteria, record why decisions were made, and weigh environmental effects alongside cost and buildability.","Kami berupaya mengenali risiko sejak awal, memeriksa mutu terhadap kriteria, mencatat alasan keputusan, serta menimbang dampak lingkungan bersama biaya dan kemudahan bangun."])}</p><p><Link href="/hse-quality">{t(["HSE and Quality →","K3L dan Mutu →"])}</Link></p></section>
  <section className="light field-teaser"><small>ARKANA / FIELD NOTES</small><h2>{t(["Beyond the drawing board.","Melampaui meja gambar."])}</h2><p>{t(["Maintenance, coordination and adaptation: three decisions that shape the life of infrastructure.","Pemeliharaan, koordinasi, dan adaptasi: tiga keputusan yang membentuk usia infrastruktur."])}</p><div className="home-notes">{insights.map(a=><Link key={a.slug} href={"/insights/"+a.slug}><small>NOTE / {a.number}</small><Art kind={a.kind}/><h3>{t(a.title)}</h3><span>{t(["Read note →","Baca catatan →"])}</span></Link>)}</div><Link className="action" href="/insights">{t(["Read the field notes →","Baca catatan rekayasa →"])}</Link></section>
  <footer id="contact" className="light"><h2>{t(["Bring us the hard constraint.","Bawa kendala tersulit Anda."])}</h2><p>{t(["ARKANA is a fictional demo. No inquiries are collected or sent.","ARKANA adalah demo fiktif. Tidak ada data yang dikumpulkan atau dikirim."])}</p><Link className="action" href="/contact">{t(["Prepare a project brief ↗","Siapkan brief proyek ↗"])}</Link><div className="mark" aria-hidden="true">ARKANA</div></footer>
 </main>;
}
