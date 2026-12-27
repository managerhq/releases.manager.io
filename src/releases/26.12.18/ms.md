---
title: "Catatan bertarikh lampau kini muncul pada setiap tarikh"
navTitle: "Catatan bertarikh lampau pada setiap tarikh"
description: "Jika anda memasukkan transaksi yang bertarikh lebih awal daripada apa-apa yang sudah ada dalam sesuatu akaun, baki bagi tarikh-tarikh di antaranya mungkin tidak mengambil kira transaksi itu. Kini baki betul pada setiap tarikh."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 Mac"
  "10 January": "10 Januari"
  "15 March": "15 Mac"
  "28 February": "28 Februari"
  "31 December": "31 Disember"
  "31 January": "31 Januari"
  "31 March": "31 Mac"
  "A forgotten payment, entered late": "Bayaran yang terlupa, dimasukkan lewat"
  "Amount": "Jumlah"
  "Before the fix": "Sebelum pembetulan"
  "Date": "Tarikh"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Dari 1 Mac dan seterusnya, sewa Januari sentiasa dikira. Hanya tarikh yang lebih awal terjejas."
  "Money put into the account": "Wang dimasukkan ke dalam akaun"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Belum ada apa-apa yang berlaku pada tarikh ini, jadi sifar memang betul, dahulu dan sekarang."
  "Now": "Sekarang"
  "Rent paid (entered late)": "Sewa dibayar (dimasukkan lewat)"
  "Sale received": "Hasil jualan diterima"
  "Show the balance as at": "Tunjukkan baki pada"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Tarikh ini sebelum 1 Mac, yang dahulunya hari pertama akaun tersebut. Manager bertindak seolah-olah tiada apa-apa yang mungkin berlaku seawal itu lalu meninggalkan sewa Januari."
  "Transaction": "Transaksi"
---
Satu pembetulan dalam keluaran ini, untuk situasi yang jarang berlaku apabila Manager memaparkan baki yang tertinggal satu transaksi yang telah anda masukkan.

## Apa yang mungkin anda lihat

Katakan transaksi pertama sebuah akaun bank bertarikh 1 Mac. Kemudian anda teringat bayaran sewa pada 10 Januari lalu memasukkannya.

Minta baki pada akhir Mac, dan bayaran Januari itu ada di situ. Minta baki pada akhir Januari, dan Manager memaparkan sifar, seolah-olah bayaran itu tidak wujud.

| Baki pada | Sebelum pembetulan | Sekarang |
|---|---|---|
| 31 Mac | Termasuk bayaran Januari | Termasuk bayaran Januari |
| 31 Januari | Sifar | Termasuk bayaran Januari |

Pilih satu tarikh dan bandingkan:

<div data-widget="early-balance"></div>

Laporan bagi sesuatu tempoh juga boleh tersasar dengan cara yang sama, apabila tempoh itu bermula dalam jangka masa awal tersebut.

## Siapa yang mungkin mengalaminya

Hanya jika anda memasukkan sesuatu yang bertarikh *sebelum* transaksi terawal yang sudah ada dalam akaun itu, dan kemudian melihat satu tarikh di antaranya. Ini kebanyakannya berlaku apabila anda baru menggunakan Manager dan memasukkan sejarah anda tidak mengikut urutan, atau apabila anda membetulkan sesuatu dari masa sebelum buku anda bermula.

Ia tidak terhad kepada akaun bank. Perkara yang sama boleh berlaku pada mana-mana akaun, dan pada baki pekerja, aset tetap dan butiran inventori.

## Data anda sentiasa selamat

Tiada apa-apa yang hilang atau disimpan secara salah. Transaksi itu disimpan tepat seperti yang anda masukkan. Manager menyimpan jumlah berjalan supaya baki muncul serta-merta, dan salah satu jumlah itu terlepas pandang catatan baharu tersebut bagi tarikh-tarikh awal.

## Apa yang berubah

Manager kini mengira catatan bertarikh lampau pada setiap tarikh bermula dari hari ia ditarikhkan, dengan serta-merta. Tiada apa-apa yang perlu anda lakukan selepas mengemas kini.
