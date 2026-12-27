import Study from "../../../components/Study";
import {projects} from "../../../lib/content";
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){return <Study slug={(await params).slug}/>}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(x=>x.slug===slug);return {title:p?p.name+" | ARKANA":"Projects | ARKANA",description:p?.problem[0]}}
