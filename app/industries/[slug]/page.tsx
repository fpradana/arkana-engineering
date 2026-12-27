import {Sector} from "../../../components/Corporate";
import {sectors} from "../../../lib/corporate";
export const dynamicParams=false;
export function generateStaticParams(){return sectors.map(x=>({slug:x.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){return <Sector slug={(await params).slug}/>}
