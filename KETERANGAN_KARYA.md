# Keterangan Karya — WebGercep Website

**Judul Ciptaan:** WebGercep — Website Promosi Layanan Jasa Pembuatan Website
**Jenis Karya:** Program Komputer & Karya Seni Rupa Digital (Desain Antarmuka)
**Pencipta:** [Nama Lengkap Pencipta / Tim WebGercep]
**Tahun Penciptaan:** 2026
**Tempat Penciptaan:** Surabaya, Jawa Timur, Indonesia
**Dasar Hukum Perlindungan:** Undang-Undang Republik Indonesia Nomor 28 Tahun 2014 tentang Hak Cipta

---

## Lingkup Perlindungan yang Dimohonkan

> **Perlindungan yang dimohonkan adalah terhadap karya sebagai kesatuan utuh (totalitas ekspresi), bukan terhadap elemen-elemen individual yang masing-masing merupakan teknik atau konsep umum dalam desain web.**
>
> Pencipta menyadari bahwa unsur-unsur seperti palet warna, pilihan tipografi, animasi *ticker*, *intersection observer*, *cursor follower*, atau *scroll progress bar* secara terpisah merupakan praktik desain dan pemrograman umum yang sudah dikenal luas di dunia web. Yang dimohonkan perlindungannya bukan setiap elemen tersebut, melainkan **cara unik elemen-elemen tersebut dikombinasikan, dirangkai, ditata, dan diekspresikan sehingga membentuk identitas visual dan fungsional yang khas WebGercep** — sebuah totalitas ekspresi kreatif yang tidak dapat ditemukan dalam karya lain.

---

## 1. Deskripsi Karya

Website **WebGercep** adalah karya orisinal yang dibuat dari awal (*from scratch*) tanpa menggunakan template, *boilerplate*, atau framework UI pihak ketiga. Karya ini merupakan kesatuan utuh dari tiga unsur ciptaan:

### A. Desain Antarmuka (UI/UX) — Karya Seni Rupa Digital

Sistem desain visual yang dinamakan **"Lightning Speed Studio"**. *Catatan: warna, font, dan teknik animasi yang digunakan di bawah ini secara individual merupakan elemen umum dalam desain web; yang dimohonkan perlindungannya adalah cara seluruh elemen tersebut dipadukan menjadi satu kesatuan ekspresi visual yang khas WebGercep.*

1. **Palet Warna yang Digunakan**
   - Warna primer: Electric Indigo (`#3D2DF5`)
   - Warna aksen: Neon Lime (`#B8FF57`)
   - Warna-warna ini dipadukan secara spesifik dengan latar terang dan teks gelap untuk membentuk *mood* visual karya. Kombinasi proporsi dan penempatannya (di *ticker*, *terpopuler card*, *cursor bolt*, *progress bar*, *kicker tag*, dst.) merupakan bagian dari totalitas ekspresi.

2. **Tipografi yang Digunakan**
   - Font *display/heading*: *Syne*
   - Font teks tubuh: *DM Sans*
   - Font teknis (badge, kicker, label): *JetBrains Mono*
   - Ketiga font ini berlisensi *SIL Open Font License* (bebas digunakan komersial). Yang menjadi bagian ekspresi orisinal bukan font-nya, melainkan cara ketiganya dipasangkan, diberi *letter-spacing*, *line-height*, dan dipakai secara konsisten di seluruh hierarki visual karya.

