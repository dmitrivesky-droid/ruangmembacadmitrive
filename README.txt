# Ruang Dmitrive Sky

> **A Private World of Stories** — ruang baca digital pribadi untuk mengarsipkan, memperkenalkan, dan membaca karya-karya cerita dari Dmitrive Sky.

Ruang Dmitrive Sky adalah website perpustakaan cerita berbasis **HTML, CSS, dan JavaScript murni (vanilla JavaScript)**. Pengunjung dapat menjelajahi koleksi cerita, melihat detail dan profil tokoh, lalu membaca cerita melalui tampilan buku digital dengan sistem halaman.

---

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Fitur Utama](#fitur-utama)
- [Teknologi](#teknologi)
- [Struktur Folder](#struktur-folder)
- [Menjalankan Website](#menjalankan-website)
- [Menambahkan atau Mengubah Cerita](#menambahkan-atau-mengubah-cerita)
- [Struktur Data Cerita](#struktur-data-cerita)
- [Format Penulisan Cerita](#format-penulisan-cerita)
- [Pengaturan Aset](#pengaturan-aset)
- [Penyimpanan dan Privasi](#penyimpanan-dan-privasi)
- [Catatan Teknis dan Batasan](#catatan-teknis-dan-batasan)
- [Pemecahan Masalah](#pemecahan-masalah)
- [Pengembangan Selanjutnya](#pengembangan-selanjutnya)
- [Kredit](#kredit)

---

## Tentang Proyek

Website ini dirancang sebagai perpustakaan digital dengan suasana visual gelap, elegan, dan bernuansa buku. Setiap cerita disimpan sebagai data di dalam `script.js`, sedangkan tampilan, animasi, dan pengalaman membaca diatur melalui `style.css` dan `index.html`.

Website memiliki tiga tampilan utama:

1. **Halaman Sambutan** — halaman pembuka sebelum pengunjung memasuki perpustakaan.
2. **Halaman Perpustakaan** — menampilkan koleksi cerita dalam bentuk kartu sampul.
3. **Mode Baca** — menampilkan sampul buku dan isi cerita dalam halaman-halaman digital.

---

## Fitur Utama

### 1. Halaman Sambutan
- Menampilkan identitas Ruang Dmitrive Sky.
- Memiliki video karakter dekoratif yang diputar otomatis, tanpa suara, dan berulang.
- Memiliki ornamen gambar pada area tombol masuk.
- Menyediakan musik khusus halaman sambutan.
- Tombol **Masuk ke Perpustakaan** berpindah langsung ke halaman perpustakaan.
- Musik perpustakaan mulai diputar setelah tombol ditekan dan volumenya meningkat secara bertahap (*fade-in*).

### 2. Perpustakaan Cerita
- Menampilkan sampul, judul, subjudul, jenis cerita, status, dan genre.
- Sampul dapat dipilih untuk membuka detail cerita.
- Cerita dengan status `END` ditempatkan lebih dahulu daripada cerita yang belum berakhir.
- Jika sampul tidak tersedia, website dapat menampilkan placeholder.
- Kartu cerita memiliki animasi kemunculan dan efek interaksi.

### 3. Popup Detail Cerita
- Menampilkan sampul dan informasi cerita.
- Menampilkan jenis, genre, dan deskripsi.
- Menyediakan tombol **Baca sekarang**.
- Menyediakan tombol **Lanjutkan membaca** jika riwayat halaman untuk cerita tersebut ditemukan di penyimpanan browser.

### 4. Mode Baca
- Memiliki sampul depan digital dan tombol **Buka buku**.
- Isi cerita dibagi menjadi halaman berdasarkan ukuran area baca.
- Menyediakan tombol halaman sebelumnya dan berikutnya.
- Menyediakan kolom untuk menuju nomor halaman tertentu.
- Mendukung navigasi keyboard:
  - `ArrowRight` — halaman berikutnya.
  - `ArrowLeft` — halaman sebelumnya.
  - `Escape` — kembali ke perpustakaan.
- Mendukung navigasi sentuh/geser pada area pembaca.
- Menyediakan pengaturan ukuran tulisan.
- Menyediakan **Night Reading Mode**.
- Panel pembaca dapat ditampilkan atau disembunyikan dengan mengetuk area buku.
- Memiliki efek suara saat halaman berpindah.
- Menampilkan halaman pembuka, disclaimer, prolog, video perkenalan (jika tersedia), galeri tokoh (jika tersedia), bab, epilog (jika tersedia), sinopsis (jika tersedia), dan sampul belakang sesuai data cerita.

### 5. Lanjutkan Membaca
- Posisi halaman terakhir disimpan menggunakan `localStorage`.
- Penyimpanan dilakukan ketika pembaca berpindah halaman.
- Setiap cerita menggunakan ID tersendiri agar progres antarcerita tidak tercampur.
- Tombol **Lanjutkan membaca** muncul jika data progres yang valid tersedia pada browser yang sedang digunakan.

### 6. Galeri dan Profil Tokoh
- Daftar tokoh dapat ditampilkan pada halaman pengenalan tokoh.
- Setiap tokoh dapat memiliki foto, nama lengkap, nama panggilan, dan deskripsi.
- Foto tokoh dapat ditekan untuk membuka popup profil.

### 7. Video Perkenalan Cerita
- Video perkenalan bersifat opsional.
- Jika `introVideo` dikosongkan atau tidak diisi, bagian video tidak dibuat.
- Video memiliki kontrol pemutaran dan tombol fullscreen (bergantung pada dukungan browser).

### 8. Musik dan Audio
- Musik sambutan dan musik perpustakaan menggunakan file terpisah.
- Musik perpustakaan dapat dijeda atau diputar kembali dari menu pengaturan maupun mode baca.
- Status tombol musik disinkronkan.
- Musik perpustakaan menggunakan efek *fade-in* ketika pengunjung masuk melalui tombol perpustakaan.
- Efek suara membalik halaman menggunakan file audio tersendiri.

### 9. Bahasa Antarmuka
- Pilihan bahasa tersedia untuk Indonesia, English, Jepang, dan Korea.
- Pilihan bahasa disimpan di `localStorage`.
- Terjemahan diterapkan pada teks antarmuka yang tersedia di kamus terjemahan.
- **Konten cerita tidak otomatis diterjemahkan**; judul, isi, genre, dan data cerita tetap mengikuti teks yang ditulis pada `STORY_DATA`.
- Jika suatu teks antarmuka belum tersedia di kamus, teks tersebut dapat tetap tampil dalam bahasa aslinya.

### 10. Tampilan Responsif
- Layout menyesuaikan ukuran layar desktop dan perangkat mobile.
- Grid sampul menyesuaikan lebar layar.
- Tampilan popup, sampul, dan halaman baca memiliki aturan khusus untuk layar kecil.
- Efek animasi dikurangi ketika perangkat/browser mengaktifkan preferensi `prefers-reduced-motion`.

---

## Teknologi

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Struktur halaman, komponen, audio, dan video |
| CSS3 | Layout, warna, tipografi, animasi, dan responsivitas |
| JavaScript | Data cerita, navigasi, pemformatan teks, audio, dan progres membaca |
| localStorage | Menyimpan pilihan bahasa dan progres membaca di browser |
| Google Fonts | Memuat font Cormorant Garamond dan DM Sans |

Tidak ada framework JavaScript atau database server yang diperlukan untuk menjalankan fitur inti versi ini.

---

## Struktur Folder

Berikut struktur proyek yang digunakan. Pastikan nama file dan folder pada aset sama persis dengan path yang ditulis di dalam kode.

```text
Ruang Dmitrive Sky/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── assets/
    ├── cover/
    │   ├── andaikaubukanidola.jpg
    │   ├── eurikamilikkita.jpg
    │   └── ...
    │
    ├── tokoh/
    │   ├── andaikaubukanidola/
    │   │   ├── christian.jpg
    │   │   ├── kathrina.jpg
    │   │   └── ...
    │   ├── eurika/
    │   └── ...
    │
    ├── video/
    │   ├── welcome-characters.webm
    │   ├── andaikaubukanidola.mp4
    │   └── ...
    │
    ├── music/
    │   ├── sambutan.mp3
    │   ├── background.mp3
    │   └── page-flip.mp3
    │
    ├── ornaments/
    │   ├── welcome-button.png
    │   ├── andai.png
    │   ├── eurika.png
    │   └── ...
    │
    └── paper/
        ├── andai-paper.jpg
        ├── eurika-paper.jpg
        └── ...
```

Struktur di atas adalah panduan pengelompokan aset. Tidak semua cerita harus memiliki seluruh folder atau file tersebut. Gunakan hanya aset yang memang dipanggil oleh data dan kode.

### File utama

- `index.html` — struktur halaman sambutan, perpustakaan, menu pengaturan, popup detail, dan mode baca.
- `style.css` — seluruh styling dan animasi website.
- `script.js` — data cerita dan logika interaksi website.
- `README.md` — dokumentasi proyek.

---

## Menjalankan Website

### Menggunakan Acode di Android

1. Buat atau buka folder proyek `Ruang Dmitrive Sky`.
2. Pastikan `index.html`, `style.css`, dan `script.js` berada di folder utama yang sama.
3. Buat folder `assets` dan masukkan aset ke subfolder yang sesuai.
4. Periksa kembali semua path aset di `script.js` dan `index.html`.
5. Buka `index.html` melalui fitur Preview/Browser Acode.
6. Uji tombol masuk, musik, popup cerita, mode baca, dan navigasi halaman.

### Menggunakan komputer

Website dapat dijalankan dengan membuka `index.html` di browser modern. Untuk pengalaman pengembangan yang lebih konsisten, gunakan ekstensi server lokal seperti Live Server pada editor kode.

### Catatan pemutaran media

Browser dapat membatasi autoplay audio. Karena itu, musik perpustakaan dimulai melalui interaksi tombol **Masuk ke Perpustakaan**. Jika audio tetap tidak terdengar, periksa volume perangkat, izin browser, dan keberadaan file audio.

Google Fonts memerlukan koneksi internet agar font eksternal dapat dimuat. Jika tidak tersedia, browser akan menggunakan font pengganti.

---

## Menambahkan atau Mengubah Cerita

Seluruh data cerita dikelola melalui array `STORY_DATA` di dalam `script.js`.

Untuk menambahkan cerita:

1. Buka `script.js`.
2. Cari bagian `const STORY_DATA = [`.
3. Tambahkan objek cerita baru di dalam array tersebut.
4. Isi ID, judul, jenis, status, genre, path sampul, dan deskripsi.
5. Tambahkan prolog, tokoh, bab, atau bagian lain sesuai kebutuhan.
6. Letakkan file gambar, video, dan aset lain pada folder `assets`.
7. Pastikan setiap path sesuai dengan nama file sebenarnya.
8. Simpan dan muat ulang website.

### Contoh data cerita

```javascript
const STORY_DATA = [
  {
    id: "cerita-baru",
    title: "Judul Cerita Baru",
    subtitle: "Kalimat pendek yang mewakili cerita.",
    type: "Novel",
    genre: "Romance · Slice of Life",
    status: "On Going",

    cover: "assets/cover/cerita-baru.jpg",

    description: `
Deskripsi singkat cerita ditulis di sini.
Paragraf berikutnya dapat ditambahkan dengan satu baris kosong.
`,

    disclaimer: `
Tuliskan disclaimer cerita di sini.
`,

    prologue: `
Tuliskan prolog cerita di sini.
`,

    introVideo: "",
    introVideoCaption: "",

    characters: [
      {
        name: "Nama Lengkap Tokoh",
        nickname: "Nama Panggilan",
        photo: "assets/tokoh/cerita-baru/nama-tokoh.jpg",
        description: "Deskripsi tokoh."
      }
    ],

    chapters: [
      {
        title: "Bab 1 — Awal Cerita",
        text: `
Isi bab pertama ditulis di sini.
`
      },
      {
        title: "Bab 2 — Perjalanan",
        text: `
Isi bab kedua ditulis di sini.
`
      }
    ],

    epilogue: "",
    synopsis: ""
  }
];
```

> Contoh di atas adalah template. Ganti seluruh isi contoh dan path aset dengan data cerita milikmu.

### Keterangan properti

| Properti | Wajib? | Keterangan |
|---|---:|---|
| `id` | Ya | ID unik untuk cerita. Dipakai antara lain untuk progres membaca dan tema khusus. |
| `title` | Ya | Judul cerita. |
| `subtitle` | Tidak | Kalimat pendamping judul. |
| `type` | Disarankan | Jenis karya, misalnya Novel, One Shot, atau Short Story. |
| `genre` | Disarankan | Genre atau kategori cerita. |
| `status` | Disarankan | Status cerita, misalnya `On Going` atau `END`. |
| `cover` | Disarankan | Path gambar sampul. Jika tidak tersedia, kartu dapat menggunakan placeholder. |
| `description` | Disarankan | Deskripsi yang tampil pada popup detail cerita. |
| `disclaimer` | Tidak | Pernyataan atau catatan sebelum cerita dibaca. |
| `prologue` | Tidak | Prolog yang ditampilkan sebelum bab. |
| `introVideo` | Tidak | Path video perkenalan. Gunakan string kosong jika tidak digunakan. |
| `introVideoCaption` | Tidak | Keterangan di bawah video perkenalan. |
| `characters` | Tidak | Array data tokoh. |
| `chapters` | Disarankan | Array bab yang dibaca berurutan. |
| `epilogue` | Tidak | Epilog setelah bab. |
| `synopsis` | Tidak | Sinopsis yang ditampilkan menjelang bagian akhir buku. |

### Status cerita

Contoh nilai status:

```javascript
status: "On Going"
```

```javascript
status: "END"
```

Status `END` akan diprioritaskan di bagian atas perpustakaan. Status lain akan mengikuti setelahnya. Penulisan `END` tidak peka huruf besar/kecil pada proses pengurutan.

### Menambahkan bab

Setiap bab adalah objek dengan `title` dan `text`:

```javascript
chapters: [
  {
    title: "Bab 1 — Pertemuan",
    text: `
Narasi bab pertama.

Dialog dan paragraf berikutnya.
`
  },
  {
    title: "Bab 2 — Jarak",
    text: `
Isi bab kedua.
`
  }
]
```

Urutan objek dalam array `chapters` menentukan urutan bab ketika dibaca.

---

## Format Penulisan Cerita

Sistem pembaca memiliki pemformatan teks khusus. Gunakan pola berikut ketika menulis isi cerita.

### Paragraf dan baris baru

- Baris kosong di antara teks digunakan untuk memisahkan paragraf.
- Baris baru biasa dapat menjadi pergantian baris dalam paragraf.
- Teks panjang akan dibagi ke beberapa halaman oleh sistem pembaca.

### Format huruf

| Format | Penulisan | Hasil |
|---|---|---|
| Italic | `*teks*` | *teks* |
| Bold | `**teks**` | **teks** |
| Bold italic | `***teks***` | ***teks*** |

Contoh:

```text
Christian menatap langit malam.

*Entah kenapa, malam ini terasa berbeda.*

**Dia tidak ingin mengulang kesalahan yang sama.**

***Mungkin memang belum waktunya.***
```

### Blok teks rata tengah

Awali dan akhiri blok dengan garis miring `/` pada baris tersendiri.

```text
/Ada hal-hal yang tidak bisa dijelaskan
hanya dengan kata-kata./
```

Blok tersebut akan ditampilkan rata tengah dan mendukung format italic, bold, serta bold italic di dalamnya.

### Pesan digital/chat

Gunakan pola `Nama: *"pesan"*` pada satu baris.

```text
Christian: *"Lo sudah sampai rumah?"*
Kathrina: *"Sudah. Kamu sendiri?"*
```

Baris tersebut akan ditampilkan sebagai elemen pesan digital. Pesan dari pengirim bernama Christian memperoleh kelas tampilan khusus.

Komentar tanpa nama pengirim dapat ditulis dengan titik diikuti spasi:

```text
. *"Mereka kelihatan dekat sekali."*
```

### Dialog flashback

Gunakan tanda `-"..."`:

```text
-"Aku akan selalu mengingat hari itu."
```

### Teks dengan garis vertikal

Gunakan satu garis `|` di awal dan akhir teks:

```text
|Kalimat yang ingin diberi penekanan.|
```

Variasi format:

```text
i|Teks italic dengan garis vertikal.|
b|Teks bold dengan garis vertikal.|
ib|Teks bold italic dengan garis vertikal.|
```

### Pemisah adegan

Gunakan format berikut pada baris tersendiri:

```text
/༺ ────── ❦ ────── ༻/
```

Sistem juga mengenali penanda pemisah adegan internal/legacy tertentu. Untuk penulisan baru, gunakan format di atas dan periksa hasilnya melalui Preview.

---

## Pengaturan Aset

Semua path aset bersifat relatif terhadap lokasi `index.html`.

### Sampul cerita

Contoh:

```javascript
cover: "assets/cover/cerita-baru.jpg"
```

### Foto tokoh

Contoh:

```javascript
photo: "assets/tokoh/cerita-baru/nama-tokoh.jpg"
```

### Video perkenalan

Contoh:

```javascript
introVideo: "assets/video/cerita-baru.mp4"
```

Jika tidak menggunakan video:

```javascript
introVideo: ""
```

### Musik

File audio yang dipakai oleh struktur HTML dan JavaScript saat ini:

| File | Fungsi |
|---|---|
| `assets/music/sambutan.mp3` | Musik halaman sambutan |
| `assets/music/background.mp3` | Musik perpustakaan dan mode baca |
| `assets/music/page-flip.mp3` | Efek suara perpindahan halaman |

### Ornamen, kertas, dan tema khusus

`script.js` memiliki konfigurasi aset visual berdasarkan ID cerita, termasuk objek seperti `CHAPTER_ORNAMENTS`, `STORY_PAPERS`, dan `STORY_PAPERS_NIGHT`.

Jika ingin menambahkan tema visual khusus:
1. Siapkan aset yang dibutuhkan.
2. Tambahkan path pada konfigurasi yang sesuai di `script.js`.
3. Gunakan ID cerita yang konsisten.
4. Pastikan nama file dan ekstensi benar.
5. Periksa hasilnya di desktop dan mobile.

Beberapa cerita juga memiliki animasi sampul khusus berdasarkan ID. Menambahkan data cerita baru tidak otomatis membuat animasi khusus; animasi perlu diimplementasikan secara terpisah jika diinginkan.

---

## Penyimpanan dan Privasi

Website versi ini menggunakan `localStorage` browser untuk menyimpan:

- Bahasa antarmuka yang terakhir dipilih (`dmitriveLanguage`).
- Posisi halaman terakhir untuk setiap cerita, menggunakan key dengan awalan `dmitrive_reading_` dan ID cerita.

Konsekuensinya:

- Data tersimpan pada browser dan perangkat yang digunakan.
- Progres tidak otomatis tersinkronisasi ke perangkat lain.
- Menghapus data situs/browser dapat menghapus pilihan bahasa dan progres membaca.
- Membuka website pada browser atau profil pengguna yang berbeda dapat menghasilkan penyimpanan yang berbeda.
- Website belum menggunakan akun pengguna atau server database untuk sinkronisasi progres.

---

## Catatan Teknis dan Batasan

- Website merupakan aplikasi front-end statis; tidak memerlukan backend untuk fitur yang tersedia saat ini.
- Tidak ada sistem login pengguna pada versi ini.
- Progres membaca bersifat lokal, bukan tersimpan di akun online.
- Vote, komentar publik, atau fitur sosial lintas pengunjung memerlukan backend/database jika ingin datanya dibagikan kepada semua pengunjung.
- Pilihan bahasa mengubah antarmuka yang sudah memiliki entri terjemahan. Konten cerita tidak diterjemahkan otomatis.
- Autoplay audio/video dapat dibatasi oleh kebijakan browser dan pengaturan perangkat.
- Fullscreen video bergantung pada dukungan browser/perangkat.
- Google Fonts memerlukan koneksi internet; tampilan font dapat berubah ketika offline.
- Path file peka terhadap penulisan nama dan ekstensi, terutama ketika website dipindahkan ke server yang menggunakan sistem file case-sensitive.
- Hindari mengganti `id` cerita setelah progres membaca tersimpan, kecuali memang ingin memulai riwayat progres dengan ID baru.

---

## Pemecahan Masalah

### Sampul tidak muncul
- Pastikan file berada di folder yang benar.
- Periksa ejaan nama file dan ekstensi (`.jpg`, `.png`, atau lainnya).
- Periksa path pada properti `cover`.
- Pastikan huruf besar/kecil nama folder sesuai.

### Foto tokoh tidak muncul
- Periksa properti `photo` pada data tokoh.
- Pastikan file tersedia pada folder cerita yang benar.
- Pastikan path relatif dari `index.html`.

### Video perkenalan tidak tampil
- Periksa properti `introVideo`.
- Pastikan format video didukung browser.
- Pastikan file benar-benar tersedia.
- Jika video tidak digunakan, isi dengan string kosong (`""`).

### Musik tidak terdengar
- Periksa volume perangkat dan browser.
- Pastikan file MP3 tersedia pada folder `assets/music/`.
- Pastikan nama file sama persis.
- Coba tekan tombol masuk atau tombol putar musik sekali lagi.
- Perhatikan bahwa browser dapat membatasi pemutaran otomatis.

### Tombol Lanjutkan membaca tidak muncul
- Buka cerita dan pindah setidaknya satu halaman.
- Kembali ke perpustakaan, lalu buka detail cerita yang sama.
- Pastikan browser tidak memblokir penyimpanan lokal.
- Jangan mengganti `id` cerita jika ingin memakai progres yang sudah ada.

### Perubahan cerita tidak terlihat
- Simpan `script.js`.
- Muat ulang halaman/Preview.
- Jika browser masih menampilkan versi lama, lakukan refresh penuh atau bersihkan cache.
- Periksa Console browser jika ada pesan error JavaScript.

### Tampilan berbeda antara Preview dan browser
- Coba buka melalui browser modern.
- Pastikan semua aset ikut tersedia.
- Beberapa fitur media, terutama autoplay dan fullscreen, memiliki perilaku berbeda di setiap browser.

---

## Pengembangan Selanjutnya

Beberapa ide pengembangan yang dapat dipertimbangkan:

- Sistem akun dan sinkronisasi progres membaca berbasis backend.
- Fitur pencarian dan filter cerita berdasarkan genre atau status.
- Bookmark halaman dan penanda kutipan favorit.
- Riwayat bacaan yang dapat dikelola pembaca.
- Panel administrasi untuk menambah cerita tanpa mengedit `script.js` secara manual.
- Terjemahan konten cerita jika memang disiapkan dalam beberapa bahasa.
- Fitur komentar dan interaksi pembaca dengan database.
- Metadata tambahan seperti tanggal terbit, jumlah bab, dan pembaruan terakhir.

Daftar ini merupakan rencana/ide, bukan fitur yang sudah aktif pada versi saat ini.

---

## Kredit

**Ruang Dmitrive Sky**  
A little universe by **Dmitrive Sky**.

Dibuat sebagai ruang pribadi untuk menyimpan, memperkenalkan, dan membaca cerita.

© Dmitrive Sky. All rights reserved.

---

*Dokumentasi ini mengikuti struktur dan fitur yang terdapat pada berkas proyek saat dokumentasi dibuat. Jika kode atau struktur folder berubah, perbarui README ini agar tetap sesuai dengan versi website terbaru.*

PENANDA SESUAI FILE TINGGAL UBAH V=
<link rel="stylesheet" href="style.css?v=20261206-2">
<script src="script.js?v=20261206-2"></script>
<script src="firebase-account.js?v=20261206-2"></script>