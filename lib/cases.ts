import type {T} from "./content";
export const heads:Record<string,T>={context:["Engineering context","Konteks rekayasa"],problem:["Client problem","Masalah klien"],goals:["Design objectives","Tujuan desain"],system:["System architecture","Arsitektur sistem"],explore:["Engineering Explorer","Penjelajah rekayasa"],diagram:["Technical study","Studi teknis"],decisions:["Design decisions","Keputusan desain"],options:["Alternatives and trade-offs","Alternatif dan kompromi"],build:["Construction","Konstruksi"],operate:["Operations and maintenance","Operasi dan perawatan"],safety:["Safety and environment","Keselamatan dan lingkungan"],related:["Related work","Studi terkait"]};
export type Case=Record<string,T>;
// key|English|Indonesian ; list items split by "; "
const c=(s:string)=>Object.fromEntries(s.split("\n").map(r=>{const [k,a,b]=r.split("|");return [k,[a,b]]})) as Case;
export const cases:Case[]=[
c(`intro|A crossing is only as calm as the corridor beneath it stays.|Sebuah lintasan dinilai dari seberapa tenang koridor di bawahnya tetap berjalan.
context|An elevated road over a route that cannot simply close. Pier positions are dictated by what already moves below.|Jalan layang di atas rute yang tidak bisa begitu saja ditutup. Letak pilar ditentukan oleh lalu lintas di bawahnya.
problem|The imagined owner needs new capacity without weeks of full closures.|Pemilik fiktif memerlukan kapasitas baru tanpa penutupan total berminggu-minggu.
goals|Short lifting windows; One legible load path; Replaceable bearings|Jendela angkat singkat; Jalur beban yang jelas; Perletakan yang bisa diganti
system|Wheel loads pass from deck to I-girders, through bearings into pier caps, paired columns and foundations.|Beban roda mengalir dari dek ke gelagar I, lewat perletakan ke kepala pilar, kolom ganda, lalu fondasi.
decisions|Repeat one span module; Separate girders from caps with bearings; Pair columns for transverse stability|Mengulang satu modul bentang; Memisahkan gelagar dan kepala pilar dengan perletakan; Memasangkan kolom untuk stabilitas melintang
options|A continuous cast box girder would have fewer joints but more falsework over traffic. Precast girders were preferred for staging.|Gelagar boks menerus mengurangi sambungan tetapi butuh perancah di atas lalu lintas. Gelagar pracetak dipilih demi pentahapan.
build|Build foundations and piers beside the corridor, then place girders span by span in night closures.|Bangun fondasi dan pilar di tepi koridor, lalu pasang gelagar per bentang saat penutupan malam.
operate|Inspect bearings and expansion joints from pier caps; plan jacking points before they are needed.|Periksa perletakan dan sambungan muai dari kepala pilar; rencanakan titik dongkrak sejak awal.
safety|Control lifting exclusion zones, night noise and deck drainage away from the corridor.|Kendalikan zona larangan saat pengangkatan, kebisingan malam, dan drainase dek menjauhi koridor.`),
c(`intro|The building is a machine for turning trucks around.|Gedung ini adalah mesin untuk memutar balik truk.
context|A distribution shed where the yard matters as much as the floor inside it.|Gudang distribusi di mana halaman truk sama pentingnya dengan lantai di dalamnya.
problem|The imagined operator wants clear storage space now and room to grow without stopping dispatch.|Operator fiktif menginginkan ruang simpan lapang dan bisa berkembang tanpa menghentikan pengiriman.
goals|Column-light floor; Separated truck and staff routes; Bay-by-bay expansion|Lantai minim kolom; Jalur truk dan staf terpisah; Ekspansi per modul
system|Pitched roof sheets sit on purlins, trusses and braced portal columns above a heavy-duty slab.|Atap miring bertumpu pada gording, rangka, dan portal berbresing di atas pelat beban berat.
decisions|Trussed roof for span; Docks on one face; Repeating structural bay|Atap rangka untuk bentang; Dok pada satu sisi; Modul struktur berulang
options|Internal columns would make lighter members but fix the aisle layout. Portal steel was weighed against precast, which extends less easily.|Kolom tengah memberi batang lebih ringan tetapi mengunci tata lorong. Baja portal dibandingkan pracetak yang lebih sulit diperluas.
build|Cast the slab in planned panels and erect braced end bays first to stabilise the frame.|Cor pelat per panel dan dirikan modul ujung berbresing lebih dulu untuk menstabilkan rangka.
operate|Keep access to gutters and dock equipment; protect column bases from vehicle impact.|Sediakan akses talang dan peralatan dok; lindungi kaki kolom dari tabrakan kendaraan.
safety|Keep pedestrians off reversing paths, plan fire egress and hold runoff from the yard.|Jauhkan pejalan kaki dari jalur mundur, rencanakan evakuasi kebakaran, dan tahan limpasan halaman.`),
c(`intro|Water moves in one direction; maintenance has to reach it from every side.|Air mengalir satu arah; perawatan harus bisa menjangkaunya dari segala sisi.
context|A conceptual treatment train arranged so gravity does part of the work.|Rangkaian pengolahan konseptual yang disusun agar gravitasi ikut bekerja.
problem|The imagined utility must take a unit offline without stopping supply.|Operator air fiktif harus bisa mematikan satu unit tanpa menghentikan pasokan.
goals|Clear process order; Duplicate critical units; Walkable sampling points|Urutan proses jelas; Unit kritis digandakan; Titik sampel terjangkau
system|Raw water is dosed, flocculated in baffled basins, settled in two clarifiers and stored in two tanks. Filtration is outside this massing study.|Air baku diberi koagulan, diflokulasi, diendapkan di dua kolam, lalu disimpan di dua tangki. Filtrasi di luar lingkup studi massa ini.
decisions|Paired clarifiers and tanks; One visible pipe header; Galleries above open water|Kolam pengendap dan tangki berpasangan; Satu pipa induk terlihat; Galeri di atas air terbuka
options|One large clarifier saves land but removes redundancy. Lamella settlers are compact but need closer cleaning.|Satu kolam besar hemat lahan tetapi tanpa cadangan. Pengendap lamela ringkas tetapi perlu pembersihan lebih rutin.
build|Test water-retaining walls before backfill and keep tie-in points for later units.|Uji kekedapan dinding sebelum urugan dan sisakan titik sambung unit berikutnya.
operate|Isolate one branch at a time, remove sludge and keep lifting access over valves.|Isolasi satu cabang bergantian, buang lumpur, dan sediakan akses angkat di atas katup.
safety|Guard open basins, separate chemical storage and manage backwash and sludge.|Pagari kolam terbuka, pisahkan gudang kimia, dan kelola air cuci serta lumpur.`),
c(`intro|Every square metre taken by the core is a square metre someone cannot use.|Setiap meter persegi untuk inti adalah meter persegi yang tidak bisa dipakai penghuni.
context|A stacked commercial floor where structure, lifts and air compete for the centre.|Lantai komersial bertumpuk tempat struktur, lift, dan udara berebut ruang tengah.
problem|The imagined developer wants flexible floors without services weaving through tenancies.|Pengembang fiktif menginginkan lantai fleksibel tanpa utilitas melintasi ruang sewa.
goals|Compact core; Regular floor plate; Facade that can be maintained|Inti ringkas; Denah lantai teratur; Fasad yang bisa dirawat
system|The shear core takes lateral load; slabs span to perimeter columns; risers climb beside the core; the curtain wall hangs outside.|Inti geser menahan beban lateral; pelat membentang ke kolom tepi; riser naik di samping inti; dinding tirai digantung di luar.
decisions|Central core; Octagonal plate with regular columns; External vertical fins|Inti di tengah; Pelat segi delapan dengan kolom teratur; Sirip vertikal luar
options|A side core opens larger floors but introduces torsion. A diagrid frees the core yet complicates every facade joint.|Inti samping memberi lantai luas tetapi memicu torsi. Diagrid meringankan inti namun merumitkan sambungan fasad.
build|Advance the core ahead of floors and prototype one facade bay before repeating it.|Bangun inti mendahului lantai dan uji satu modul fasad sebelum diulang.
operate|Plan facade access from the crown and give every riser a door and replacement route.|Rencanakan akses fasad dari mahkota dan beri tiap riser pintu serta rute penggantian.
safety|Protect escape stairs, compartment risers and limit solar gain with shading.|Lindungi tangga darurat, sekat riser, dan batasi panas matahari dengan peneduh.`),
c(`intro|An energy campus is mostly the space between the equipment.|Kampus energi sebagian besar adalah ruang di antara peralatan.
context|Generation, storage and step-up equipment sharing one access spine.|Pembangkit, penyimpanan, dan trafo berbagi satu koridor akses.
problem|The imagined operator needs to service one compound while the others stay live.|Operator fiktif perlu merawat satu pelataran saat yang lain tetap bertegangan.
goals|Separated hazards; Short, traceable routes; Vehicle access to heavy items|Bahaya terpisah; Rute pendek dan terlacak; Akses kendaraan ke alat berat
system|PV rows feed cables to storage containers and transformers, while a rack carries services along the corridor.|Panel surya tersambung kabel ke kontainer baterai dan trafo, sementara rak utilitas mengikuti koridor.
decisions|Fenced compounds; Central maintenance corridor; Elevated services apart from buried cables|Pelataran berpagar; Koridor perawatan di tengah; Utilitas layang terpisah dari kabel tanam
options|A compact shared compound shortens cables but widens the effect of one fault. All-buried services look clean yet are harder to reach.|Pelataran gabungan memendekkan kabel tetapi memperluas dampak gangguan. Semua ditanam tampak rapi namun sulit dijangkau.
build|Install drainage, earthing and ducts before equipment pads; commission zone by zone.|Pasang drainase, pembumian, dan duct sebelum landasan; uji operasi per zona.
operate|Reserve removal space for transformers and containers and label every isolation point.|Sisakan ruang angkat trafo dan kontainer serta beri label tiap titik isolasi.
safety|Allow fire separation, oil containment and restricted electrical access.|Sediakan jarak pemisah api, penampung minyak, dan akses listrik terbatas.`),
c(`intro|The strongest coast is not a single wall but a series of chances to lose energy.|Pantai terkuat bukan satu tembok, melainkan rangkaian kesempatan meredam energi.
context|A settlement edge facing waves and a changing water level, still wanting the sea.|Tepi permukiman yang menghadapi ombak dan perubahan muka air, namun tetap ingin dekat laut.
problem|The imagined authority wants less exposure without walling residents off.|Otoritas fiktif ingin mengurangi paparan tanpa memisahkan warga dari laut.
goals|Layered energy loss; Public access; Room to raise later|Redaman berlapis; Akses publik; Ruang untuk peninggian
system|Waves meet an offshore breakwater, porous rock, a recurved wall, then a raised promenade and planting.|Ombak bertemu pemecah gelombang, batu berpori, tembok lengkung, lalu promenade tinggi dan vegetasi.
decisions|Breakwater plus revetment; Walkable crest; Planted landward buffer|Pemecah gelombang dan revetmen; Puncak bisa dilalui; Penyangga vegetasi di sisi darat
options|A tall vertical wall needs less width but reflects more energy and hides the water. A wider dune or mangrove edge suits only some shores.|Tembok tegak tinggi hemat lebar tetapi memantulkan energi dan menutup pandangan. Gumuk atau mangrove hanya cocok di pantai tertentu.
build|Place filter layers before armour and schedule marine work around sea conditions.|Pasang lapisan filter sebelum batu pelindung dan jadwalkan pekerjaan laut mengikuti kondisi.
operate|Survey displaced rock after storms, clear drains and replace failed planting.|Survei batu bergeser setelah badai, bersihkan drainase, dan ganti vegetasi mati.
safety|Close the walk in extreme conditions and check effects on sediment and marine habitat.|Tutup jalur saat cuaca ekstrem dan kaji dampak pada sedimen serta habitat laut.`)];
