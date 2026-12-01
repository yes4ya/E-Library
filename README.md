# E-Library

Landing page untuk aplikasi perpustakaan digital sekolah. Awalnya proyek magang, sekarang saya rapikan dan lanjutkan sebagai portofolio frontend.

![Beranda](docs/beranda.png)

## Isi

- **Beranda**: marquee sampul buku, logo berputar, daftar fitur dengan animasi Lottie, bagian tentang, buku populer, testimoni (carousel), FAQ, dan ajakan unduh aplikasi.
- **Katalog** (`/katalog`): cari buku berdasarkan judul, filter kategori dan jenjang (SD, SMP, SMA), urutkan, lalu buka detail buku. Filter tersimpan di URL, jadi hasil pencarian bisa dibagikan.
- **Masuk dan Daftar** (`/masuk`, `/daftar`): form dengan validasi dan indikator kekuatan kata sandi.
- Halaman 404.

Belum ada backend. Data buku, testimoni, dan login masih data contoh untuk keperluan demo.

![Katalog](docs/katalog.png)

## Teknologi

- React 18 + Vite
- Tailwind CSS
- React Router
- Framer Motion dan Lottie untuk animasi
- Embla Carousel untuk testimoni

## Menjalankan

Butuh Node.js 18 ke atas.

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:5173`.

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Struktur folder

```
src/
  assets/        sampul buku, logo, file animasi Lottie
  components/    navbar, footer, kartu buku, modal
    home/        bagian-bagian halaman beranda
  context/       notifikasi (toast)
  data/          data buku untuk katalog
  pages/         Beranda, Katalog, Masuk/Daftar, 404
  styles/        CSS global
```

## Catatan

Sampul buku dipakai hanya untuk keperluan tampilan portofolio dan tetap milik penerbitnya masing-masing.
