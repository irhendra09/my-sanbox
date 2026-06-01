# Sandbox Undangan Digital

Tempat ini digunakan untuk merancang dan menguji tema undangan digital sebelum diimplementasikan ke sistem utama.

## Cara Membuat Tema Baru

1. Buat folder baru di dalam `app/sandbox/`, misalnya `app/sandbox/rustic/`.
2. Buat file `page.tsx` di dalam folder tersebut.
3. Gunakan struktur data `Invitation` dari `@/lib/types/invitation` untuk memastikan kompatibilitas.
4. Salin contoh dari `app/sandbox/elegant/page.tsx` sebagai titik awal.

## Tips Pengembangan

- **Tailwind CSS**: Gunakan utility classes untuk styling yang cepat.
- **Interaktivitas**: Gunakan `useState` untuk elemen seperti tombol buka undangan atau modal.
- **Data Dummy**: Pastikan data dummy mencakup semua field yang mungkin digunakan agar tidak ada error saat implementasi nyata.
- **Aset Gambar**: Untuk sandbox, gunakan URL gambar langsung (seperti Unsplash) menggunakan tag `<img>` agar tidak perlu konfigurasi `next.config.js`.

## Struktur Data Utama (`InvitationContent`)

Pastikan tema Anda dapat menangani field-field berikut:
- `bride_name`, `bride_nickname`, `bride_photo`
- `groom_name`, `groom_nickname`, `groom_photo`
- `cover_photo`
- `music_url`
- `akad_time`, `reception_time`
- `venue_name`, `venue_address`, `maps_url`
- `quote`, `quote_source`
- `gallery` (array of strings)
- `bank_name`, `bank_account_name`, `bank_account_number`
