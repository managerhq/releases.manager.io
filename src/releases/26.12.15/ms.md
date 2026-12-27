---
title: "Log masuk yang lebih selamat, dan Manager yang kekal pantas walaupun sibuk"
navTitle: "Log masuk lebih selamat, lebih stabil"
description: "Log keluar dan menukar kata laluan kini berkuat kuasa pada setiap peranti yang anda log masuk. Dan apabila program lain membanjiri Manager dengan permintaan, orang yang sedang menggunakannya tidak perlu menunggu lagi."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "Salinan log masuk komputer riba"
  "Before": "Dahulu"
  "Change password on the office computer": "Tukar kata laluan pada komputer pejabat"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Setiap peranti mesti log masuk semula dengan kata laluan baharu. Dahulu, peranti yang sudah log masuk langsung tidak terjejas oleh penetapan semula itu."
  "Laptop": "Komputer riba"
  "Log out on the laptop": "Log keluar pada komputer riba"
  "Logged in": "Log masuk"
  "Logged out": "Dilog keluar"
  "Now": "Sekarang"
  "Office computer": "Komputer pejabat"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Pilih satu daripada tiga untuk melihat apa yang berlaku pada setiap peranti."
  "Refused": "Ditolak"
  "Reset a forgotten password": "Tetapkan semula kata laluan yang terlupa"
  "Start again": "Mula semula"
  "Still works": "Masih berfungsi"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Dalam kedua-dua keadaan komputer riba dilog keluar, dan peranti anda yang lain tidak diusik. Perbezaannya berlaku di sebalik tabir: dahulu, komputer riba hanya melupakan log masuknya, dan salinan log masuk itu masih akan diterima. Kini log masuk itu sendiri dibatalkan."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Komputer pejabat, tempat anda membuat pertukaran itu, kekal log masuk. Komputer riba dan telefon mesti log masuk semula dengan kata laluan baharu. Dahulu, kedua-duanya terus berjalan seperti biasa."
  "What do you do?": "Apa yang anda lakukan?"
  "You are logged in on three devices": "Anda log masuk pada tiga peranti"
labels:
  "Logout": "Log keluar"
---
Tiga penambahbaikan untuk perniagaan yang menggunakan Manager dalam talian, iaitu edisi awan dan edisi pelayan. Dua daripadanya menjadikan log masuk anda lebih selamat. Satu lagi memastikan Manager kekal pantas untuk orang ramai ketika program lain sedang sibuk dengannya.

## Menukar kata laluan melindungi setiap peranti

Sebab biasa orang menukar kata laluan ialah bimbang ada orang lain yang mengetahuinya. Sehingga kini, menukar kata laluan tidak memberi apa-apa kesan kepada sesiapa yang sudah pun log masuk. Mereka terus kekal di dalam.

Mulai versi ini:

- **Tukar kata laluan anda**, dan anda dilog keluar di semua tempat lain. Peranti yang anda gunakan untuk membuat pertukaran itu kekal log masuk.
- **Tetapkan semula kata laluan yang terlupa**, dan anda dilog keluar di semua tempat. Anda log masuk semula dengan kata laluan baharu.

Cuba sendiri:

<div data-widget="sessions"></div>

| Anda lakukan ini | Peranti lain dahulu | Peranti lain sekarang |
|---|---|---|
| Tukar kata laluan anda | Kekal log masuk | Dilog keluar |
| Tetapkan semula kata laluan yang terlupa | Kekal log masuk | Dilog keluar |

::: action
Tiada apa-apa yang perlu disediakan. Cuma jangkakan anda perlu log masuk semula pada peranti lain selepas menukar kata laluan.
:::

## Log keluar benar-benar mengeluarkan anda

`Logout` kini membatalkan log masuk anda dalam Manager itu sendiri, bukan sekadar dalam pelayar yang anda gunakan.

Dahulu, pelayar melupakan bahawa anda telah log masuk, tetapi Manager masih akan menerima log masuk yang sama itu sekiranya seseorang berjaya menyalinnya. Perkara itu memerlukan usaha dan niat jahat, tetapi pada komputer yang dikongsi atau dipinjam, itulah perkara yang anda mahu elakkan sama sekali. Kini ia tidak mungkin berlaku lagi: sebaik sahaja anda log keluar, log masuk itu tamat di semua tempat.

## Manager kekal pantas apabila program lain sibuk

Banyak perniagaan menyambungkan perisian lain kepada Manager: kedai dalam talian yang mencipta invois, atau skrip yang mengimport transaksi bank pada waktu malam. Program sebegini boleh menghantar permintaan jauh lebih laju daripada seseorang mengklik.

Dua perkara telah berubah supaya orang yang bekerja dalam Manager tidak merasainya:

- **Permintaan daripada program menunggu giliran.** Apabila sesebuah program menghantar lebih banyak permintaan daripada yang mampu dikendalikan oleh pelayan pada satu masa, permintaan yang berlebihan menunggu dalam barisan yang pendek. Program itu cuma menerima jawapannya lewat sedikit. Orang yang menggunakan Manager melalui pelayar tidak pernah menunggu dalam barisan itu.
- **Program dikenali dengan lebih cepat.** Menyemak kata laluan sengaja dibuat perlahan supaya usaha meneka menjadi sia-sia. Dahulu, sesebuah program melalui semakan itu pada setiap permintaan. Kini Manager mengingati program yang telah dibenarkan masuk, jadi semakan dibuat sekali sahaja. Kata laluan yang salah masih disemak sepenuhnya, setiap kali.

**Mengapa ini penting:** import pada waktu malam atau integrasi yang sibuk tidak sepatutnya menjadi punca skrin anda terasa perlahan.

::: note Untuk pembangun
Hantar beberapa permintaan sahaja pada satu masa, bukan beratus-ratus. Jika Manager menjawab bahawa ia terlalu sibuk (status ``429``), tunggu sesaat dan hantar permintaan itu sekali lagi. Lihat [panduan API](https://guides.manager.io/admin/api/).
:::
