# Panduan Situs Angkatan AFFEKTUS FIDELITAS di GitHub Pages

Isi paket ini:
- `index.html` : situs lengkap (tampilan, animasi, mode admin)
- `data.json`  : seluruh isi situs (kabar, agenda termasuk libur dan cuti bersama 2027, jadwal, tugas, anggota, kas, pengurus, tautan)
- `logo.png`   : logo angkatan (ikon tab browser)
- `PANDUAN.md` : panduan ini (tidak wajib diunggah)
- Folder `foto` akan dibuat otomatis oleh situs saat admin mengunggah dokumentasi galeri

Catatan: nama menu GitHub bisa sedikit berbeda dari tulisan di bawah karena tampilannya sering berubah. Cari menu dengan nama yang mirip.

---

## BAGIAN A. Memasang situs (sekitar 10 menit, sekali saja)

### A1. Buat akun GitHub
1. Buka https://github.com lalu klik **Sign up**.
2. Isi email, kata sandi, dan nama pengguna (username). Username ini akan menjadi bagian alamat situs, jadi pilih yang rapi, misalnya `bk2025unlam`.
3. Verifikasi email yang dikirim GitHub.

### A2. Buat repositori (tempat menyimpan file situs)
1. Setelah masuk, klik tombol **+** di kanan atas lalu **New repository**.
2. **Repository name**: `affektus` (huruf kecil, tanpa spasi).
3. Pilih **Public**. Wajib Public agar GitHub Pages gratis dan situs bisa dibuka semua orang.
4. Centang **Add a README file** (supaya repo langsung punya isi), lalu klik **Create repository**.

### A3. Unggah file situs
1. Di halaman repositori, klik **Add file** lalu **Upload files**.
2. Seret `index.html`, `data.json`, dan `logo.png` ke kotak unggah. Jangan unggah dalam bentuk ZIP: ekstrak dulu, lalu seret file-filenya.
3. Tunggu sampai ketiganya tampil di daftar, lalu klik **Commit changes** (tombol hijau di bawah).

### A4. Aktifkan GitHub Pages
1. Di repositori, klik **Settings** (tab paling kanan).
2. Di menu kiri, klik **Pages**.
3. Pada **Build and deployment** → **Source**, pilih **Deploy from a branch**.
4. Pada **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1 sampai 3 menit, lalu muat ulang halaman Settings → Pages. Akan muncul tulisan *Your site is live at ...*

Alamat situsmu berbentuk:
`https://USERNAME.github.io/affektus/`
(ganti USERNAME dengan username GitHub-mu).

### A5. Cek situs
1. Buka alamat di atas. Kalau tampil 404, tunggu 2 menit lalu muat ulang (Ctrl+F5).
2. Pastikan logo, menu, dan semua panel tampil. Kirim alamat itu ke grup angkatan. Siapa pun bisa membukanya tanpa login.

---

## BAGIAN B. Menjadi admin (sekali saja per perangkat)

Admin berarti orang yang boleh mengubah isi situs. Kuncinya adalah **token akses GitHub**, yaitu semacam kata sandi khusus untuk satu repositori.

### B1. Buat token
1. Klik foto profilmu di kanan atas GitHub → **Settings**.
2. Gulir ke bawah di menu kiri, klik **Developer settings**.
3. Klik **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
4. Isi:
   - **Token name**: `Admin situs angkatan`
   - **Expiration**: pilih masa berlaku, misalnya 90 hari atau 1 tahun. Catat tanggalnya. Setelah itu token mati dan kamu perlu membuat yang baru.
   - **Repository access**: pilih **Only select repositories**, lalu pilih `affektus`.
   - **Permissions** → **Repository permissions** → cari **Contents**, ubah menjadi **Read and write**. Izin lain biarkan.
5. Klik **Generate token**.
6. **Salin token yang muncul sekarang juga** (dimulai `github_pat_...`). Token hanya ditampilkan sekali. Simpan sementara di catatan pribadi, jangan kirim ke grup.

