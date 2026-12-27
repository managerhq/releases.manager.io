---
title: "Izin akses pengguna kini tanpa celah"
navTitle: "Izin akses pengguna tanpa celah"
description: "Pembaruan keamanan untuk bisnis dengan lebih dari satu pengguna. Batasan yang Anda tetapkan untuk setiap pengguna kini diperiksa ulang setiap kali, lewat jalan apa pun sebuah permintaan sampai ke Manager."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Hapus"
  "Users": "Pengguna"
---
Jika Anda memakai Manager bersama karyawan atau akuntan, Andalah yang menentukan apa yang boleh dilihat dan dilakukan setiap orang. Rilis ini memastikan batasan itu berlaku dalam setiap situasi, bukan hanya di layar yang biasa dipakai orang.

Tidak ada yang tampak berbeda setelah Anda memperbarui, dan tidak seorang pun kehilangan akses yang sudah diberikan kepadanya.

::: action
Jika Anda menjalankan edisi server dan memiliki pengguna dengan akses terbatas, perbarui ke versi ini. Edisi cloud sudah diperbarui. Edisi desktop hanya memiliki satu pengguna dan tidak terdampak.
:::

## Apa yang diperketat

Ketika seorang pengguna tidak diizinkan melakukan sesuatu, Manager tidak menawarkannya: tabnya tidak muncul, atau tombol `Delete` tidak ada. Itu sudah cukup bagi semua orang yang memakai Manager dengan cara biasa.

Namun, orang yang gigih dan punya sedikit kemampuan teknis tidak harus memakai tombol. Ia bisa mengirim permintaan yang tidak pernah ditawarkan Manager kepadanya. Di beberapa tempat, Manager mengandalkan ketiadaan tombol itu dan tidak bertanya lagi apakah pengguna tersebut memang diizinkan.

Kini Manager selalu bertanya. Ibaratnya, tiket diperiksa bukan hanya di loket, tetapi juga di pintu masuk.

## Apa yang kini diperiksa setiap kali

- **Menghapus.** Hanya pengguna yang Anda izinkan menghapus yang dapat menghapus. Ini mencakup satu catatan, penghapusan beberapa catatan sekaligus, dan penghapusan lampiran.
- **Membuat.** Pengguna yang boleh menyunting catatan yang sudah ada, tetapi tidak boleh membuat yang baru, tidak dapat membuat catatan lewat pintu belakang.
- **Tetap di wilayahnya sendiri.** Izin untuk satu jenis catatan tidak dapat dipakai untuk mengubah jenis catatan lain. Pengguna yang hanya boleh menyunting faktur penjualan tidak dapat menjangkau pelanggan, pengaturan, atau apa pun lainnya lewat layar faktur.
- **Melihat.** Layar yang tidak boleh dilihat seorang pengguna ditolak dalam segala bentuknya, termasuk bagian halaman yang dimuat Manager secara terpisah.
- **Bisnis yang tepat.** Seorang pengguna hanya dapat bekerja di bisnis yang Anda tetapkan untuknya.

Aturan yang sama berlaku untuk token akses yang dipakai program lain.

## Apakah ada yang perlu Anda lakukan?

Bagi hampir semua orang: perbarui, dan selesai.

Meski begitu, ini saat yang baik untuk membuka `Users` dan meninjau siapa boleh melakukan apa. Panduan tentang [pengguna dan izin akses](https://guides.manager.io/admin/users-and-permissions/) menjelaskan pilihan-pilihannya satu per satu.

::: note Untuk pengembang
Program yang terhubung ke Manager dengan token akses tetap berjalan selama ia tidak melampaui izin token tersebut. Jika program itu berhenti setelah pembaruan ini, berarti selama ini ia membuat atau menghapus catatan tanpa pernah diberi izin untuk itu. Berikan izin yang diperlukan kepada token tersebut. Lihat [panduan API](https://guides.manager.io/admin/api/).
:::
