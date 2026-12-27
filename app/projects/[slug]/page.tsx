import Study from "../../../components/Study";
import {projects} from "../../../lib/content";
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){return <Study slug={(await params).slug}/>}