### B2. Masuk mode admin di situs
1. Buka situsmu, klik tombol **Admin** (ikon perisai) di kanan atas.
2. Isi:
   - **Repositori**: `USERNAME/affektus`
   - **Token admin GitHub**: tempel token tadi
   - **Ingat di perangkat ini**: centang hanya jika itu HP atau laptop pribadimu. Kalau tidak dicentang, kamu harus menempel token lagi setiap membuka situs.
3. Klik **Masuk**. Kalau berhasil muncul pesan "Mode admin aktif".

### B3. Cara mengisi dan mengubah data
Di mode admin, tiap panel punya tombol:
- **+ Tambah ...** untuk menambah (kabar, agenda, jadwal, tugas, anggota, transaksi kas, pengurus, tautan).
- **Ubah** dan **Hapus** pada tiap item. Hapus meminta ketukan kedua ("Yakin hapus?").
- Di panel Anggota ada **Tempel banyak nama**: tempel daftar nama, satu nama per baris, maksimal 100 sekali.
- Di panel **Jadwal** ada dua tombol: **PDF Kelas A** dan **PDF Kelas B**. Masing-masing mengunduh jadwal satu kelas dalam satu halaman 9:16. Tombol aktif setelah jadwal kelasnya terisi, dan bisa dipakai semua pengunjung, tidak hanya admin.
- Ikon **roda gigi** membuka Pengaturan situs: saldo awal kas, target dan jumlah iuran, bulan iuran, dan tombol label "contoh".
- Ikon **kunci** untuk melupakan token di perangkat itu.
- Klik **Admin** lagi untuk keluar dari mode admin.

Setiap kali menekan **Simpan**, situs menyimpan perubahan ke GitHub. Kamu langsung melihatnya di layarmu, sedangkan orang lain melihatnya setelah sekitar 1 sampai 2 menit.

### B4. Mengganti data contoh menjadi data asli
Saat pertama, isi situs masih contoh. Urutan yang disarankan:
1. Panel **Tentang**: isi nama pengurus (Ubah) dan tautan grup, Drive, Instagram, surel (alamat harus diawali `https://`).
2. Panel **Anggota**: hapus nama contoh atau pakai Ubah, lalu **Tempel banyak nama** untuk memasukkan nama asli.
3. Panel **Jadwal, Agenda, Tugas, Kabar, Kas**: ubah atau hapus data contoh, lalu tambahkan yang asli.
4. Terakhir buka **Pengaturan situs** (roda gigi) dan matikan label "contoh".

---

## BAGIAN C. Menambah admin lain (pengurus)

1. Di repositori, buka **Settings** → **Collaborators** → **Add people**.
2. Masukkan username GitHub temannya lalu pilih **Write** atau **Add**. Teman itu harus menerima undangan lewat email atau di github.com/notifications.
3. Teman itu membuat token sendiri. Karena repositori milik akunmu, token jenis *Fine-grained* biasanya tidak bisa dipakai untuk repositori milik orang lain. Mintalah ia memakai **Personal access tokens → Tokens (classic)** → **Generate new token (classic)** dengan centang izin **public_repo**, lalu pakai di Bagian B2.
4. Untuk mencabut akses seseorang, hapus ia dari Collaborators.

Alternatif yang lebih rapi: bikin satu akun GitHub khusus angkatan dan simpan kredensialnya hanya untuk pengurus inti.

---

## BAGIAN D. Cara kerja dan batasan

- Data tersimpan di file `data.json` di repositori. Tiap penyimpanan di mode admin membuat satu catatan perubahan (commit) yang bisa dilihat di tab **Commits**. Kalau ada kesalahan, kamu bisa mengembalikan versi lama dari sana.
- Perubahan baru tampil untuk pengunjung dalam 1 sampai 2 menit.
- Centang tugas, pilihan "Rasamu hari ini", dan tema terang/gelap tersimpan di browser masing-masing, tidak ikut ke perangkat lain.
- Unduhan PDF jadwal dan gambar menfess dibuat langsung di browser dari data situs. Pustaka PDF dan gambar latar menfess sudah ada di dalam `index.html`, jadi tidak perlu koneksi tambahan atau file lain. Satu-satunya yang dimuat dari internet adalah font Google Fonts. Kalau gagal dimuat, tampilan dan hasil unduhan memakai font cadangan.
- Unduhan di HP: file tersimpan di folder Unduhan. Di iPhone, file bisa terbuka dulu di tab baru, lalu simpan lewat tombol Bagikan.
- Foto galeri belum bisa diunggah dari mode admin. Album masih berupa kartu berwarna.
- Situs dan repositori bersifat **publik**. Siapa pun yang punya link bisa melihat isinya, termasuk saldo kas dan nama anggota. Hindari data yang tidak boleh dilihat umum, misalnya nomor telepon, alamat, atau NIM lengkap.
- Batas GitHub Pages cukup longgar untuk situs seukuran ini (ukuran situs sekitar 1 GB, lalu lintas sekitar 100 GB per bulan, bersifat batas lunak). Cek dokumentasi GitHub Pages kalau ingin memastikan angka terbarunya.

