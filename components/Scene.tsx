"use client";
import {Canvas,useFrame} from "@react-three/fiber";
import {useRef,useState,useEffect,MutableRefObject,ReactNode,Component} from "react";
import * as THREE from "three";
import Viaduct from "./Viaduct";
import Model from "./Model";
import Art from "./Art";
class SceneBoundary extends Component<{children:ReactNode;kind:number},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}};render(){return this.state.failed?<div className="scene-fallback"><Art kind={this.props.kind}/><small>3D unavailable / Visualisasi 3D tidak tersedia</small></div>:this.props.children}}
function Turn({rot,zoom,children}:{rot?:MutableRefObject<number>,zoom?:MutableRefObject<number>,children:ReactNode}){
 const g=useRef<THREE.Group>(null);useFrame(({camera},d)=>{const z=THREE.MathUtils.damp(camera.zoom,zoom?.current??1,8,d);if(Math.abs(z-camera.zoom)>1e-4){camera.zoom=z;camera.updateProjectionMatrix()}g.current!.rotation.y=THREE.MathUtils.damp(g.current!.rotation.y,rot?.current??0,8,d)});return <group ref={g}>{children}</group>;
}
export default function Scene(p:{kind?:number,x:MutableRefObject<number>,layer?:number,wire?:boolean,cine?:boolean,pick?:string,onPick?:(s:string)=>void,rot?:MutableRefObject<number>,zoom?:MutableRefObject<number>,tag?:MutableRefObject<HTMLElement|null>}){
 const k=p.kind??0;
 const [el,setEl]=useState<HTMLElement|null>(null),[live,setLive]=useState(true),[compact,setCompact]=useState(false);
 useEffect(()=>{const m=matchMedia('(max-width:700px)');const sync=()=>setCompact(m.matches);sync();m.addEventListener('change',sync);return()=>m.removeEventListener('change',sync)},[]);
 useEffect(()=>{if(!el)return;let seen=true;const f=()=>setLive(seen&&!document.hidden);const o=new IntersectionObserver(([e])=>{seen=e.isIntersecting;f()});o.observe(el);document.addEventListener("visibilitychange",f);return()=>{o.disconnect();document.removeEventListener("visibilitychange",f)}},[el]);
 return <SceneBoundary key={k} kind={k}><Canvas frameloop={live?"always":"never"} onCreated={s=>setEl(s.gl.domElement)} shadows dpr={[1,compact?1:1.25]} camera={{fov:32,position:[14,5,15]}} fallback={<Art kind={k}/>}>
  <hemisphereLight args={["#dfe8ee","#15181a",.9]}/>
  <directionalLight position={[7,12,6]} intensity={2.8} color="#fff1dc" castShadow shadow-mapSize={compact?[512,512]:[1024,1024]} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12}/>
  <directionalLight position={[-8,3,-9]} intensity={1.6} color="#9fc4ff"/>
  <mesh rotation-x={-Math.PI/2} position-y={k?-2.16:-3.8} receiveShadow><planeGeometry args={[60,60]}/><shadowMaterial opacity={.45}/></mesh>
  <gridHelper args={[60,60,"#3a4046","#24282C"]} position={[0,k?-2.17:-3.81,0]}/>
  <Turn rot={p.rot} zoom={p.zoom}>{k===0?<Viaduct x={p.x} cine={p.cine} layer={p.layer??-1} wire={!!p.wire} pick={p.pick} onPick={p.onPick}/>:<Model kind={k} x={p.x} layer={p.layer??-1} wire={!!p.wire} pick={p.pick} onPick={p.onPick} tag={p.tag}/>}</Turn>
 </Canvas></SceneBoundary>;
}
