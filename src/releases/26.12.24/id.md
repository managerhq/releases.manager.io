---
title: "Izin akses pengguna kini diberlakukan di lebih banyak tempat"
description: "Pembaruan keamanan untuk bisnis dengan lebih dari satu pengguna. Di beberapa tempat, Manager mengandalkan cara tidak menawarkan kepada pengguna apa yang tidak boleh dilakukannya. Kini Manager memeriksa lagi batasan yang Anda tetapkan saat permintaan tiba."
labels:
  "Delete": "Hapus"
  "Users": "Pengguna"
sourceHash: "097f54acedef"
---
Jika Anda memakai Manager bersama karyawan atau akuntan, Andalah yang menentukan apa yang boleh dilihat dan dilakukan setiap orang. Rilis ini menutup beberapa celah, yaitu tempat batasan itu berlaku di layar yang biasa dipakai orang, tetapi tidak terhadap permintaan yang dikirim langsung ke Manager.

Tidak ada yang tampak berbeda setelah Anda memperbarui, dan tidak seorang pun kehilangan akses yang sudah diberikan kepadanya.

::: action
Jika Anda menjalankan edisi server dan memiliki pengguna dengan akses terbatas, perbarui ke versi ini. Edisi cloud sudah diperbarui. Edisi desktop hanya memiliki satu pengguna dan tidak terdampak.
:::

## Apa yang diperketat

Ketika seorang pengguna tidak diizinkan melakukan sesuatu, Manager tidak menawarkannya: tabnya tidak muncul, atau tombol `Delete` tidak ada. Itu sudah cukup bagi semua orang yang memakai Manager dengan cara biasa.

Namun, orang yang gigih dan punya sedikit kemampuan teknis tidak harus memakai tombol. Ia bisa mengirim permintaan yang tidak pernah ditawarkan Manager kepadanya. Di beberapa tempat, Manager mengandalkan ketiadaan tombol itu dan tidak bertanya lagi apakah pengguna tersebut memang diizinkan.

Di tempat-tempat itu, Manager kini bertanya. Ibaratnya, tiket diperiksa bukan hanya di loket, tetapi juga di pintu masuk.

## Apa yang kini diperiksa

- **Menghapus.** Hanya pengguna yang Anda izinkan menghapus yang dapat menghapus. Ini mencakup satu catatan, penghapusan beberapa catatan sekaligus, dan penghapusan lampiran.
- **Membuat.** Pengguna yang boleh menyunting catatan yang sudah ada, tetapi tidak boleh membuat yang baru, tidak dapat membuat catatan lewat pintu belakang.
- **Tetap di wilayahnya sendiri.** Izin untuk satu jenis catatan tidak dapat dipakai untuk mengubah jenis catatan lain. Pengguna yang hanya boleh menyunting faktur penjualan tidak dapat menjangkau pelanggan, pengaturan, atau apa pun lainnya lewat layar faktur.
- **Melihat.** Layar yang tidak boleh dilihat seorang pengguna kini juga ditolak ketika hanya sebagiannya yang diminta, misalnya bagian halaman yang dimuat Manager secara terpisah.
- **Bisnis yang tepat.** Seorang pengguna hanya dapat bekerja di bisnis yang Anda tetapkan untuknya.

Aturan yang sama berlaku untuk token akses yang dipakai program lain.

## Apakah ada yang perlu Anda lakukan?

Bagi hampir semua orang: perbarui, dan selesai.

Meski begitu, ini saat yang baik untuk membuka `Users` dan meninjau siapa boleh melakukan apa. Panduan tentang [pengguna dan izin akses](https://guides.manager.io/admin/users-and-permissions/) menjelaskan pilihan-pilihannya satu per satu.

::: note Untuk pengembang
Program yang terhubung ke Manager dengan token akses tetap berjalan selama ia tidak melampaui izin token tersebut. Jika program itu berhenti setelah pembaruan ini, berarti selama ini ia membuat atau menghapus catatan tanpa pernah diberi izin untuk itu. Berikan izin yang diperlukan kepada token tersebut. Lihat [panduan API](https://guides.manager.io/admin/api/).
:::
