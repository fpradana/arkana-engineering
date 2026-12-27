import {Capability} from "../../../components/Corporate";
import {disciplines} from "../../../lib/corporate";
export const dynamicParams=false;
export function generateStaticParams(){return disciplines.map(x=>({slug:x.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){return <Capability slug={(await params).slug}/>}
