import type {T} from "./content";
export const pair=(s:string)=>s.split("/") as T;
const rows=(s:string)=>Object.fromEntries(s.split("\n").map(r=>{const [k,a,b]=r.split("|");return [k,[a,b] as T]}));
export const labels=rows(`role|Role|Peran
context|Engineering context|Konteks rekayasa
problem|Client problems|Masalah klien
scope|Scope of services|Lingkup layanan
approach|Technical approach|Pendekatan teknis
deliver|Typical deliverables|Keluaran umum
trade|Constraints and trade-offs|Kendala dan kompromi
verify|Verification|Verifikasi
challenge|Owner and operator challenges|Tantangan pemilik dan operator
priority|Engineering priorities|Prioritas rekayasa
delivery|Design and delivery|Desain dan pelaksanaan
life|Maintenance and lifecycle|Perawatan dan siklus hidup
safety|Safety and environment|Keselamatan dan lingkungan`);
// order matches caps in content.ts
export const disciplines=([["civil-structural",`role|Turns loads and ground conditions into a buildable, inspectable structure.|Mengubah beban dan kondisi tanah menjadi struktur yang bisa dibangun dan diperiksa.
context|Geometry, ground and erection method fix most structural choices early.|Geometri, tanah, dan metode ereksi menentukan banyak pilihan struktur sejak awal.
problem|Uncertain ground, live surroundings, late openings that cut primary members.|Tanah belum pasti, lingkungan aktif, bukaan mendadak pada batang utama.
scope|Design basis, structural schemes, foundation options, staging concepts.|Dasar desain, skema struktur, opsi fondasi, konsep pentahapan.
approach|Trace every load to ground, then compare spans and materials against erection limits.|Telusuri setiap beban ke tanah, lalu bandingkan bentang dan material terhadap batas ereksi.
trade|Longer spans free the ground but add depth, weight and lifting demand.|Bentang panjang membebaskan lahan tetapi menambah tinggi, berat, dan beban angkat.
verify|Independent load-path checks, robustness review and recorded assumptions for site investigation.|Cek jalur beban independen, tinjauan ketahanan, dan asumsi tercatat untuk penyelidikan tanah.`],
["industrial",`role|Arranges process, material movement and building around how work is done.|Menata proses, aliran material, dan bangunan mengikuti cara kerja.
context|Layout decides travel distance, congestion and how a plant can grow.|Tata letak menentukan jarak tempuh, kemacetan, dan ruang tumbuh pabrik.
problem|Crossing traffic, bottlenecks, expansion that would halt operations.|Lalu lintas bersilangan, sumbatan, ekspansi yang menghentikan operasi.
scope|Material flow studies, block layouts, equipment envelopes, expansion planning.|Studi aliran material, tata blok, ruang peralatan, rencana ekspansi.
approach|Map flows first, fix the grid around them, then reserve growth on one side.|Petakan aliran dahulu, tetapkan grid, lalu cadangkan ekspansi di satu sisi.
trade|Flexible open bays cost heavier roof steel.|Ruang lapang fleksibel menuntut baja atap lebih berat.
verify|Walk peak-hour scenarios and vehicle swept paths with operators.|Uji skenario jam sibuk dan lintasan putar kendaraan bersama operator.`],
["infrastructure",`role|Fits linear and networked assets into land already in use.|Menempatkan aset linear dan jaringan pada lahan yang sudah terpakai.
context|Alignments inherit utilities, access rights and traffic that keeps moving.|Trase mewarisi utilitas, hak akses, dan lalu lintas yang terus berjalan.
problem|Unmapped services, disruption, handover between separate owners.|Utilitas tak terpetakan, gangguan, serah terima antarpemilik.
scope|Alignment studies, corridor constraints, staging and temporary works concepts.|Studi trase, kendala koridor, pentahapan, dan konsep pekerjaan sementara.
approach|Compare options against constraints along the whole route, not one section.|Bandingkan opsi terhadap kendala sepanjang rute, bukan satu segmen.
trade|The shortest route may cause the longest disruption.|Rute terpendek bisa menimbulkan gangguan terlama.
verify|Clearance envelopes, stage-by-stage access checks and utility confirmation.|Cek ruang bebas, akses tiap tahap, dan konfirmasi utilitas.`],
["mechanical-electrical",`role|Delivers power, air, water and control to where the facility needs them.|Menyalurkan daya, udara, air, dan kendali ke tempat yang dibutuhkan.
context|Plant space and routes compete with structure and usable floor.|Ruang mesin dan rute berebut dengan struktur dan luas pakai.
problem|Clashes, single points of failure, equipment that cannot be removed.|Tabrakan jalur, titik gagal tunggal, peralatan yang tak bisa dikeluarkan.
scope|Single-line concepts, load schedules, equipment zoning, riser strategy.|Konsep satu garis, daftar beban, zonasi peralatan, strategi riser.
approach|Zone by hazard and maintenance, then size routes with spare capacity.|Zonasi menurut bahaya dan perawatan, lalu rute dengan kapasitas cadangan.
trade|Redundancy improves continuity but costs space and upkeep.|Redundansi menjaga kesinambungan tetapi memakan ruang dan perawatan.
verify|Coordination reviews, isolation walkthroughs and a commissioning plan.|Tinjauan koordinasi, simulasi isolasi, dan rencana komisioning.`],
["water-environment",`role|Manages water, discharge and environmental effects across the asset.|Mengelola air, buangan, dan dampak lingkungan sepanjang aset.
context|Levels, seasons and receiving environments set hard limits.|Elevasi, musim, dan badan air penerima menetapkan batas tegas.
problem|Variable inflow, sludge, flooding and habitat disturbance.|Debit berubah, lumpur, banjir, dan gangguan habitat.
scope|Process flow concepts, drainage strategy, environmental screening.|Konsep alur proses, strategi drainase, penapisan lingkungan.
approach|Follow water and residuals to their destination; let gravity work first.|Ikuti air dan residu sampai tujuan; utamakan gravitasi.
trade|Compact processes save land but narrow operating tolerance.|Proses ringkas hemat lahan tetapi mempersempit toleransi operasi.
verify|Flow balance review, hydraulic profile checks and baseline data needs.|Tinjauan neraca aliran, cek profil hidraulik, dan kebutuhan data awal.`],
["project-management",`role|Keeps decisions, interfaces and risks visible until they are closed.|Menjaga keputusan, antarmuka, dan risiko terlihat sampai tuntas.
context|Most problems appear between packages, not inside them.|Masalah umumnya muncul di antara paket, bukan di dalamnya.
problem|Unowned interfaces, late changes, decisions nobody recorded.|Antarmuka tanpa pemilik, perubahan terlambat, keputusan tak tercatat.
scope|Risk register, interface matrix, schedule logic, change control.|Register risiko, matriks antarmuka, logika jadwal, kendali perubahan.
approach|Give each interface an owner, a date and the information it needs.|Beri setiap antarmuka pemilik, tenggat, dan informasi yang diperlukan.
trade|Early freezes protect programme but limit later improvement.|Pembekuan dini melindungi jadwal tetapi membatasi perbaikan.
verify|Gate reviews against open actions before work moves on.|Tinjauan gerbang atas tindakan terbuka sebelum lanjut.`]] as const).map(([slug,s])=>({slug,...{f:rows(s)}}));
// discipline pairs and the constraint they share
export const links:[number,number,T][]=[[0,2,pair("Alignment and load paths/Trase dan jalur beban")],[0,1,pair("Column grid and flow/Grid kolom dan aliran")],[0,3,pair("Openings and plant loads/Bukaan dan beban mesin")],[1,3,pair("Equipment and power/Peralatan dan daya")],[2,4,pair("Drainage and corridor/Drainase dan koridor")],[3,4,pair("Pumps and control/Pompa dan kendali")],...[0,1,2,3,4].map(i=>[i,5,pair("Ownership of interfaces/Kepemilikan antarmuka")] as [number,number,T])];
// name, project kind, disciplines, text
export const sectors=([["transport-infrastructure","Transport and Infrastructure/Transportasi dan Infrastruktur",0,[0,2,5],`context|Corridors carry people and goods while they are being improved.|Koridor tetap mengangkut orang dan barang selagi ditingkatkan.
challenge|Limited closures, ageing interfaces and access for inspection.|Penutupan terbatas, antarmuka menua, dan akses inspeksi.
priority|Continuity, clear load paths, staged construction.|Kesinambungan, jalur beban jelas, konstruksi bertahap.
delivery|Plan temporary traffic and lifting with the permanent design.|Rencanakan lalu lintas sementara dan pengangkatan bersama desain permanen.
life|Make bearings, joints and drainage reachable and replaceable.|Buat perletakan, sambungan, dan drainase terjangkau serta bisa diganti.
safety|Separate works from public movement; control noise and runoff.|Pisahkan pekerjaan dari publik; kendalikan bising dan limpasan.`],
["industrial-logistics","Industrial and Logistics/Industri dan Logistik",1,[1,0,3],`context|The building earns its value through uninterrupted movement.|Nilai bangunan datang dari pergerakan yang tak terputus.
challenge|Peak-hour queues, changing stock profiles and expansion.|Antrean puncak, profil stok berubah, dan ekspansi.
priority|Route separation, floor performance, adaptable grid.|Pemisahan rute, kinerja lantai, grid adaptif.
delivery|Sequence slab, frame and dock equipment as one interface.|Urutkan pelat, rangka, dan peralatan dok sebagai satu antarmuka.
life|Protect impact points and keep roof and dock access.|Lindungi titik benturan serta jaga akses atap dan dok.
safety|Keep people out of reversing zones; plan fire egress and yard runoff.|Jauhkan orang dari zona mundur; rencanakan evakuasi dan limpasan halaman.`],
["commercial-built","Commercial and Built Environment/Komersial dan Lingkungan Binaan",3,[0,3,5],`context|Occupiers judge a building by comfort, access and flexibility.|Penghuni menilai gedung dari kenyamanan, akses, dan fleksibilitas.
challenge|Changing tenancies, service upgrades and facade upkeep.|Penyewa berganti, peningkatan utilitas, dan perawatan fasad.
priority|Compact core, coordinated risers, adaptable floors.|Inti ringkas, riser terkoordinasi, lantai adaptif.
delivery|Freeze structural openings only after services coordination.|Kunci bukaan struktur setelah koordinasi utilitas.
life|Provide replacement routes for lifts and plant.|Sediakan rute penggantian lift dan mesin.
safety|Protect escape routes and limit heat gain.|Lindungi jalur evakuasi dan batasi panas masuk.`],
["water-environment","Water and Environment/Air dan Lingkungan",2,[4,3,0],`context|Service must continue through dry seasons, floods and repairs.|Layanan harus berlanjut saat kemarau, banjir, dan perbaikan.
challenge|Variable raw water, residuals and unit isolation.|Air baku berubah, residu, dan isolasi unit.
priority|Process order, redundancy, hydraulic clarity.|Urutan proses, redundansi, kejelasan hidraulik.
delivery|Test water-retaining works and stage tie-ins without stopping supply.|Uji struktur penahan air dan sambungkan bertahap tanpa henti pasok.
life|Design sludge removal and valve lifting from the start.|Rancang pembuangan lumpur dan pengangkatan katup sejak awal.
safety|Guard open water and segregate chemicals.|Pagari air terbuka dan pisahkan bahan kimia.`],
["energy-utilities","Energy and Utilities/Energi dan Utilitas",4,[3,1,0],`context|Generation, storage and grid connections change at different speeds.|Pembangkit, penyimpanan, dan jaringan berubah dengan kecepatan berbeda.
challenge|Working near live equipment and replacing heavy units.|Bekerja dekat peralatan bertegangan dan mengganti unit berat.
priority|Zoning, earthing, traceable routes.|Zonasi, pembumian, rute terlacak.
delivery|Commission by zone with agreed isolation boundaries.|Komisioning per zona dengan batas isolasi disepakati.
life|Reserve removal space and future feeder capacity.|Cadangkan ruang angkat dan kapasitas penyulang.
safety|Separate fire risks, contain oil and restrict access.|Pisahkan risiko api, tampung minyak, batasi akses.`],
["coastal-resilience","Coastal and Resilient Infrastructure/Infrastruktur Pesisir dan Tangguh",5,[4,0,2],`context|The design water level is not fixed over the life of the asset.|Muka air rencana tidak tetap sepanjang umur aset.
challenge|Overtopping, erosion, public access and habitat.|Limpasan, erosi, akses publik, dan habitat.
priority|Layered protection that can be raised or repaired.|Proteksi berlapis yang bisa ditinggikan atau diperbaiki.
delivery|Work around tides and sea state; confirm marine access.|Ikuti pasang dan gelombang; pastikan akses laut.
life|Survey after storms and stock repair material.|Survei pascabadai dan siapkan material perbaikan.
safety|Plan closures in extreme weather and monitor sediment effects.|Rencanakan penutupan saat cuaca ekstrem dan pantau sedimen.`]] as const).map(([slug,n,kind,caps,s])=>({slug,name:pair(n),kind,caps,f:rows(s)}));
