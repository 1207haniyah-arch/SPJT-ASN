# Kebijakan Keamanan — SPJT Kendaraan ASN

## Prinsip
1. **Tidak ada rahasia di repositori.** URL server, API key, token, dan password tidak pernah di-commit. Konfigurasi diisi saat deploy (`frontend/js/00-config.js` atau Script Properties), dan berkas `.env` diabaikan oleh `.gitignore`.
2. **Frontend hanya wadah tampilan.** Browser tidak memegang hak istimewa apa pun; semua aturan akses ditegakkan di sisi server/database.
3. **Hak akses minimum.** Pengunjung tanpa login tidak bisa membaca data; setiap peran hanya mendapat izin yang dibutuhkan.
4. **Data demo saja di repo publik.** Data asli instansi tidak pernah diunggah ke GitHub.

## Penerapan di aplikasi ini
- **Middleware Next.js** menolak akses ke halaman admin tanpa sesi; redirect setelah login hanya ke path internal (mencegah *open redirect*).
- **Row Level Security** di `supabase/04_rls.sql`: dashboard publik hanya lewat view ringkas, tabel rinci & penulisan khusus pengguna login.
- `SUPABASE_SERVICE_ROLE_KEY` hanya dipakai di API route sisi server (impor Excel), tidak pernah dikirim ke browser (tanpa prefix `NEXT_PUBLIC_`).
- Variabel lingkungan disimpan di `.env.local` / Netlify, bukan di repo (lihat `.env.example`).

## Kunci Supabase: anon vs service_role
| Kunci | Boleh di browser? | Keterangan |
|---|---|---|
| `anon` / publishable | Ya | Kunci publik; tanpa login hanya mendapat apa yang diizinkan policy RLS (di sini: tidak ada). |
| `service_role` / secret | **Tidak pernah** | Melewati RLS. Hanya untuk skrip server/admin, disimpan sebagai secret. |

## Lapisan lain
- Escape HTML untuk setiap teks dari data (mencegah XSS); tidak ada `eval` atas input pengguna.
- Impor Excel divalidasi per kolom sebelum dikirim ke server; baris anomali dipisahkan, bukan disimpan.
- Sesi login memakai JWT Supabase dengan masa berlaku terbatas; tombol *Keluar* menghapus sesi lokal.
- Audit trail untuk perubahan data penting.

## Melaporkan celah keamanan
Mohon jangan membuka *issue* publik. Hubungi pemilik repositori melalui pesan GitHub/LinkedIn.