3. **Elemen Visual yang Dirangkai Membentuk Identitas WebGercep** — masing-masing elemen di bawah memakai teknik umum (SVG, CSS keyframes, Intersection Observer), namun perpaduan, gaya, irama, dan penempatan elemen-elemen ini secara bersamaan dalam satu halaman membentuk **totalitas ekspresi yang khas dan tidak ditemukan pada karya lain**:

   - **Speed-Lines Background Pattern** — pola garis diagonal SVG kustom yang ditanamkan inline sebagai *data URI*, mengevokasi efek kecepatan kilat.
   - **Gercep Ticker** — pita berjalan horizontal berwarna *Neon Lime* dengan rotasi -1.2° dan teks tipografi *Syne*. Pita ini menampilkan slogan-slogan WebGercep ("WEBSITE CEPAT", "HARGA BERSAHABAT", "UNTUK MAHASISWA", "UNTUK UMKM", "DIBUAT DI SURABAYA").
   - **Floating Cards Asimetris di Hero** — tiga kartu *browser mockup* mengambang dengan rotasi berbeda (-6°, +4°, -3°) dan animasi *float* CSS *keyframes* dengan *stagger delay*.
   - **Custom Cursor Lightning Bolt** — kursor kilat SVG inline yang menggantikan kursor default + *cursor follower* JavaScript yang mengikuti pointer dengan *easing* dan membesar saat *hover* pada elemen interaktif.
   - **Scroll Progress Bar** — bilah progres tipis di atas navbar dengan gradasi *primary → accent* dan *glow effect*.
   - **Stats Container dengan Rotasi -0.5°/+0.5°** — container statistik dengan latar gelap, pola garis SVG kustom, dan tata letak miring khas.
   - **Pricing "Terpopuler" dengan Aura Glow** — kartu harga terpopuler dibedakan secara dramatis dengan latar gradien indigo, label badge mengambang di atas, dan *blur glow* di sekelilingnya.
   - **Highlight Lime di Kata Kunci** — kata "*hari*" dalam *headline* hero diberi penanda khusus berupa garis tebal *Neon Lime* miring di belakangnya.

4. **Tata Letak Asimetris** — *hero section* menggunakan grid 1.4fr:1fr (bukan center-text konvensional), *testimoni* menggunakan layout *featured* (1 testimoni besar + 2 kecil di samping) dengan tanda kutip dekoratif raksasa.

### B. Program Komputer

Seluruh kode program ditulis dari awal oleh pencipta dengan bahasa **HTML, CSS, dan JavaScript murni (vanilla)** tanpa ketergantungan pada framework eksternal seperti React, Vue, Bootstrap, atau Tailwind. Komponen perangkat lunak meliputi:

1. **Sistem Navigasi SPA (Single Page Application)** — fungsi `nav()` untuk perpindahan antar-section dengan transisi *opacity* dan auto-scroll.
2. **Sistem Animasi Reveal berbasis Intersection Observer** — elemen muncul ber-*stagger* saat masuk *viewport*.
3. **Animated Number Counter** — animasi hitungan angka dengan kurva *cubic ease-out* yang ter-*trigger* via Intersection Observer.
4. **Scroll Progress Indicator** — kalkulasi posisi *scroll* relatif terhadap tinggi dokumen dan perubahan tampilan navbar pada *scroll*.
5. **Hamburger Menu Responsif** — toggle menu mobile dengan animasi transformasi garis-ke-X dan transisi slide-down.
6. **Portfolio Filter System** — penyaringan kartu portofolio berdasarkan kategori (Semua / Landing Page / Komunitas / Undangan) dengan animasi *fade-in scale*.
7. **Cursor Follower** — *lightning bolt cursor* mengikuti pergerakan mouse dengan *interpolation easing* dan deteksi *hover* pada elemen interaktif (hanya pada perangkat berbasis pointer).
8. **FAQ Accordion** — sistem buka/tutup pertanyaan dengan ikon dinamis (+/−) dan animasi *fade-in*.
9. **Aksesibilitas `prefers-reduced-motion`** — seluruh animasi dimatikan otomatis bagi pengguna yang mengaktifkan preferensi gerakan berkurang.

### C. Konten Kreatif

Seluruh konten *copywriting*, struktur informasi, dan arsitektur konten adalah hasil kreasi pencipta sendiri:

