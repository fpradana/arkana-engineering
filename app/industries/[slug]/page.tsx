import {Sector} from "../../../components/Corporate";
import {sectors} from "../../../lib/corporate";
export const dynamicParams=false;
export function generateStaticParams(){return sectors.map(x=>({slug:x.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){return <Sector slug={(await params).slug}/>}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const sector=sectors.find(x=>x.slug===slug);return {title:sector?sector.name[0]+" | ARKANA":"Industries | ARKANA"}}
