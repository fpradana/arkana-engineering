"use client";
import {useFrame} from "@react-three/fiber";
import {MutableRefObject,useEffect,useMemo,useRef} from "react";
import * as THREE from "three";
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";
type G=THREE.BufferGeometry;type P=[number,number,number];
const put=(g:G,x=0,y=0,z=0)=>(g.index?g.toNonIndexed():g).translate(x,y,z);
const B=(w:number,h:number,d:number,x:number,y:number,z:number)=>put(new THREE.BoxGeometry(w,h,d),x,y,z);
const C=(r:number,h:number,x:number,y:number,z:number,top=r,n=20)=>put(new THREE.CylinderGeometry(top,r,h,n),x,y,z);
// strut or pipe between two points
const S=(a:P,b:P,r=.04,n=6)=>{const u=new THREE.Vector3(...a),v=new THREE.Vector3(...b),d=v.clone().sub(u),g=new THREE.CylinderGeometry(r,r,d.length(),n);
 g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()));u.add(v).multiplyScalar(.5);return put(g,u.x,u.y,u.z)};
const path=(p:P[],r:number)=>p.slice(1).flatMap((q,i)=>[S(p[i],q,r,12),put(new THREE.SphereGeometry(r*1.15,10,8),...q)]);
// side profile [z,y] extruded along x
const X=(p:number[][],len:number,x=0)=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape(p.map(([a,b])=>new THREE.Vector2(-a,b))),{depth:len,bevelEnabled:false});g.translate(0,0,-len/2);g.rotateY(Math.PI/2);return put(g,x)};
const ring=(r:number,h:number,x:number,y:number,z:number,w=.14)=>put(new THREE.LatheGeometry([[r-w,0],[r,0],[r,h],[r-w,h],[r-w,0]].map(([a,b])=>new THREE.Vector2(a,b)),40),x,y,z);
const rail=(x0:number,x1:number,y:number,z:number)=>[S([x0,y+.35,z],[x1,y+.35,z],.025),...Array.from({length:Math.ceil((x1-x0)/.6)+1},(_,i)=>{const x=Math.min(x1,x0+i*.6);return S([x,y,z],[x,y+.35,z],.02)})];
const R=(n:number,f:(i:number)=>G|G[])=>Array.from({length:n},(_,i)=>f(i)).flat();
const rock=(x:number,y:number,z:number,r:number,i:number)=>{const g=new THREE.DodecahedronGeometry(r);g.rotateX(i*1.7);g.rotateY(i*2.3);return put(g,x,y,z)};
const mats={concrete:["#aaa59b",.9,0,1],dark:["#32383d",.85,.1,1],steel:["#8b959c",.35,.75,1],white:["#dfe3e0",.6,.1,1],amber:["#c98a3c",.45,.5,1],glass:["#6f98ab",.1,.6,.38],water:["#2e7187",.12,.3,.72],earth:["#66594a",1,0,1],green:["#557052",1,0,1],solar:["#1d3557",.25,.7,1]} as const;
// id, layer, explode lift, material, geometry
type Part=[string,number,number,keyof typeof mats,()=>G[]];
const Y=-2;
const models:Part[][]=[[],
[["slab",0,0,"concrete",()=>[B(11,.2,7,0,Y,0)]],
 ["routes",0,.35,"white",()=>[...R(12,i=>B(.5,.02,.06,-5+i*.9,Y+.12,2.55)),...R(2,i=>B(10.6,.02,.05,0,Y+.12,-2.2-i*.55))]],
 ["docks",0,.8,"amber",()=>R(5,i=>{const x=-4+i*2;return [B(1.1,1,.08,x,Y+.8,1.7),B(1.3,.12,.5,x,Y+.3,1.95),...(i%2?[]:[B(.9,.8,1.5,x,Y+.85,3),C(.18,1,0,0,0).rotateZ(Math.PI/2).translate(x,Y+.3,3.5)])]})],
 ["frame",1,1.5,"steel",()=>[...R(6,i=>{const x=-5+i*2;return [B(.14,2.4,.2,x,Y+1.3,-1.7),B(.14,2.4,.2,x,Y+1.3,1.7)]}),...[-1.7,1.7].flatMap(z=>[S([-5,Y+2.5,z],[5,Y+2.5,z],.06),...[-5,3].flatMap(x=>[S([x,Y,z],[x+2,Y+2.5,z]),S([x+2,Y,z],[x,Y+2.5,z])])])]],
 ["trusses",2,2.7,"white",()=>R(6,i=>{const x=-5+i*2,h=(z:number)=>Y+3.35-Math.abs(z)*.2;return [S([x,Y+2.5,-1.7],[x,Y+2.5,1.7],.05),S([x,Y+3.01,-1.7],[x,h(0),0],.05),S([x,h(0),0],[x,Y+3.01,1.7],.05),...R(8,j=>{const a=-1.7+j*.425,b=a+.425,t=j%2?a:b,q=j%2?b:a;return [S([x,h(t),t],[x,Y+2.5,q],.028),S([x,Y+2.5,q],[x,h(q),q],.02)]})]})],
 ["roof",2,4,"dark",()=>R(5,i=>{const x=-4+i*2;return [-1,1].flatMap(k=>[B(1.65,.05,1.82,0,0,0).rotateX(k*.197).translate(x,Y+3.22,k*.88),S([x-1,Y+3.05,k*1.7],[x+1,Y+3.05,k*1.7],.035)])})]],
[["base",0,0,"concrete",()=>[B(11,.25,7,0,Y,0)]],
 ["basins",1,.8,"concrete",()=>[...[-1.6,0,1.6].map(z=>B(3.6,.8,.14,-3.2,Y+.5,z)),...[-5,-1.4].map(x=>B(.14,.8,3.34,x,Y+.5,0)),...R(5,i=>B(.08,.7,1.25,-4.4+i*.6,Y+.45,(i%2?-1:1)*.95)),...R(5,i=>B(.08,.7,1.25,-4.4+i*.6,Y+.45,(i%2?1:-1)*.6))]],
 ["clarifiers",1,.8,"concrete",()=>[-1.6,1.6].flatMap(z=>[ring(1.35,.85,.6,Y+.1,z),C(.18,1.1,.6,Y+.6,z)])],
 ["water",1,1.5,"water",()=>[B(3.45,.04,3.05,-3.2,Y+.68,0),...[-1.6,1.6].map(z=>C(1.2,.04,.6,Y+.62,z,1.2,40))]],
 ["tanks",1,1.2,"white",()=>[-1.5,1.5].flatMap(z=>[C(1,1.7,4,Y+1,z,1,32),C(1.02,.4,4,Y+2.05,z,.1,32),ring(1.05,.08,4,Y+1.2,z)])],
 ["intake",2,2.4,"amber",()=>[...path([[-5.5,Y+.35,2.6],[-1,Y+.35,2.6],[2.4,Y+.35,2.6],[2.4,Y+.35,0]],.16),...[-3.2,.6].flatMap(x=>path([[x,Y+.35,2.6],[x,Y+1.1,2.6],[x,Y+1.1,1.5]],.09)),...[-1.5,1.5].flatMap(z=>path([[2.4,Y+.35,0],[2.4,Y+.35,z],[3.2,Y+.35,z]],.13)),...R(4,i=>C(.26,.1,-4.5+i*1.9,Y+.35,2.6))]],
 ["walkways",2,3.2,"steel",()=>[B(3.8,.08,.4,-3.2,Y+1,0),...rail(-5,-1.4,Y+1,.2),...[-1.6,1.6].flatMap(z=>[B(2.8,.08,.32,.6,Y+1.15,z),...rail(-.8,2,Y+1.15,z+.16)])]]],
[["podium",0,0,"concrete",()=>[B(5,.25,4.4,0,Y,0),B(4,.7,3.4,0,Y+.45,0),B(1.8,.08,1,0,Y+.6,2.1)]],
 ["core",1,.2,"dark",()=>[B(.9,7,.9,0,Y+4.3,0),B(.6,.5,.6,0,Y+8,0)]],
 ["plates",1,1,"white",()=>R(13,i=>put(new THREE.CylinderGeometry(1.75,1.75,.07,8).rotateY(Math.PI/8),0,Y+1.2+i*.5,0))],
 ["columns",1,.5,"steel",()=>R(8,i=>{const a=i*Math.PI/4+Math.PI/8;return C(.06,6.2,Math.sin(a)*1.55,Y+4.1,Math.cos(a)*1.55)})],
 ["facade",2,2.2,"glass",()=>[put(new THREE.CylinderGeometry(1.82,1.82,6.2,8,1,true).rotateY(Math.PI/8),0,Y+4.2,0),...R(40,i=>{const a=i*Math.PI/20;return B(.035,6.6,.16,0,0,0).translate(0,0,1.88).rotateY(a).translate(0,Y+4.4,0)}),ring(2,.15,0,Y+7.6,0,.08)]],
 ["services",2,1.6,"amber",()=>[-.62,.62].flatMap(x=>[...path([[x,Y+.8,-.2],[x,Y+7.6,-.2],[x*.4,Y+7.6,-.2]],.09),S([x,Y+.8,.25],[x,Y+7.3,.25],.05)])]],
[["pads",0,0,"concrete",()=>[B(11.4,.15,7.4,0,Y-.05,0),...rail(-5.6,5.6,Y,3.6),...rail(-5.6,5.6,Y,-3.6)]],
 ["corridor",0,.3,"dark",()=>[B(11,.04,1.3,0,Y+.05,0)]],
 ["solar",1,1,"solar",()=>R(4,i=>R(3,j=>[B(1.4,.04,.55,0,0,0).rotateX(.45).translate(-4.6+j*1.55,Y+.45,.95+i*.68)]))],
 ["battery",1,1,"white",()=>R(4,i=>{const x=1+i*1.25;return [B(.85,.85,2,x,Y+.55,2.1),B(.7,.12,.5,x,Y+1.05,1.6),...R(5,j=>B(.9,.65,.05,x,Y+.55,1.3+j*.4))]})],
 ["transformers",1,1.4,"steel",()=>R(3,i=>{const x=-4+i*1.9;return [B(.8,.9,1,x,Y+.55,-2.2),...R(5,j=>[B(.3,.65,.05,x-.55,Y+.5,-2.6+j*.2),B(.3,.65,.05,x+.55,Y+.5,-2.6+j*.2)]),...[-.25,0,.25].map(d=>C(.07,.5,x+d,Y+1.25,-2.2,.03))]})],
 ["rack",2,2.3,"amber",()=>[...R(8,i=>[-.45,.45].map(z=>B(.1,1.5,.1,-4.9+i*1.4,Y+.8,z))),...R(8,i=>B(.12,.1,1,-4.9+i*1.4,Y+1.55,0)),...[-.3,0,.3].flatMap(z=>path([[-4.9,Y+1.7,z],[4.9,Y+1.7,z]],.08))]],
 ["cables",2,3,"green",()=>[...path([[-3,Y+.15,.8],[-3,Y+.15,-.9],[1,Y+.15,-.9],[1,Y+.15,.9]],.07),...[-4,-2.1,-.2].flatMap(x=>path([[x,Y+.15,-1.6],[x,Y+.15,-.9]],.05)),...path([[1,Y+.15,-.9],[4,Y+.15,-.9],[4,Y+1.8,-2.6]],.07),C(.08,2.2,4,Y+1.1,-2.6)]]],
[["terrain",0,0,"earth",()=>[X([[-3.6,-.7],[3.6,-.7],[3.6,-.4],[.8,-.15],[-.2,1],[-3.6,1]].map(([z,y])=>[z,y+Y]),10)]],
 ["sea",0,.8,"water",()=>[X([[.45,.22],[3.6,.22],[3.6,-.4],[.8,-.15]].map(([z,y])=>[z,y+Y]),10)]],
 ["breakwater",1,1,"dark",()=>R(70,i=>rock(-4.8+(i%24)*.42,Y-.15+Math.floor(i/24)*.24,2.8+((i%2)-.5)*(.6-Math.floor(i/24)*.2),.27,i))],
 ["armour",1,1.7,"concrete",()=>R(96,i=>{const k=Math.floor(i/32);return rock(-4.85+(i%32)*.31+(k%2)*.1,Y+.05+k*.28,.75-k*.29,.21,i)})],
 ["wall",1,2.5,"white",()=>[X([[.05,.8],[-.35,.8],[-.35,1.35],[.1,1.55],[-.05,1.3]].map(([z,y])=>[z,y+Y]),10)]],
 ["promenade",2,3.3,"amber",()=>[B(10,.1,1.3,0,Y+1.1,-1),...rail(-5,5,Y+1.15,-.4),...R(5,i=>B(1.2,.1,.22,2.5,Y+1.05-i*.17,-.2+i*.22))]],
 ["planting",2,3.8,"green",()=>R(22,i=>{const x=-4.8+i*.45,z=-2.3-(i%3)*.45;return [C(.04,.5,x,Y+1.25,z),rock(x,Y+1.65,z,.2+(i%4)*.04,i)]})]]];
