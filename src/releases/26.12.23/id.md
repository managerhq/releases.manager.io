---
title: "Bisnis yang sudah diperbaiki langsung terbuka"
navTitle: "Bisnis yang diperbaiki langsung terbuka"
description: "Setelah Manager meningkatkan atau memperbaiki berkas bisnis, kadang pesan galat yang lama tetap tampil sampai Anda memulai ulang Manager. Kini bisnis itu langsung terbuka."
sourceHash: "209551868144"
labels:
  "Upgrade": "Tingkatkan"
  "Corrupt Database": "Basis Data Rusak"
---
Perbaikan kecil untuk saat yang sudah cukup menegangkan.

## Apa yang terjadi sebelumnya

Sesekali, dan ini sangat jarang, Manager tidak dapat membuka sebuah bisnis dalam keadaannya saat itu, lalu menawarkan untuk membereskannya:

- Berkasnya memakai format lama dari generasi Manager terdahulu. Anda melihat tombol `Upgrade`.
- Berkasnya rusak, misalnya setelah ada masalah pada disk. Anda melihat `Corrupt Database` dan, bila memungkinkan, tombol `Repair`.

Anda mengeklik tombol itu, Manager mengerjakannya, lalu menampilkan lagi layar galat yang sama. Kesannya seperti perbaikannya gagal.

Padahal tidak. Bisnis Anda sudah ditingkatkan atau diperbaiki dengan benar. Manager hanya terus menampilkan apa yang dilihatnya sesaat sebelumnya, dan begitu terus sampai Anda menutup dan memulainya ulang.

## Apa yang terjadi sekarang

Begitu peningkatan atau perbaikan selesai, Manager memeriksa berkas itu dari awal lagi. Bisnis langsung terbuka.

**Mengapa ini penting:** ketika perbaikan tampak gagal, orang mencoba lagi, atau mengambil cadangan lama yang sebenarnya tidak diperlukan. Kini apa yang Anda lihat sesuai dengan apa yang benar-benar terjadi.

Tidak ada yang berubah untuk bisnis yang terbuka dengan normal, yaitu hampir semua bisnis, hampir sepanjang waktu. Perbaikan tetap sebaiknya menjadi pilihan terakhir, bukan rencana Anda: panduan tentang [pencadangan](https://guides.manager.io/admin/backup/) menunjukkan cara agar Anda selalu terlindungi.
