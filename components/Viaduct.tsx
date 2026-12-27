"use client";
import {useFrame} from "@react-three/fiber";
import {MutableRefObject,useRef} from "react";
import * as THREE from "three";
const {smoothstep:ss,lerp,damp}=THREE.MathUtils;
function extrude(pts:number[][],depth:number){
 const s=new THREE.Shape(pts.map(([a,b])=>new THREE.Vector2(a,b)));
 const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:1});
 g.translate(0,0,-depth/2);g.rotateY(Math.PI/2);return g;
}
const box=(x:number,y:number,z:number)=>new THREE.BoxGeometry(x,y,z);
const rect=(w:number,h:number,c=.08)=>[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c],[-w/2,-h/2+c]];
const beam=extrude([[-.2,-.22],[.2,-.22],[.2,-.13],[.05,-.09],[.05,.11],[.26,.16],[.26,.22],[-.26,.22],[-.26,.16],[-.05,.11],[-.05,-.09],[-.2,-.13]],3.85);
const cap=extrude([[-.8,-.22],[.8,-.22],[1.45,.08],[1.45,.22],[-1.45,.22],[-1.45,.08]],.65);
const slab=extrude([[-1.7,-.02],[-1.2,-.11],[1.2,-.11],[1.7,-.02],[1.7,.11],[-1.7,.11]],3.9);
const column=new THREE.CylinderGeometry(.24,.3,2.1,24),pad=new THREE.CylinderGeometry(.15,.15,.12,16);
const noise=new THREE.DataTexture(new Uint8Array(64*64*4).map((_,i)=>150+((i*7919)%97)),64,64);
noise.wrapS=noise.wrapT=THREE.RepeatWrapping;noise.needsUpdate=true;
type M="concrete"|"asphalt"|"steel"|"paint";
const mats={concrete:["#b8b2a7",.9,0],asphalt:["#1d2023",.95,0],steel:["#8B9297",.35,.75],paint:["#E9EBE8",.6,0]} as const;
type Item=[THREE.BufferGeometry,M,number,number,number];
const spans=[-4,0,4],piers=[-6,-2,2,6];
// id, layer, lift, start, items[geometry, material, x, y, z]
const groups:[string,number,number,number,Item[]][]=[
 ["road",2,3.6,0,spans.flatMap(x=>[[box(3.9,.05,2.9),"asphalt",x,.98,0],...[-1.2,0,1.2].map(d=>[box(.6,.012,.07),"paint",x+d,1.01,0]),...[-1.32,1.32].map(z=>[box(3.9,.012,.05),"paint",x,1.01,z])] as Item[])],
 ["rails",2,4.4,0,spans.flatMap(x=>[-1.6,1.6].flatMap(z=>[[box(3.9,.06,.06),"steel",x,1.35,z],...[-1.8,-.9,0,.9,1.8].map(d=>[box(.06,.4,.06),"steel",x+d,1.15,z])] as Item[]))],
 ["deck",2,2.7,.1,spans.map(x=>[slab,"concrete",x,.84,0] as Item)],
 ["girders",1,1.6,.25,spans.flatMap(x=>[...[-1.05,-.35,.35,1.05].map(z=>[beam,"concrete",x,.5,z]),...[-1.6,0,1.6].map(d=>[box(.14,.26,2.1),"concrete",x+d,.5,0])] as Item[])],
 ["bearings",1,.95,.35,piers.flatMap(x=>[-1.05,-.35,.35,1.05].map(z=>[pad,"steel",x,.18,z] as Item))],
 ["caps",1,.35,.45,piers.map(x=>[cap,"concrete",x,-.1,0] as Item)],
 ["columns",1,0,0,piers.flatMap(x=>[-.65,.65].map(z=>[column,"concrete",x,-1.35,z] as Item))],
 ["foundations",0,-1.1,.55,piers.map(x=>[extrude(rect(2.4,.45),1.3),"concrete",x,-2.62,0] as Item)]];
const keys=[[.75,.24],[.3,.12],[.85,.3],[1.1,.18],[.6,.45]];
export default function Viaduct({x,cine,layer,wire,pick,onPick}:{x:MutableRefObject<number>,cine?:boolean,layer:number,wire:boolean,pick?:string,onPick?:(s:string)=>void}){
 const g=useRef<THREE.Group>(null),cur=useRef(0);
 useFrame(({camera,size},d)=>{
  cur.current=damp(cur.current,x.current,5,Math.min(d,.05));const p=cur.current;
  const e=cine?ss(p,.34,.62)-ss(p,.82,.98):p;
  g.current!.children.forEach((c,i)=>{const [,,lift,start]=groups[i];c.position.y=lift*ss(e,start,Math.min(1,start+.45))});
  const k=cine?p*4:0,i=Math.min(3,Math.floor(k)),f=ss(k-i,0,1);
  const az=lerp(keys[i][0],keys[i+1][0],f),el=lerp(keys[i][1],keys[i+1][1],f);
  const aspect=size.width/size.height,dist=Math.max(19,23/aspect)*(1+.08*e);
  const ty=-.6+1.3*e;
  camera.position.set(Math.sin(az)*Math.cos(el)*dist,ty+Math.sin(el)*dist,Math.cos(az)*Math.cos(el)*dist);camera.lookAt(0,ty,0);
 });
 return <group ref={g}>{groups.map(([id,l,, ,items])=><group key={id}>{items.map(([geo,m,px,py,pz],j)=>{const on=pick===id||layer===l,[color,rough,metal]=mats[m];
  return <mesh key={j} geometry={geo} position={[px,py,pz]} castShadow receiveShadow onClick={onPick&&(ev=>{ev.stopPropagation();onPick(id)})}>
   <meshStandardMaterial color={on?"#D6FA38":color} roughness={rough} metalness={metal} wireframe={wire} bumpMap={m==="concrete"?noise:null} bumpScale={.6}/></mesh>})}</group>)}</group>;
}
