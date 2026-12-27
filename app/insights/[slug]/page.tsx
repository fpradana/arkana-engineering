import {notFound} from "next/navigation";
import {insights} from "../../../lib/insights";
import {InsightArticle} from "../../../components/Insights";
export function generateStaticParams(){return insights.map(({slug})=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const a=insights.find(x=>x.slug===slug);return {title:a?a.title[0]+" | ARKANA":"Insights | ARKANA",description:a?.deck[0]}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const a=insights.find(x=>x.slug===slug);if(!a)notFound();return <InsightArticle article={a}/>}
