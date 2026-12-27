"use client";
import Link from "next/link";
import {useT} from "../components/Shell";
export default function NotFound(){
 const t=useT();
 return <main><section className="light"><small>ARKANA / 404</small><h1>{t(["Outside the drawing.","Di luar gambar."])}</h1><p>{t(["This page could not be found. Return to the site or explore our fictional engineering studies.","Halaman ini tidak ditemukan. Kembali ke beranda atau jelajahi studi rekayasa fiktif kami."])}</p><p><Link className="action" href="/">{t(["Return home","Kembali ke beranda"])}</Link></p><p><Link href="/projects">{t(["Explore studies","Jelajahi studi"])}</Link></p></section></main>
}
