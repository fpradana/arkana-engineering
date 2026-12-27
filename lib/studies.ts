import {info} from "./viaduct-info";
type T=[string,string];
type S={layers:T[],trace:[T,string[]],parts:Record<string,[T,T]>};
// part: id | label | label ID | note | note ID
const s=(l:string,trace:T,order:string,rows:string):S=>({layers:l.split(",").map(x=>x.split("/") as T),trace:[trace,order.split(" ")],
 parts:Object.fromEntries(rows.split("\n").map(r=>{const [k,a,b,c,d]=r.split("|");return [k,[[a,b],[c,d]]]}))});
const v=s("Foundations/Fondasi,Substructure/Struktur bawah,Superstructure/Struktur atas",["Trace load path","Telusuri jalur beban"],"road deck girders bearings caps columns foundations",
 ["road|Carriageway|Jalur jalan","rails|Parapet rail|Pagar tepi","deck|Deck segments|Segmen dek","girders|I-girders|Gelagar I","bearings|Bearings|Perletakan","caps|Pier caps|Kepala pilar","columns|Columns|Kolom","foundations|Foundations|Fondasi"].join("\n"));
for(const k in v.parts)v.parts[k][1]=info[k];
export const studies:S[]=[v,
s("Ground works/Lantai,Frame/Rangka,Roof/Atap",["Trace roof load path","Telusuri beban atap"],"roof trusses frame slab",
`slab|Floor slab|Pelat lantai|Ground-bearing slab for racking and forklift loads.|Pelat di atas tanah untuk beban rak dan forklift.
routes|Circulation routes|Jalur sirkulasi|Truck lane and marked staff walkway stay separate.|Jalur truk dan jalur staf dipisah.
docks|Loading bays|Dermaga muat|Raised dock doors with trailers backed in.|Pintu dok tinggi dengan trailer menempel.
frame|Portal frame and bracing|Portal dan bresing|Columns, eaves beams and cross bracing resist sway.|Kolom, balok tepi, dan bresing menahan goyangan.
trusses|Warren trusses|Rangka Warren|Chords and diagonals span the open floor.|Batang tepi dan diagonal membentang di lantai lapang.
roof|Purlins and roof sheets|Gording dan atap|Pitched sheets with rooflight gaps.|Atap miring dengan celah lampu alami.`),
s("Civil/Sipil,Process units/Unit proses,Piping and access/Pipa dan akses",["Trace process flow","Telusuri alur proses"],"intake basins clarifiers tanks",
`base|Site slab|Pelat tapak|Common platform for hydraulic structures.|Landasan bersama struktur hidraulik.
basins|Flocculation basins|Kolam flokulasi|Baffled channels give particles time to combine.|Saluran bersekat memberi waktu partikel menggumpal.
clarifiers|Clarifiers|Kolam pengendap|Circular tanks settle flocs under a rotating bridge.|Tangki bundar mengendapkan flok di bawah jembatan putar.
water|Free water surface|Muka air|Levels follow the hydraulic gradient.|Elevasi air mengikuti gradien hidraulik.
tanks|Clearwell tanks|Tangki air bersih|Hold treated water before distribution.|Menampung air olahan sebelum distribusi.
intake|Process mains|Pipa proses|Header and branches connect each stage.|Pipa induk dan cabang menghubungkan tiap tahap.
walkways|Access walkways|Jalan akses|Guarded galleries for sampling and upkeep.|Galeri berpagar untuk sampel dan perawatan.`),
s("Podium/Podium,Structure/Struktur,Envelope and services/Selubung dan utilitas",["Trace gravity load path","Telusuri beban gravitasi"],"plates columns core podium",
`podium|Podium|Podium|Lobby level and entry canopy over the raft.|Lantai lobi dan kanopi di atas fondasi rakit.
core|Shear core|Inti geser|Walls resist lateral load and enclose lifts and stairs.|Dinding menahan beban lateral, memuat lift dan tangga.
plates|Floor plates|Pelat lantai|Chamfered slabs span from core to perimeter.|Pelat bersudut membentang dari inti ke tepi.
columns|Perimeter columns|Kolom tepi|Carry gravity load at the slab edge.|Memikul beban gravitasi di tepi pelat.
facade|Curtain wall and fins|Dinding tirai dan sirip|Glazing with vertical shading fins and crown.|Kaca dengan sirip peneduh dan mahkota.
services|Vertical risers|Riser vertikal|Ducts and pipes rise beside the core to roof plant.|Saluran dan pipa naik di samping inti ke atap.`),
s("Site/Tapak,Equipment/Peralatan,Networks/Jaringan",["Trace power route","Telusuri rute daya"],"solar cables battery transformers",
`pads|Compound pads and fences|Pelataran dan pagar|Fenced zones separate hazards.|Zona berpagar memisahkan bahaya.
solar|PV array|Panel surya|Tilted rows with maintenance gaps.|Baris miring dengan celah perawatan.
battery|Storage containers|Kontainer baterai|Spaced for fire separation and access.|Berjarak untuk pemisahan api dan akses.
transformers|Step-up transformers|Trafo penaik|Radiator fins and bushings in a bunded bay.|Sirip radiator dan bushing di ceruk penampung.
rack|Utility pipe rack|Rak utilitas|Elevated spine carries services over the corridor.|Koridor tinggi membawa utilitas.
cables|Cable network|Jaringan kabel|Routes link generation, storage and export.|Rute menghubungkan pembangkit, simpanan, dan ekspor.
corridor|Maintenance corridor|Koridor perawatan|Clear vehicle route between compounds.|Jalur kendaraan bebas antar pelataran.`),
s("Ground/Tanah,Protection/Proteksi,Public realm/Ruang publik",["Trace wave attenuation","Telusuri redaman gelombang"],"sea breakwater armour wall promenade",
`terrain|Coastal section|Penampang pesisir|Seabed, beach and backland in one cut.|Dasar laut, pantai, dan daratan dalam satu potongan.
sea|Sea water|Air laut|Design water level against the slope.|Muka air rencana pada lereng.
breakwater|Offshore breakwater|Pemecah gelombang|Breaks large waves before the shore.|Memecah gelombang besar sebelum pantai.
armour|Rock revetment|Revetmen batu|Porous armour absorbs run-up.|Lapisan berpori menyerap limpasan.
wall|Recurved seawall|Tembok laut lengkung|Curved face turns overtopping back.|Muka lengkung memantulkan limpasan.
promenade|Promenade and steps|Promenade dan tangga|Raised walk, rail and beach access.|Jalur tinggi, pagar, dan akses pantai.
planting|Coastal planting|Vegetasi pesisir|Buffer that holds soil and gives shade.|Penyangga penahan tanah dan peneduh.`)];