- *Tagline* "Website Cepat, Harga Bersahabat" dan "Kecepatan bukan berarti murahan."
- *Headline* hero: "Website kamu, siap dalam hitungan *hari* — bukan bulan."
- Slogan ticker dan kicker tipografi (`// Layanan`, `// Harga`, `// Portofolio`, `// Testimoni`, `// FAQ`).
- Struktur enam paket harga (Blog, Portofolio, Landing Page, Undangan, Komunitas, Komunitas+Admin).
- Sembilan kategori FAQ yang dikelompokkan ke dalam empat kategori (Umum, Teknis, Revisi & Garansi, Pembayaran).
- Identitas lokal: "Dibuat dengan ❤ di Surabaya, Indonesia."

---

## 2. Struktur Berkas Karya

```
webgercep/
├── index.html              — Markup HTML5 semantik (orisinal)
├── style.css               — Sistem desain "Lightning Speed Studio" (orisinal)
├── script.js               — Aplikasi vanilla JavaScript (orisinal)
├── KETERANGAN_KARYA.md     — Dokumen ini
├── BRIEFING_WebGercep_HKI.md — Dokumen briefing internal
└── Asset/
    ├── webgercep-konsep-c.svg          — Logo WebGercep
    └── foto produk/
        ├── Portofolio Company Profile.png
        ├── Portofolio himpunan.png
        ├── Portofolio Undangan Pernikahan.png
        ├── Portofolio undangan Akikah.png
        └── Portofolio undangan ulang tahun.png
```

---

## 3. Pernyataan Orisinalitas

Dengan ini pencipta menyatakan bahwa:

1. **Karya ini orisinal**, dibuat dari awal tanpa menjiplak, meniru, atau memodifikasi karya orang lain.
2. **Perpaduan keseluruhan elemen visual** — yang meliputi tata letak asimetris *hero*, *speed-lines pattern* di latar, *Gercep Ticker* miring berwarna *lime*, *floating cards* dengan rotasi berbeda, *custom cursor bolt*, *scroll progress bar* gradien, *highlight lime* pada kata kunci, *kicker tag* monospace, hingga *featured testimonial layout* dengan tanda kutip raksasa — dirangkai sedemikian rupa sehingga membentuk **satu kesatuan ekspresi kreatif yang khas WebGercep**. Pencipta tidak mengklaim eksklusivitas atas masing-masing elemen secara terpisah, melainkan atas cara seluruhnya hadir sebagai satu karya utuh.
3. **Seluruh kode program** ditulis sendiri oleh pencipta menggunakan HTML, CSS, dan JavaScript murni, tanpa menyalin dari template, *boilerplate*, atau library UI berbayar/gratis pihak ketiga.
4. **Aset eksternal yang digunakan** hanya berupa *Google Fonts* (Syne, DM Sans, JetBrains Mono) yang berlisensi *SIL Open Font License* dan diperbolehkan untuk dipakai pada karya komersial. Tidak ada gambar, ikon, atau ilustrasi pihak ketiga yang digunakan tanpa izin.
5. **Logo dan aset visual portofolio** dalam folder `Asset/` adalah milik WebGercep sendiri.
6. Karya ini **tidak melanggar hak cipta, hak moral, hak ekonomi, atau hak terkait lainnya** dari pihak manapun.

---

## 4. Klasifikasi Pendaftaran Hak Cipta

Berdasarkan UU No. 28 Tahun 2014 Pasal 40 ayat (1), karya WebGercep dapat didaftarkan dalam beberapa klasifikasi:

| Klasifikasi | Pasal | Cakupan |
|---|---|---|
| **Program Komputer** | 40(1)(s) | Kode HTML, CSS, JavaScript yang ditulis sendiri |
| **Karya Seni Rupa** | 40(1)(f) | Desain antarmuka, palet warna, tipografi, elemen visual khas |
| **Karya Tulis** | 40(1)(a) | *Copywriting*, slogan, struktur informasi |

Direkomendasikan pendaftaran dalam kategori **Program Komputer** sebagai kategori utama, karena meliputi seluruh kode dan eksekusi karya secara fungsional. Aspek visual dapat didaftarkan terpisah dalam kategori **Karya Seni Rupa** jika diperlukan perlindungan ganda.

---

## 5. Tanda Tangan Hak Cipta dalam Berkas

Untuk memperkuat klaim kepemilikan, telah disisipkan pernyataan hak cipta di seluruh berkas utama:

