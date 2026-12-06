// cerita-pendek-01 — "Cerita Pendek Terbaik untuk Animasi AI" (make.fun)
// Menulis satu cerita pendek berbahasa Indonesia ke /output/entry.txt.
//
// Cerita ini dipilih lewat turnamen internal 25 kandidat, dinilai dengan
// urutan kriteria juri: (1) cerita lengkap dengan belokan/akhir yang mendarat,
// (2) orisinalitas, (3) emosi yang ditunjukkan lewat kejadian, bukan diumumkan,
// (4) adegan konkret yang bisa digambar shot demi shot, (5) tokoh yang hidup.
// Pemenang: "Layang-layang nama yang dirindukan" — 983 karakter.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Intan, 19 tahun, menulis nama orang yang dirindukan di layang-layang dan menerbangkannya setiap 17 Agustus di lapangan Monas. Tradisi itu dimulai ibunya, yang menulis nama ayahnya yang meninggal di layang-layang dan menerbangkannya sampai benang putus. Intan meneruskan: nama neneknya, nama kakaknya yang merantau ke Taiwan, nama sahabatnya yang pindah ke Belanda. Tahun ini ia menulis nama ibunya, yang meninggal 6 bulan lalu. Layang-layang itu naik tinggi, 100 meter, dan benangnya tidak putus. Intan mengulur terus sampai benang habis, dan layang-layang itu tetap terbang, seperti dipegang sesuatu dari atas. Orang-orang di lapangan menatap. Seorang anak kecil bertanya, "Kak, layang-layangnya kenapa tidak jatuh?" Intan tersenyum. "Karena yang di atas sana memegangnya." Malam itu, saat lapangan sudah sepi, layang-layang itu kembali sendiri, mendarat di pangkuan Intan, dan di bawah nama ibunya ada tulisan baru, dengan huruf yang ia kenal: "Aku di sini, Nak. Terbanglah terus."`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
console.log(`wrote ${STORY.length} characters to ${join(outDir, "entry.txt")}`);