// azimuth, elevation, width to frame, minimum distance, target y
const cam=[[0,0,0,0,0],[.65,.45,24,20,0],[.5,.65,24,20,-1],[.6,.25,13,28,2],[-.6,.65,25,21,-1],[1.15,.35,21,19,-1]];
export default function Model({kind,x,layer,wire,pick,onPick,tag}:{kind:number,x:MutableRefObject<number>,layer:number,wire:boolean,pick?:string,onPick?:(s:string)=>void,tag?:MutableRefObject<HTMLElement|null>}){
 const g=useRef<THREE.Group>(null),center=useMemo(()=>new THREE.Vector3(),[]);
 const parts=useMemo(()=>models[kind].map(([id,l,lift,m,f])=>{const geo=mergeGeometries(f())!;geo.computeBoundingBox();return {id,l,lift,m,geo}}),[kind]);
 useEffect(()=>()=>parts.forEach(p=>p.geo.dispose()),[parts]);
 useFrame(({camera,size,clock},d)=>{const [az,el,w,min,ty]=cam[kind],aspect=size.width/size.height,dist=Math.max(min,w/aspect)*(1+.15*x.current),t=ty+x.current*1.4;
  camera.position.set(Math.sin(az)*Math.cos(el)*dist,t+Math.sin(el)*dist,Math.cos(az)*Math.cos(el)*dist);camera.lookAt(0,t,0);
  g.current!.children.forEach((c,i)=>{const p=parts[i];c.position.y=THREE.MathUtils.damp(c.position.y,p.lift*x.current+(p.id==="sea"?Math.sin(clock.elapsedTime*1.4)*.025:0),6,d)});
  const i=parts.findIndex(p=>p.id===pick),el2=tag?.current;
  if(el2){if(i<0)el2.hidden=true;else{const c=g.current!.children[i];parts[i].geo.boundingBox!.getCenter(center);c.localToWorld(center).project(camera);el2.hidden=false;el2.style.left=(center.x+1)*50+"%";el2.style.top=(1-center.y)*50+"%"}}});
 return <group ref={g}>{parts.map(p=>{const [color,rough,metal,op]=mats[p.m],on=pick===p.id,ghost=!on&&((layer>=0&&layer!==p.l)||!!pick),o=ghost?.14:op;
  return <mesh key={p.id} geometry={p.geo} castShadow={o===1} receiveShadow onClick={e=>{if(e.delta>5)return;e.stopPropagation();onPick?.(p.id)}}>
   <meshStandardMaterial key={String(o<1)} color={on?"#D6FA38":color} emissive={on?"#3d4a00":"#000000"} roughness={rough} metalness={metal} transparent={o<1} opacity={o} depthWrite={o===1} wireframe={wire} side={THREE.DoubleSide}/></mesh>})}</group>;
}