---

## BAGIAN E. Kalau ada masalah

| Masalah | Penyebab dan cara mengatasi |
|---|---|
| Alamat situs menampilkan 404 | Tunggu 2-3 menit setelah mengaktifkan Pages. Pastikan file bernama persis `index.html` ada di folder utama repo, bukan di dalam folder lain. |
| Tombol Admin menolak token ("Token ditolak") | Token salah salin, sudah kedaluwarsa, atau izin Contents belum **Read and write**. Buat token baru (B1). |
| "Repositori atau data.json tidak ditemukan" | Nama repositori salah ketik (harus `username/affektus`), atau token belum diberi akses ke repositori itu. |
| Saya sudah simpan, tapi teman belum melihat perubahan | Tunggu 1-2 menit lalu muat ulang paksa (Ctrl+F5 di laptop, atau tutup dan buka lagi di HP). |
| "Data baru saja diubah orang lain" | Dua admin menyimpan bersamaan. Ulangi menekan Simpan. |
| Token hilang atau bocor | Buka GitHub → Settings → Developer settings → Personal access tokens, klik token itu lalu **Delete** atau **Revoke**. Buat token baru. |
| Tampilan berantakan setelah saya edit `index.html` sendiri | Unggah ulang `index.html` asli dari paket ini. Untuk mengubah isi, pakai mode admin atau edit `data.json`, jangan `index.html`. |

---

## BAGIAN F. Mengedit `data.json` secara manual (opsional)

Kalau mode admin sedang tidak bisa dipakai:
1. Buka repositori → klik file `data.json` → klik ikon pensil (**Edit this file**).
2. Ubah isinya dengan hati-hati. Jaga tanda kutip `"`, koma `,`, dan kurung `[ ]` `{ }` tetap utuh.
3. Klik **Commit changes**. Kalau ada kesalahan format, situs akan memakai data contoh bawaan sampai file diperbaiki.

---

## BAGIAN G. Mengaktifkan menfess anonim (opsional)

Situs GitHub tidak punya server, jadi pesan menfess tidak disimpan di situs. Pesan dikirim ke layanan formulir gratis dan masuk ke email admin. Sebelum langkah ini selesai, tombol **Kirim anonim** di Beranda tetap nonaktif.

1. Buka https://formspree.io, buat akun, lalu **New form**. Isi nama form (misalnya "Menfess BK 2025") dan email penerima, yaitu email admin yang akan membaca pesan.
2. Salin alamat formulir yang berbentuk `https://formspree.io/f/xxxxxxxx`.
3. Di situs, masuk mode admin, klik ikon **roda gigi**, isi kolom **Alamat penerima menfess**, lalu **Simpan**.
4. Coba kirim satu menfess dari Beranda, lalu cek email admin (cek juga folder spam).

Yang perlu diketahui:
- Pesan hanya muncul di email admin. Kotak masuk di situs sengaja tidak menampilkan isinya, karena situsnya publik.
- Untuk membuatnya jadi gambar: masuk mode admin, buka Beranda, lalu di kartu menfess cari kotak **Buat gambar dari pesan**. Tempel pesan dari email (isi "Untuk" kalau perlu), klik **Unduh gambar**. Hasilnya PNG 1080 x 1920 (9:16) berupa kertas catatan di tengah latar, siap diunggah ke story.
- Pengirim melihat pratinjau gambarnya di kartu menfess sebelum mengirim.
- Pengirim tidak diminta nama. Layanan formulir tetap bisa mencatat data teknis seperti alamat IP, jadi jangan menjanjikan anonimitas mutlak.
- Paket gratis layanan formulir punya batas jumlah kiriman per bulan. Cek halaman harga mereka untuk angka terbarunya.
- Ada jeda 30 detik antar kiriman dari satu perangkat. Ini hanya pengaman ringan, bukan perlindungan penuh dari spam.
- Layanan lain yang menerima kiriman JSON juga bisa dipakai. Isi kirimannya: `{"pesan": "...", "untuk": "..."}`.