- `index.html` — komentar HTML di bagian atas berkas
- `style.css` — komentar CSS multi-baris di bagian atas berkas
- `script.js` — komentar JSDoc multi-baris di bagian atas berkas
- *Meta tags* `author`, `copyright`, `creation-date` di `<head>` HTML
- *Footer* halaman: "© 2026 WebGercep · Hak Cipta Dilindungi UU No. 28 Tahun 2014"

---

## 6. Dokumentasi Bukti Penciptaan

Untuk memperkuat klaim sebagai **pencipta pertama** ketika terjadi sengketa, pencipta menyimpan rangkaian bukti penciptaan dengan *timestamp* yang dapat diverifikasi. Bukti-bukti ini bukan merupakan syarat formal pendaftaran ke DJKI, namun sangat penting sebagai alat bukti pendukung di kemudian hari.

### Daftar bukti yang disimpan / direkomendasikan untuk disimpan:

1. **Tangkapan layar (*screenshot*) tahap pembuatan**, antara lain:
   - Sketsa/wireframe awal di kertas atau aplikasi desain.
   - Tangkapan layar *draft* pertama tampilan website (versi sebelum upgrade HKI).
   - Tangkapan layar *progress* perubahan visual antar-iterasi.
   - Tangkapan layar tampilan final (semua section: beranda, harga, portofolio, testimoni, FAQ).

2. **Berkas kode dengan *timestamp* sistem**, yaitu *metadata* `created`/`modified` pada berkas `index.html`, `style.css`, `script.js` yang menunjukkan kapan karya ditulis dan diubah.

3. **Riwayat *commit* (jika menggunakan Git)** — *log* perubahan berurutan yang mencatat tanggal, waktu, dan deskripsi setiap perubahan.

4. **Surel/pesan komunikasi tim** yang membahas konsep, pilihan desain, atau revisi karya (sebagai bukti proses kreatif kolaboratif).

5. **Dokumen *briefing*/spesifikasi internal** yang dibuat sebelum implementasi (memuat keputusan desain dan alasan pemilihan elemen visual).

6. **Berkas mentah aset** seperti `webgercep-konsep-c.svg` (logo) beserta versi-versi sebelumnya jika ada.

### Saran tambahan untuk memperkuat *prior art*:

- **Publikasi terbatas** karya ke domain/hosting sendiri sebelum pendaftaran, lalu simpan tangkapan layar halaman beserta tanggal yang tertera di *header* HTTP atau alat seperti *Wayback Machine*.
- **Pengiriman *self-mail*** — mengirim berkas ZIP karya ke surel sendiri sehingga ada *timestamp* pihak ketiga (penyedia surel) yang membuktikan keberadaan karya pada tanggal tersebut.
- **Penyimpanan di layanan *cloud*** (Google Drive/OneDrive) yang mencatat tanggal *upload* secara otomatis.

Semua bukti di atas disimpan oleh pencipta dan dapat ditunjukkan apabila diminta oleh otoritas atau pihak ketiga dalam rangka pembuktian kepenciptaan.

---

## 7. Pernyataan & Tanda Tangan

Saya/kami yang bertanda tangan di bawah ini menyatakan dengan sesungguhnya bahwa karya **WebGercep** sebagaimana dijelaskan dalam dokumen ini adalah karya cipta yang orisinal, bebas dari plagiarisme, dan bersedia mempertanggungjawabkan secara hukum apabila di kemudian hari ditemukan bukti sebaliknya.

| | |
|---|---|
| **Pencipta** | [Nama Lengkap] |
| **NIM / Identitas** | [NIM / NIK] |
| **Alamat** | [Alamat Lengkap] |
| **Tanggal Penyusunan** | [Tanggal] |
| **Tanda Tangan** | __________________ |

---

*Dokumen ini disusun untuk keperluan pendaftaran Hak Cipta ke Direktorat Jenderal Kekayaan Intelektual (DJKI), Kementerian Hukum dan Hak Asasi Manusia Republik Indonesia.*
