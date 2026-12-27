import {caps} from "../../../lib/content";
import {Capability} from "../../../components/Corporate";
import {disciplines} from "../../../lib/corporate";
export const dynamicParams=false;
export function generateStaticParams(){return disciplines.map(x=>({slug:x.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){return <Capability slug={(await params).slug}/>}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const i=disciplines.findIndex(x=>x.slug===slug);return {title:i>=0?caps[i].name[0]+" | ARKANA":"Capabilities | ARKANA",description:i>=0?caps[i].out[0]:undefined}}
