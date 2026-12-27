"use client";
import {createContext,useContext,useEffect,useRef,useState} from "react";
import Link from "next/link";
import Art from "./Art";
import type {T} from "../lib/content";
const L=createContext((t:T)=>t[0]);
export const useT=()=>useContext(L);
export default function Shell({children}:{children:React.ReactNode}){
 const [lang,set]=useState(0);const d=useRef<HTMLDialogElement>(null);
 useEffect(()=>{try{if(localStorage.getItem("lang")==="1")set(1)}catch{}},[]);
 useEffect(()=>{document.documentElement.lang=lang?"id":"en"},[lang]);
 const links:[string,T,T][]=[["/",["Home","Beranda"],["Start here","Mulai di sini"]],["/capabilities",["Capabilities","Kapabilitas"],["Six connected disciplines","Enam disiplin terhubung"]],["/projects",["Projects","Proyek"],["Fictional 3D studies","Studi 3D fiktif"]],["/industries",["Industries","Industri"],["Sector atlas","Atlas sektor"]],["/about",["About","Tentang"],["Engineering manifesto","Manifesto rekayasa"]],["/hse-quality",["HSE and Quality","K3L dan Mutu"],["Risk to verification","Dari risiko ke verifikasi"]],["/insights",["Insights","Wawasan"],["Engineering field notes","Catatan rekayasa"]],["/contact",["Contact","Kontak"],["Prepare a brief","Siapkan brief"]]];
 return <L.Provider value={t=>t[lang]}>
  <header><Link href="/" className="logo"><svg viewBox="0 0 24 24" width="24" aria-hidden><path d="M2 22 12 2l10 20h-5l-5-10-5 10zM7 16h10v2H7z" fill="currentColor"/></svg>ARKANA</Link>
   <span><button onClick={()=>{set(1-lang);try{localStorage.setItem("lang",String(1-lang))}catch{}}} aria-label={lang?"Switch to English":"Ganti ke Bahasa Indonesia"}>{lang?"EN":"ID"}</button> <button onClick={()=>d.current?.showModal()}>{lang?"Menu":"Menu"}</button></span></header>
  <dialog ref={d} aria-label="Menu"><button autoFocus onClick={()=>d.current?.close()}>{lang?"Tutup":"Close"}</button>
   <nav>{links.map(([href,t,sub],i)=><Link style={{animationDelay:i*60+"ms"}} key={href} href={href} onClick={()=>d.current?.close()}><small>0{i+1}</small><span>{t[lang]}<em>{sub[lang]}</em></span><Art kind={i}/></Link>)}</nav></dialog>
  <a className="skip-link" href="#main-content">{lang?"Lewati ke konten":"Skip to content"}</a><div id="main-content" tabIndex={-1}>{children}</div>
  <nav className="foot" aria-label={lang?"Kaki halaman":"Footer"}>{links.map(([href,t])=><Link key={href} href={href}>{t[lang]}</Link>)}</nav>
 </L.Provider>;
}
