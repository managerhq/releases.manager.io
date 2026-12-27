---
title: "Login lebih aman, dan program yang sibuk tidak terlalu memperlambat Manager"
description: "Keluar dan mengganti kata sandi kini berlaku di semua perangkat tempat Anda masuk. Dan ketika program lain membanjiri Manager dengan permintaan, permintaan itu kini bergiliran, sehingga orang yang sedang memakai Manager tidak terlalu terhambat."
strings:
  "A copy of the laptop's login": "Salinan login laptop"
  "Before": "Dulu"
  "Change password on the office computer": "Ganti kata sandi di komputer kantor"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Semua perangkat harus masuk lagi dengan kata sandi yang baru. Dulu, perangkat yang sudah masuk sama sekali tidak terpengaruh oleh pengaturan ulang."
  "Laptop": "Laptop"
  "Log out on the laptop": "Keluar di laptop"
  "Logged in": "Masuk"
  "Logged out": "Keluar"
  "Now": "Sekarang"
  "Office computer": "Komputer kantor"
  "Phone": "Ponsel"
  "Pick one of the three to see what happens to each device.": "Pilih salah satu dari ketiganya untuk melihat apa yang terjadi pada setiap perangkat."
  "Refused": "Ditolak"
  "Reset a forgotten password": "Atur ulang kata sandi yang terlupa"
  "Start again": "Mulai lagi"
  "Still works": "Masih berfungsi"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Laptop tetap dikeluarkan, dulu maupun sekarang, dan perangkat Anda yang lain tidak diusik. Perbedaannya ada di balik layar: dulu, laptop hanya melupakan loginnya, dan salinan login itu masih akan diterima. Kini login itu sendiri yang dibatalkan."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Komputer kantor, tempat Anda melakukan penggantian, tetap masuk. Laptop dan ponsel harus masuk lagi dengan kata sandi yang baru. Dulu, keduanya terus saja berjalan seperti biasa."
  "What do you do?": "Apa yang Anda lakukan?"
  "You are logged in on three devices": "Anda masuk di tiga perangkat"
labels:
  "Logout": "Keluar"
sourceHash: "3e71089c334a"
---
Tiga perbaikan untuk bisnis yang memakai Manager secara online: edisi cloud dan edisi server. Dua di antaranya membuat login Anda lebih aman. Satu lagi membuat orang tidak terlalu terhambat selagi program lain sibuk bekerja dengan Manager.

## Mengganti kata sandi mengeluarkan Anda dari perangkat lain

Alasan paling umum mengganti kata sandi adalah kekhawatiran bahwa orang lain mengetahuinya. Sampai sekarang, mengganti kata sandi tidak berpengaruh apa-apa pada siapa pun yang sudah telanjur masuk. Mereka tetap saja berada di dalam.

Mulai versi ini:

- **Ganti kata sandi Anda**, dan Anda dikeluarkan dari semua perangkat lain. Perangkat tempat Anda melakukan penggantian tetap masuk.
- **Atur ulang kata sandi yang terlupa**, dan Anda dikeluarkan dari semua perangkat. Anda masuk lagi dengan kata sandi yang baru.

Silakan coba:

<div data-widget="sessions"></div>

| Yang Anda lakukan | Perangkat lain, dulu | Perangkat lain, sekarang |
|---|---|---|
| Mengganti kata sandi | Tetap masuk | Dikeluarkan |
| Mengatur ulang kata sandi yang terlupa | Tetap masuk | Dikeluarkan |

::: action
Tidak ada yang perlu diatur. Cukup ingat bahwa Anda perlu masuk lagi di perangkat lain setelah mengganti kata sandi.
:::

## Keluar benar-benar berarti keluar

`Logout` kini membatalkan login Anda di Manager itu sendiri, bukan hanya di peramban yang sedang Anda pakai.

Dulu, peramban melupakan bahwa Anda sedang masuk, tetapi Manager masih akan menerima login yang sama itu seandainya seseorang berhasil menyalinnya. Itu butuh usaha dan niat buruk, tetapi di komputer bersama atau pinjaman, justru itulah yang ingin Anda cegah. Sekarang hal itu sudah tercegah: begitu Anda keluar, login tersebut berakhir di mana pun.

## Program yang sibuk tidak terlalu memperlambat Manager

Banyak bisnis menghubungkan perangkat lunak lain ke Manager: toko online yang membuat faktur, atau skrip yang mengimpor transaksi bank pada malam hari. Program-program ini bisa mengirim permintaan jauh lebih cepat daripada orang mengeklik.

Ada dua perubahan agar orang yang bekerja di Manager tidak terlalu merasakannya:

- **Permintaan dari program bergiliran.** Ketika sebuah program mengirim lebih banyak permintaan daripada yang sanggup ditangani server sekaligus, permintaan selebihnya menunggu dalam antrean pendek. Program itu hanya menerima jawabannya sedikit lebih lambat. Orang yang memakai Manager lewat peramban tidak ikut mengantre.
- **Program dikenali lebih cepat.** Pemeriksaan kata sandi memang sengaja dibuat lambat, untuk memperlambat siapa pun yang mencoba menebaknya. Dulu sebuah program harus melewati pemeriksaan itu pada setiap permintaan. Kini Manager mengingat program yang sudah pernah diizinkan masuk, sehingga pemeriksaan cukup dilakukan sekali. Kata sandi yang salah tetap diperiksa sepenuhnya, setiap kali.

**Mengapa ini penting:** impor di malam hari atau integrasi yang sibuk tidak semestinya menjadi penyebab layar Anda terasa lambat.

::: note Untuk pengembang
Kirim beberapa permintaan saja dalam satu waktu, jangan ratusan. Jika Manager menjawab bahwa ia terlalu sibuk (status ``429``), tunggu sedetik lalu kirim ulang permintaannya. Lihat [panduan API](https://guides.manager.io/admin/api/).
:::
