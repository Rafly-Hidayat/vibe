# vibe

Backend API dengan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**. Perencanaan awal: [issue #2](https://github.com/Rafly-Hidayat/vibe/issues/2).

## Prasyarat

- [Bun](https://bun.sh) terpasang
- Server MySQL (lokal, Docker, atau layanan cloud)

## Menyiapkan lingkungan

1. Salin contoh variabel lingkungan dan sesuaikan kredensial MySQL:

   ```bash
   cp .env.example .env
   ```

2. Pasang dependensi:

   ```bash
   bun install
   ```

3. Buat database kosong di MySQL (nama mengikuti URL di `DATABASE_URL`, misalnya `vibe`).

4. Terapkan schema ke database (cocok untuk pengembangan):

   ```bash
   bun run db:push
   ```

   Untuk migrasi berkas SQL yang terkode: `bun run db:generate` lalu `bun run db:migrate`.

## Menjalankan

```bash
bun run dev
```

Server mendengarkan default di **http://localhost:3000** (ubah lewat `PORT` di `.env`).

## Endpoint ringkas

| Endpoint | Keterangan |
|----------|------------|
| `GET /` | Info singkat layanan |
| `GET /health` | Cek hidup aplikasi (tanpa DB) |
| `GET /health/db` | Cek koneksi MySQL (`SELECT 1`) |
| `GET /users` | Daftar baris dari tabel `users` (contoh integrasi Drizzle) |

## Skrip npm

| Skrip | Fungsi |
|-------|--------|
| `bun run dev` | Jalankan server dengan watch |
| `bun run start` | Jalankan sekali tanpa watch |
| `bun run db:push` | Sinkronkan schema ke DB (tanpa file migrasi) |
| `bun run db:generate` | Buat file migrasi SQL dari schema |
| `bun run db:migrate` | Jalankan migrasi |
| `bun run db:studio` | Buka Drizzle Studio |

## Variabel lingkungan

| Nama | Wajib | Keterangan |
|------|--------|------------|
| `DATABASE_URL` | Untuk rute dan migrasi yang mengakses DB | URL koneksi MySQL (`mysql://...`) |
| `PORT` | Tidak | Port HTTP (default `3000`) |
