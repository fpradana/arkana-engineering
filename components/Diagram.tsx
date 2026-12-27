"use client";
import {useState} from "react";
import {useT} from "./Shell";
import type {T} from "../lib/content";
// drawing path, then nodes: x,y,label,label ID ; then staged sequence
const D:[T,string,string,T,string][]=[
[["Typical section","Potongan tipikal"],"M20 50h280v12H20zM50 62v22h20V62M110 62v22h20V62M190 62v22h20V62M250 62v22h20V62M40 92h240l-30 16H70zM90 108v60h24v-60M206 108v60h24v-60M70 168h64v16H70zM186 168h64v16h-64zM0 184h320",
"160,56,Deck,Dek;120,74,Girder,Gelagar;200,88,Bearing,Perletakan;160,100,Pier cap,Kepala pilar;102,140,Column,Kolom;218,176,Foundation,Fondasi",["Construction sequence","Urutan konstruksi"],"Foundations/Fondasi,Piers/Pilar,Girders/Gelagar,Deck/Dek,Finishes/Penyelesaian"],
[["Circulation plan and bays","Denah sirkulasi dan modul"],"M50 30h220v90H50zM94 30v90M138 30v90M182 30v90M226 30v90M70 120v20M115 120v20M160 120v20M205 120v20M250 120v20M10 165h300M300 165V15h-30M40 30v90",
"160,70,Storage bays,Modul simpan;160,128,Dock face,Sisi dok;60,165,Truck route,Jalur truk;40,75,Staff walk,Jalur staf;292,40,Expansion,Ekspansi",["Loading cycle","Siklus muat"],"Gate in/Masuk,Queue/Antre,Reverse to dock/Mundur ke dok,Load/Muat,Dispatch/Kirim"],
[["Process flow","Alur proses"],"M10 90h40M50 65h60v50H50zM70 65v35M90 115V80M110 90h30M140 90a30 30 0 1 0 60 0a30 30 0 1 0-60 0M200 90h30M230 65h55v50h-55zM285 90h30M80 115v45h180v-45",
"20,90,Intake,Intake;80,75,Flocculation,Flokulasi;170,90,Settling,Pengendapan;258,90,Clearwell,Tangki bersih;170,160,Maintenance zone,Zona perawatan",["Unit isolation","Isolasi unit"],"Divert flow/Alihkan aliran,Close valves/Tutup katup,Drain/Kuras,Inspect/Periksa,Return/Operasikan"],
[["Vertical section","Potongan vertikal"],"M100 20h120v150H100zM100 45h120M100 70h120M100 95h120M100 120h120M100 145h120M145 10v160M175 10v160M185 20v150M80 170h160v20H80z",
"160,58,Shear core,Inti geser;120,95,Floor plate,Pelat lantai;220,80,Facade,Fasad;185,135,Service riser,Riser utilitas;160,12,Roof plant,Mesin atap;120,180,Lobby,Lobi",["Floor cycle","Siklus per lantai"],"Core/Inti,Columns/Kolom,Slab/Pelat,Risers/Riser,Facade/Fasad"],
[["Utility network and zones","Jaringan utilitas dan zona"],"M20 25h110v60H20zM190 25h110v60H190zM20 125h110v55H20zM190 125h110v55H190zM0 105h320M75 85v40M245 85v40M75 105h170M245 25V5",
"75,55,PV field,Ladang PV;245,55,Transformers,Trafo;75,152,Storage,Penyimpanan;245,152,Control,Kendali;160,105,Service corridor,Koridor utilitas;245,8,Grid export,Ekspor jaringan",["Zone commissioning","Uji operasi zona"],"Earthing/Pembumian,Isolation checks/Cek isolasi,Energise/Beri tegangan,Load test/Uji beban,Handover/Serah terima"],
[["Protection cross-section","Potongan proteksi"],"M0 120h90M90 140l18-28h24l18 28M0 165l180-12 55-70h20l-5-12 14-2v20h56M180 153l-10 12 150 8M255 83v70M290 83V60M280 62a10 10 0 1 0 20 0a10 10 0 1 0-20 0",
"40,120,Water level,Muka air;120,118,Breakwater,Pemecah gelombang;207,120,Rock armour,Batu pelindung;255,68,Seawall,Tembok laut;282,83,Promenade,Promenade;292,52,Planting,Vegetasi",["Adaptation layers","Lapisan adaptasi"],"Monitor/Pantau,Repair rock/Perbaiki batu,Raise crest/Tinggikan puncak,Widen buffer/Lebarkan penyangga"]];
export default function Diagram({kind}:{kind:number}){
 const t=useT();const [title,d,nodes,seqTitle,seq]=D[kind];const [on,set]=useState(0),[at,setAt]=useState(0);
 const list=nodes.split(";").map(n=>{const [x,y,a,b]=n.split(",");return {x:+x,y:+y,label:[a,b] as T}});
 const steps=seq.split(",").map(s=>s.split("/") as T);
 return <figure className="diagram">
  <figcaption>{t(title)} · {t(["Conceptual, not to scale","Konseptual, tanpa skala"])}</figcaption>
  <svg viewBox="-5 -5 330 205" role="img" aria-label={t(title)+": "+list.map(n=>t(n.label)).join(", ")}><path d={d}/>{list.map((n,i)=><g key={i} className={on===i?"on":""} onClick={()=>set(i)}><circle cx={n.x} cy={n.y} r="9"/><text x={n.x} y={n.y+3}>{i+1}</text></g>)}</svg>
  <ol className="legend">{list.map((n,i)=><li key={i}><button aria-pressed={on===i} onClick={()=>set(i)}>{i+1} {t(n.label)}</button></li>)}</ol>
  <h3>{t(seqTitle)}</h3><ol className="seq">{steps.map((s,i)=><li key={i} className={i<=at?"done":""}><button aria-current={at===i?"step":undefined} onClick={()=>setAt(i)}>{t(s)}</button></li>)}</ol>
 </figure>;
}