---

## BAGIAN H. Tautan di Kabar dan dokumentasi di Galeri

### H1. Menaruh tautan di Kabar
1. Masuk mode admin, buka panel **Kabar**, klik **+ Tambah kabar** (atau **Ubah** pada kabar yang ada).
2. Isi kolom **Tautan** dengan alamat yang diawali `https://`, misalnya folder Google Drive, formulir, atau tautan grup.
3. Isi **Tulisan tombol tautan** kalau mau mengganti tulisan bawaan "Buka tautan", misalnya "Buka folder materi".
4. Simpan. Di kabar itu akan muncul tombol yang membuka tautan di tab baru. Kalau kolom tautan dikosongkan, tombol tidak tampil.

### H2. Menaruh dokumentasi di Galeri
1. Masuk mode admin, buka panel **Galeri**, klik **+ Tambah dokumentasi**. Kamu juga bisa membuka satu album lalu klik **+ Tambah ke album ini**.
2. Pilih **Album**, isi **Keterangan** dan **Tanggal**, lalu pilih **Foto** dari HP atau laptop.
3. Kalau dokumentasinya ada di tempat lain (Google Drive, Instagram), isi kolom **Tautan dokumentasi lain**. Foto boleh dikosongkan kalau tautan diisi.
4. Klik **Simpan**. Foto otomatis diperkecil di browser (maksimal 1400 piksel) supaya situs tetap ringan, lalu disimpan ke folder `foto` di repositori GitHub-mu.
5. Album yang sudah berisi akan menampilkan foto sampulnya. Ketuk album untuk melihat semua dokumentasinya, dan ketuk fotonya untuk membuka ukuran penuh.
6. **Ubah** dan **Hapus** tersedia di tiap dokumentasi. Menghapus dokumentasi juga menghapus file fotonya dari repositori.

Yang perlu diketahui:
- Setelah foto diunggah, GitHub Pages butuh sekitar 1 sampai 2 menit sebelum foto terlihat di perangkat lain. Di perangkatmu sendiri foto langsung tampil.
- Token admin cukup memakai izin **Contents: Read and write** yang sama seperti sebelumnya. Tidak perlu izin tambahan.
- Satu repositori GitHub nyaman menampung ratusan foto berukuran ini. Kalau foto sudah sangat banyak, pakai tautan Google Drive untuk sisanya.
- Hanya tautan yang diawali `https://` yang diterima.

---

Selamat memakai, dan semoga lancar untuk Affektus Fidelitas.


## Bagian I. Menjadikan situs sebagai aplikasi (PWA dan APK)

Paket ini sudah berisi `manifest.webmanifest`, `sw.js`, dan ikon (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`). Upload semuanya ke repo bersama `index.html` (jangan menimpa `data.json`).

**Pasang tanpa APK**
- Android (Chrome): menu ⋮ lalu "Instal aplikasi".
- iPhone (Safari): Bagikan lalu "Tambah ke Layar Utama".
- Laptop (Chrome/Edge): ikon instal di bilah alamat.

**Buat APK (Android)**
1. Buka pwabuilder.com, tempel alamat situs, tekan Start.
2. Package for stores, lalu Android, lalu Other Android.
3. Nama: Affektus Fidelitas. Package ID: io.github.loues_arc.fidelitas. Generate, lalu Download.
4. Pasang file .apk di HP (izinkan instal dari sumber tidak dikenal). Simpan file keystore dari zip, jangan dibagikan.

Data tetap diambil dari situs, jadi perubahan admin langsung ikut tanpa membuat APK baru. Saat offline, aplikasi menampilkan data terakhir yang pernah dimuat.
