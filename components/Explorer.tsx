"use client";
import dynamic from "next/dynamic";
import {useEffect,useRef,useState} from "react";
import {useT} from "./Shell";
import Art from "./Art";
import {studies} from "../lib/studies";
const Scene=dynamic(()=>import("./Scene"),{ssr:false,loading:()=> <div className="scene-fallback" role="status"><small>Loading 3D / Memuat 3D</small></div>});
export default function Explorer({slug,kind}:{slug:string,kind:number}){
 const t=useT(),st=studies[kind],order=st.trace[1];
 const x=useRef(0),rot=useRef(0),zoom=useRef(1),tag=useRef<HTMLSpanElement>(null),drag=useRef<number|null>(null),list=useRef<HTMLDetailsElement>(null);
 const [layer,setL]=useState(-1),[wire,setW]=useState(false),[n,setN]=useState(0),[pick,setP]=useState(""),[step,setStep]=useState(-1),[big,setBig]=useState(false);
 const part=st.parts[pick];const workspace=useRef<HTMLDivElement>(null);const expand=useRef<HTMLButtonElement>(null);
 useEffect(()=>{if(step<0)return;setP(order[step]);const id=setTimeout(()=>setStep(step+1<order.length?step+1:-1),2200);return()=>clearTimeout(id)},[step,order]);
 useEffect(()=>{if(matchMedia("(min-width:901px)").matches&&list.current)list.current.open=true},[]);
 useEffect(()=>{if(!big)return;const o=document.body.style.overflow;document.body.style.overflow="hidden";const prior=document.activeElement as HTMLElement|null;const root=workspace.current;const focusables=()=>Array.from(root?.querySelectorAll<HTMLElement>("button:not([disabled]),input:not([disabled]),summary,[tabindex=\"0\"]")??[]).filter(el=>el.getClientRects().length>0);expand.current?.focus();const k=(e:KeyboardEvent)=>{if(e.key==="Escape"){e.preventDefault();setBig(false)}if(e.key==="Tab"){const items=focusables(),first=items[0],last=items[items.length-1];if(!first||!last)return;if(e.shiftKey&&(document.activeElement===first||!root?.contains(document.activeElement))){e.preventDefault();last.focus()}else if(!e.shiftKey&&(document.activeElement===last||!root?.contains(document.activeElement))){e.preventDefault();first.focus()}}};addEventListener("keydown",k);return()=>{document.body.style.overflow=o;removeEventListener("keydown",k);prior?.focus()}},[big]);
 const choose=(k:string)=>{setStep(-1);setP(v=>v===k?"":k)};
 const turn=(d:number)=>{rot.current+=d},scale=(f:number)=>{zoom.current=Math.min(2.5,Math.max(.6,zoom.current*f))};
 const reset=()=>{x.current=0;rot.current=0;zoom.current=1;setN(0);setL(-1);setW(false);setP("");setStep(-1)};
 const stop=()=>{drag.current=null};
 return <div ref={workspace} className={"workspace"+(big?" big":"")} role={big?"dialog":undefined} aria-modal={big?true:undefined} aria-label={big?t(["Expanded engineering explorer","Penjelajah rekayasa layar penuh"]):undefined}>
  <div className="explorer" tabIndex={0} role="group" aria-label={t(["3D model. Arrow keys rotate, plus and minus zoom, zero resets.","Model 3D. Panah memutar, plus dan minus memperbesar, nol mengatur ulang."])}
   onKeyDown={e=>{const a:Record<string,()=>void>={ArrowLeft:()=>turn(-.3),ArrowRight:()=>turn(.3),"+":()=>scale(1.2),"=":()=>scale(1.2),"-":()=>scale(1/1.2),"0":reset};if(a[e.key]){e.preventDefault();a[e.key]()}}}
   onPointerDown={e=>{drag.current=e.clientX}} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onPointerMove={e=>{if(drag.current!==null){turn((e.clientX-drag.current)*.008);drag.current=e.clientX}}}>
   <div className="explorer-underlay" aria-hidden><Art kind={kind}/></div><Scene key={slug} kind={kind} x={x} layer={layer} wire={wire} pick={pick} onPick={choose} rot={rot} zoom={zoom} tag={tag}/><span ref={tag} className="tag" hidden>{part&&t(part[0])}</span></div>
  <details ref={list} className="index"><summary>{t(["Components","Komponen"])}</summary><ol>{Object.entries(st.parts).map(([k,v])=><li key={k}><button aria-pressed={pick===k} onClick={()=>choose(k)}>{t(v[0])}</button></li>)}</ol></details>
  <div className="info" aria-live="polite">{step>=0&&<><progress max={order.length} value={step+1}/><small>{step+1} / {order.length}</small></>}
   {part?<><h3>{t(part[0])}</h3><p>{t(part[1])}</p></>:<p>{t(["Select a component. Drag sideways to rotate.","Pilih komponen. Geser menyamping untuk memutar."])}</p>}</div>
  <div className="bar" role="group" aria-label={t(["Model controls","Kontrol model"])}>
   <button onClick={()=>turn(-.5)} aria-label={t(["Rotate left","Putar kiri"])}>⟲</button><button onClick={()=>turn(.5)} aria-label={t(["Rotate right","Putar kanan"])}>⟳</button>
   <button onClick={()=>scale(1.2)} aria-label={t(["Zoom in","Perbesar"])}>+</button><button onClick={()=>scale(1/1.2)} aria-label={t(["Zoom out","Perkecil"])}>−</button>
   <button aria-pressed={step>=0} onClick={()=>setStep(step<0?0:-1)}>{t(st.trace[0])}</button>
   {st.layers.map((l,j)=><button key={j} aria-pressed={layer===j} onClick={()=>setL(layer===j?-1:j)}>{t(l)}</button>)}
   <button aria-pressed={wire} onClick={()=>setW(!wire)}>{t(["Wireframe","Kerangka"] )}</button>
   <label><span>{t(["Explode","Urai"])} <output>{Math.round(n*100)}%</output></span><input type="range" min="0" max="1" step=".01" value={n} onChange={e=>{x.current=+e.target.value;setN(x.current)}}/></label>
   <button onClick={reset}>{t(["Reset","Atur ulang"])}</button><button ref={expand} aria-pressed={big} onClick={()=>setBig(!big)}>{big?t(["Close","Tutup"]):t(["Expand","Perbesar layar"])}</button>
  </div></div>;
}
