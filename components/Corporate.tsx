"use client";
import Link from "next/link";
import {useState} from "react";
import {useT} from "./Shell";
import {caps,projects} from "../lib/content";
import {disciplines as D,sectors,links,labels,pair} from "../lib/corporate";
import Art from "./Art";
import Diagram from "./Diagram";
const pos=[[200,45],[345,120],[345,265],[200,340],[55,265],[55,120]];
const Projects=({kinds}:{kinds:number[]})=><div className="rel">{projects.filter(p=>kinds.includes(p.kind)).map(p=><Link key={p.slug} href={"/projects/"+p.slug}><Art kind={p.kind}/>{p.name}</Link>)}</div>;
const Fields=({f}:{f:Record<string,[string,string]>})=>{const t=useT();return <dl className="spec">{Object.entries(f).map(([k,v])=><div key={k}><dt>{t(labels[k])}</dt><dd>{t(v)}</dd></div>)}</dl>};

export function CapabilityAtlas(){
 const t=useT(),[on,set]=useState(0),near=links.filter(l=>l[0]===on||l[1]===on),d=D[on];
 return <main className="study corp"><h1>{t(pair("Six disciplines, shared constraints./Enam disiplin, kendala bersama."))}</h1>
  <p>{t(pair("Fictional consultancy concept. Select a node to see what it must agree with its neighbours./Konsep konsultan fiktif. Pilih simpul untuk melihat hal yang harus disepakati dengan disiplin lain."))}</p>
  <div className="net2"><svg viewBox="0 0 400 385" role="group" aria-label={t(pair("Discipline network/Jaringan disiplin"))}>{links.map(([a,b],i)=><line key={i} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} className={a===on||b===on?"on":""}/>)}{pos.map(([x,y],i)=><g key={i} className={i===on?"on":""} role="button" tabIndex={0} aria-label={t(caps[i].name)} aria-pressed={i===on} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();set(i)}}} onClick={()=>set(i)}><circle cx={x} cy={y} r="22"/><text x={x} y={y+5}>0{i+1}</text></g>)}</svg>
   <div aria-live="polite"><h2>{t(caps[on].name)}</h2><p>{t(d.f.role)}</p><h3>{t(labels.problem)}</h3><p>{t(d.f.problem)}</p><h3>{t(labels.deliver)}</h3><p>{t(caps[on].out)}</p>
    <ul>{near.map(([a,b,l])=>{const o=a===on?b:a;return <li key={o}><button onClick={()=>set(o)}>{t(caps[o].name)}</button> {t(l)}</li>})}</ul><Projects kinds={caps[on].p}/><Link className="action" href={"/capabilities/"+d.slug}>{t(pair("Full capability →/Kapabilitas lengkap →"))}</Link></div></div>
  <h2>{t(pair("Index/Indeks"))}</h2><ol className="index2">{D.map((x,i)=><li key={x.slug}><Link href={"/capabilities/"+x.slug}>{t(caps[i].name)}<span>{t(x.f.role)}</span></Link></li>)}</ol></main>;
}
// drawing, then annotations x,y,english,indonesian
const art=[["M20 60h360M20 80h360M20 60l45 20 45-20 45 20 45-20 45 20 45-20 45 20 45-20M80 80v110M320 80v110M50 190h60v18H50zM290 190h60v18h-60zM0 210h400M200 20v35l-6-10m6 10 6-10","205,30,Load,Beban;90,135,Column,Kolom;300,230,Foundation,Fondasi"],
["M20 40h360v150H20zM20 115h90v-45h90v90h90v-45h90M100 105l12 10-12 10M270 105l12 10-12 10M60 40v-20M340 190v30","65,135,Receive,Terima;160,60,Process,Proses;340,100,Dispatch,Kirim"],
["M0 170C90 170 90 60 200 60s110 80 200 80M0 190C100 190 100 80 200 80s100 80 200 80M60 40v180M200 20v200M340 40v180M20 220h360","60,30,Stage A,Tahap A;200,15,Crossing,Perlintasan;340,30,Stage B,Tahap B"],
["M40 30v180M40 70h120v40M40 130h200M40 180h300v-40M150 110h20v20h-20zM240 115h50v30h-50zM340 100a20 20 0 1 0 .1 0M25 30h30","45,22,Source,Sumber;175,100,Switch,Sakelar;265,165,Equipment,Peralatan;340,85,Pump,Pompa"],
["M0 60l90 10v50h70v30h80v25h70l90 15M0 80q15-8 30 0t30 0t30 0M160 135q15-8 30 0t30 0M320 190q15-8 30 0t30 0M90 30v30l-6-8m6 8 6-8","100,25,Inflow,Inlet;200,120,Treatment,Olah;350,170,Outfall,Buangan"],
["M20 50h110v20H20zM100 100h160v20H100zM230 150h140v20H230zM130 60h15v40M260 110h15v40M20 200h360M145 40v160","70,40,Define,Rumuskan;180,90,Coordinate,Koordinasi;300,140,Close out,Tuntaskan;145,220,Gate,Gerbang"]];
export function Capability({slug}:{slug:string}){
 const t=useT(),i=D.findIndex(d=>d.slug===slug),d=D[i],[d0,notes]=art[i];
 return <main className={"study corp c"+i}><small>{t(pair("Capability/Kapabilitas"))} 0{i+1} · {t(pair("Fictional concept/Konsep fiktif"))}</small><h1>{t(caps[i].name)}</h1><p className="big">{t(d.f.role)}</p>
  <figure className="plate"><svg viewBox="0 0 400 240"><path d={d0}/>{notes.split(";").map(n=>{const [x,y,a,b]=n.split(",");return <text key={a} x={x} y={y}>{t([a,b])}</text>})}</svg></figure>
  <Fields f={{context:d.f.context,problem:d.f.problem,scope:d.f.scope,approach:d.f.approach,deliver:caps[i].out,trade:d.f.trade,verify:d.f.verify}}/><h2>{t(pair("Interfaces/Antarmuka"))}</h2><ul className="chips">{links.filter(l=>l[0]===i||l[1]===i).map(([a,b,l])=>{const o=a===i?b:a;return <li key={o}><Link href={"/capabilities/"+D[o].slug}>{t(caps[o].name)}</Link><br/>{t(l)}</li>})}</ul>
  <h2>{t(pair("Project studies/Studi proyek"))}</h2><Projects kinds={caps[i].p}/><Link className="cta" href={"/contact?capability="+slug}>{t(pair("Discuss this discipline →/Diskusikan disiplin ini →"))}</Link></main>;
}
export function SectorAtlas(){
 const t=useT();return <main className="study corp"><h1>{t(pair("Sector atlas./Atlas sektor."))}</h1><p>{t(pair("Six operating contexts, explored through fictional studies./Enam konteks operasi, dijelajahi lewat studi fiktif."))}</p>
  <div className="atlas">{sectors.map((s,i)=><Link key={s.slug} href={"/industries/"+s.slug}><Art kind={s.kind}/><small>0{i+1}</small><h2>{t(s.name)}</h2><p>{t(s.f.context)}</p></Link>)}</div></main>;
}
export function Sector({slug}:{slug:string}){
 const t=useT(),s=sectors.find(x=>x.slug===slug)!;
 return <main className="study corp"><nav className="toc" aria-label={t(pair("Sectors/Sektor"))}>{sectors.map(x=><Link key={x.slug} aria-current={x===s?"page":undefined} href={"/industries/"+x.slug}>{t(x.name)}</Link>)}</nav>
  <div className="sectorHead"><h1>{t(s.name)}</h1><Art kind={s.kind}/></div><Diagram key={slug} kind={s.kind}/><Fields f={s.f}/>
  <h2>{t(pair("Disciplines/Disiplin"))}</h2><ul className="chips">{s.caps.map(i=><li key={i}><Link href={"/capabilities/"+D[i].slug}>{t(caps[i].name)}</Link></li>)}</ul><h2>{t(pair("Conceptual project/Proyek konseptual"))}</h2><Projects kinds={[s.kind]}/>
  <Link className="cta" href={"/contact?industry="+slug}>{t(pair("Discuss this sector →/Diskusikan sektor ini →"))}</Link></main>;
}
const principles=["Multidisciplinary thinking|Pemikiran multidisiplin|A column moves a duct, a duct moves a door. We study the chain, not the part.|Kolom menggeser saluran, saluran menggeser pintu. Kami mempelajari rantainya, bukan satu bagian.","Philosophy|Filosofi|State the constraint before proposing the object.|Rumuskan kendala sebelum mengusulkan bentuk.","Collaborative design|Desain kolaboratif|Builders and operators test ideas while changing them is still easy.|Pelaksana dan operator menguji gagasan selagi mudah diubah.","Lifecycle responsibility|Tanggung jawab siklus hidup|If a part cannot be reached, its design is unfinished.|Jika komponen tak terjangkau, desainnya belum selesai.","Decisions under constraint|Keputusan dalam kendala|Compare options openly and record what each one gives up.|Bandingkan opsi secara terbuka dan catat yang dikorbankan.","Technical governance|Tata kelola teknis|Every assumption has an owner and a point where it is checked.|Setiap asumsi punya pemilik dan titik pemeriksaan."];
const method=["Discover|Temukan|What must keep working?|Apa yang harus tetap berfungsi?|Site limits, users, unknowns|Batas tapak, pengguna, hal belum pasti|Agreed problem statement|Rumusan masalah disepakati","Design|Rancang|Which options satisfy the constraints?|Opsi mana yang memenuhi kendala?|Schemes, interfaces, staging|Skema, antarmuka, pentahapan|Preferred option with reasons|Opsi terpilih beserta alasan","Validate|Validasi|What would prove it wrong?|Apa yang bisa membuktikannya salah?|Checks, reviews, scenarios|Cek, tinjauan, skenario|Open actions closed or owned|Tindakan ditutup atau dimiliki","Deliver|Serahkan|Can others build and run it?|Bisakah pihak lain membangun dan mengoperasikannya?|Drawings, records, maintenance notes|Gambar, catatan, panduan rawat|Traceable handover|Serah terima terlacak"].map(r=>r.split("|"));
export function About(){
 const t=useT(),[on,set]=useState(0),m=method[on];
 return <main className="study corp manifesto"><small>ARKANA · {t(pair("Fictional consultancy concept/Konsep konsultan fiktif"))}</small><h1>{t(pair("Engineering is the discipline of making complex systems work together./Rekayasa adalah disiplin membuat sistem kompleks bekerja bersama."))}</h1>
  <ol className="creed">{principles.map(r=>{const [a,b,c,d]=r.split("|");return <li key={a}><h2>{t([a,b])}</h2><p>{t([c,d])}</p></li>})}</ol>
  <h2>{t(pair("Decision framework/Kerangka keputusan"))}</h2><div className="steps">{method.map((x,i)=><button key={i} aria-pressed={on===i} onClick={()=>set(i)}>{i+1}. {t([x[0],x[1]])}</button>)}</div>
  <div className="gate" aria-live="polite"><p className="big">{t([m[2],m[3]])}</p><p>{t(pair("Inputs/Masukan"))}: {t([m[4],m[5]])}</p><p>→ {t(pair("Gate/Gerbang"))}: {t([m[6],m[7]])}</p></div><Link className="cta" href="/hse-quality">{t(pair("See how risks are followed →/Lihat cara risiko ditindaklanjuti →"))}</Link></main>;
}
const topics=["Safety by design|Keselamatan sejak desain|Remove the hazard before relying on procedure.|Hilangkan bahaya sebelum mengandalkan prosedur.","Risk identification|Identifikasi risiko|Look at construction, operation and removal.|Tinjau konstruksi, operasi, dan pembongkaran.","Design reviews|Tinjauan desain|Review with defined questions, not slide tours.|Tinjau dengan pertanyaan jelas, bukan sekadar paparan.","Interface coordination|Koordinasi antarmuka|Name who provides what, and when.|Tetapkan siapa memberi apa dan kapan.","Verification and records|Verifikasi dan dokumentasi|Link each check to the requirement it answers.|Kaitkan tiap cek dengan persyaratannya.","Change control|Kendali perubahan|Reassess effects before accepting a change.|Kaji ulang dampak sebelum menerima perubahan.","Environmental responsibility|Tanggung jawab lingkungan|Follow water, noise, material and waste off site.|Telusuri air, bising, material, dan limbah ke luar tapak.","Maintainability|Kemudahan perawatan|Check reach, isolation and replacement space.|Cek jangkauan, isolasi, dan ruang penggantian."];
const stages=["Constraint/Kendala","Assessment/Penilaian","Design response/Respons desain","Review/Tinjauan","Documentation/Dokumentasi","Handover/Serah terima"].map(pair);
const examples=[["Lifting over a live corridor/Mengangkat di atas koridor aktif","A girder must cross moving traffic./Gelagar harus melintasi lalu lintas berjalan.","Identify drop zone, crane position and closure limits./Tentukan zona jatuh, posisi keran, dan batas penutupan.","Precast spans sized for short night lifts./Bentang pracetak untuk pengangkatan malam singkat.","Walk the sequence with traffic and lifting roles./Telaah urutan bersama peran lalu lintas dan angkat.","Record lift assumptions and hold points./Catat asumsi angkat dan titik tahan.","Pass residual risks to the site team./Teruskan sisa risiko ke tim lapangan."],["Reaching a buried valve/Menjangkau katup tertanam","A valve needs routine isolation./Katup perlu isolasi rutin.","Assess confined space, flooding and lifting./Nilai ruang terbatas, banjir, dan pengangkatan.","Raise the valve into an open gallery./Naikkan katup ke galeri terbuka.","Operator checks reach and clearance./Operator memeriksa jangkauan dan ruang.","Note isolation steps and access limits./Catat langkah isolasi dan batas akses.","Include in the maintenance notes./Masukkan ke panduan perawatan."]].map(e=>e.map(pair));
export function Hse(){
 const t=useT(),[ex,setEx]=useState(0),[at,set]=useState(0);
 return <main className="study corp"><h1>{t(pair("From constraint to verified response./Dari kendala ke respons terverifikasi."))}</h1><p className="big">{t(pair("A conceptual workflow. It is not a certified safety-management system and claims no compliance or approval./Alur konseptual. Ini bukan sistem manajemen keselamatan tersertifikasi dan tidak mengklaim kepatuhan atau persetujuan."))}</p>
  <div className="steps">{examples.map((e,i)=><button key={i} aria-pressed={ex===i} onClick={()=>{setEx(i);set(0)}}>{t(e[0])}</button>)}</div>
  <ol className="seq">{stages.map((s,i)=><li key={i} className={i<=at?"done":""}><button aria-current={at===i?"step":undefined} onClick={()=>set(i)}>{i+1}. {t(s)}</button></li>)}</ol>
  <p className="big gate" aria-live="polite">{t(examples[ex][at+1])}</p><div className="steps"><button disabled={!at} onClick={()=>set(at-1)}>←</button><button disabled={at===5} onClick={()=>set(at+1)}>→</button></div>
  <dl className="spec">{topics.map(r=>{const [a,b,c,d]=r.split("|");return <div key={a}><dt>{t([a,b])}</dt><dd>{t([c,d])}</dd></div>})}</dl></main>;
}
