---
title: "Izin pengguna kini dikuatkuasakan di lebih banyak tempat"
description: "Kemas kini keselamatan untuk perniagaan yang mempunyai lebih daripada seorang pengguna. Di beberapa tempat, Manager bergantung pada tidak menawarkan kepada pengguna apa yang tidak boleh mereka lakukan. Kini ia menyemak semula had yang anda tetapkan apabila permintaan itu tiba."
labels:
  "Delete": "Hapus"
  "Users": "Pengguna"
sourceHash: "097f54acedef"
---
Jika anda berkongsi Manager dengan kakitangan atau akauntan, andalah yang menentukan apa yang boleh dilihat dan dilakukan oleh setiap orang. Keluaran ini menutup beberapa celah di mana had tersebut dipatuhi pada skrin yang biasa digunakan orang, tetapi tidak terhadap permintaan yang dihantar terus kepada Manager.

Tiada apa-apa yang kelihatan berbeza selepas anda mengemas kini, dan tiada sesiapa kehilangan akses yang telah diberikan kepada mereka.

::: action
Jika anda menggunakan edisi pelayan dan mempunyai pengguna dengan akses terhad, kemas kini kepada versi ini. Edisi awan sudah pun dikemas kini. Edisi desktop mempunyai seorang pengguna sahaja dan tidak terjejas.
:::

## Apa yang diperketat

Apabila seseorang pengguna tidak dibenarkan melakukan sesuatu, Manager tidak menawarkannya: tab itu tiada, atau butang `Delete` tidak kelihatan. Itu memadai untuk semua orang yang menggunakan Manager secara biasa.

Tetapi orang yang nekad dan mempunyai sedikit kemahiran teknikal tidak perlu menggunakan butang. Mereka boleh menghantar kepada Manager permintaan yang tidak pernah ditawarkan kepada mereka. Di beberapa tempat, Manager bergantung pada ketiadaan butang itu dan tidak bertanya sekali lagi sama ada pengguna itu dibenarkan.

Di tempat-tempat itu, ia kini bertanya. Anggaplah ia seperti memeriksa tiket di pintu masuk, bukan sahaja di kaunter tiket.

## Apa yang kini disemak

- **Menghapus.** Hanya pengguna yang anda benarkan menghapus boleh menghapus. Ini meliputi rekod tunggal, menghapus beberapa rekod sekali gus, dan membuang lampiran.
- **Mencipta.** Pengguna yang boleh menyunting rekod sedia ada, tetapi tidak boleh mencipta rekod baharu, tidak dapat mencipta rekod melalui pintu belakang.
- **Kekal dalam bidang sendiri.** Izin bagi satu jenis rekod tidak boleh digunakan untuk mengubah jenis rekod yang lain. Pengguna yang hanya boleh menyunting invois jualan tidak dapat mencapai pelanggan, tetapan atau apa-apa lagi melalui skrin invois.
- **Memapar.** Skrin yang tidak boleh dipapar oleh seseorang pengguna kini juga ditolak apabila hanya sebahagian daripadanya diminta, seperti bahagian halaman yang dimuatkan oleh Manager secara berasingan.
- **Perniagaan yang betul.** Seseorang pengguna hanya boleh bekerja dalam perniagaan yang anda tugaskan kepadanya.

Peraturan yang sama terpakai kepada token akses yang digunakan oleh program lain.

## Adakah anda perlu berbuat apa-apa?

Bagi hampir semua orang: kemas kini, dan itu sahaja.

Namun ini masa yang baik untuk membuka `Users` dan menyemak siapa boleh berbuat apa. Panduan tentang [pengguna dan izin](https://guides.manager.io/admin/users-and-permissions/) menerangkan pilihan-pilihannya satu demi satu.

::: note Untuk pembangun
Program yang bersambung kepada Manager dengan token akses akan terus berfungsi selagi ia kekal dalam lingkungan izin token tersebut. Jika ia terhenti selepas kemas kini ini, bermakna ia mencipta atau menghapus rekod tanpa diberi izin itu. Berikan token tersebut izin yang diperlukannya. Lihat [panduan API](https://guides.manager.io/admin/api/).
:::
