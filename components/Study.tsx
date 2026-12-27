"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {projects,caps} from "../lib/content";
import {disciplines} from "../lib/corporate";
import {cases,heads} from "../lib/cases";
import {useT} from "./Shell";
import Art from "./Art";
import Explorer from "./Explorer";
import Diagram from "./Diagram";
// each project tells its story in a different order
const flow=["context problem goals system explore diagram decisions options build operate safety","context problem goals diagram system explore decisions options build operate safety","context problem diagram goals system explore operate safety decisions options build","context problem goals explore decisions options diagram system build operate safety","context problem system diagram explore goals decisions options build operate safety","context problem safety goals diagram system explore decisions options build operate"];
export default function Study({slug}:{slug:string}){
 const t=useT(),i=projects.findIndex(p=>p.slug===slug),p=projects[i],c=cases[p.kind],next=projects[(i+1)%6];
 const bar=useRef<HTMLDivElement>(null);const [active,setActive]=useState("context");
 useEffect(()=>{const sections=Array.from(document.querySelectorAll<HTMLElement>(".cs section[id]"));const update=()=>{const visible=sections.filter(el=>el.getBoundingClientRect().top<=160);setActive(visible[visible.length-1]?.id??sections[0]?.id??"context")};update();addEventListener("scroll",update,{passive:true});return()=>removeEventListener("scroll",update)},[]);
 useEffect(()=>{const f=()=>{const h=document.documentElement.scrollHeight-innerHeight;if(bar.current)bar.current.style.transform=`scaleX(${h>0?scrollY/h:0})`};f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
 const mine=caps.filter(k=>k.p.includes(p.kind)),related=projects.filter(q=>q.slug!==slug&&mine.some(k=>k.p.includes(q.kind)));
 const keys=[...flow[p.kind].split(" "),"related"];
 const body=(k:string)=>k==="explore"?<Explorer slug={slug} kind={p.kind}/>:k==="diagram"?<Diagram kind={p.kind}/>:
  k==="related"?<><ul className="chips">{mine.map(m=><li key={m.name[0]}><Link href={"/capabilities/"+disciplines[caps.indexOf(m)].slug}><strong>{t(m.name)}</strong></Link> {t(m.out)}</li>)}</ul><div className="rel">{related.map(q=><Link key={q.slug} href={"/projects/"+q.slug}><Art kind={q.kind}/>{q.name}</Link>)}</div></>:
  k==="goals"||k==="decisions"?<ol className="list">{t(c[k]).split("; ").map(v=><li key={v}>{v}</li>)}</ol>:
  <p className={k==="problem"?"big":""}>{t(c[k])}</p>;
 return <main className={"study cs k"+p.kind}>
  <div ref={bar} className="progress" aria-hidden/>
  <div className="lead"><small>0{p.kind+1} / {t(p.sector)} / {t(["Fictional concept study","Studi konsep fiktif"])}</small><h1>{p.name}</h1><p className="big">{t(c.intro)}</p><Art kind={p.kind}/></div>
  <nav className="toc" aria-label={t(["Sections","Bagian"])}>{keys.map(k=><a key={k} href={"#"+k} aria-current={active===k?"location":undefined}>{t(heads[k])}</a>)}</nav>
  {keys.map(k=><section key={k} id={k} className={k==="explore"||k==="diagram"?"wide":""}><h2>{t(heads[k])}</h2><div>{body(k)}</div></section>)}
  <Link className="cta" href={"/contact?project="+slug}>{t(["Bring us a constraint like","Bawa kendala seperti"])} {p.name} →</Link>
  <Link className="next" href={"/projects/"+next.slug}><small>{t(["Next study","Studi berikutnya"])}</small><Art kind={next.kind}/><strong>{next.name}</strong><span>{t(next.problem)}</span></Link>
 </main>;
}
