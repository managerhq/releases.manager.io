---
title: "Entri bertanggal mundur kini muncul di setiap tanggal"
navTitle: "Entri bertanggal mundur di setiap tanggal"
description: "Jika Anda mencatat transaksi dengan tanggal yang lebih awal daripada semua transaksi yang sudah ada di sebuah akun, saldo untuk tanggal-tanggal di antaranya bisa tidak memuatnya. Kini saldo benar di setiap tanggal."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 Maret"
  "10 January": "10 Januari"
  "15 March": "15 Maret"
  "28 February": "28 Februari"
  "31 December": "31 Desember"
  "31 January": "31 Januari"
  "31 March": "31 Maret"
  "A forgotten payment, entered late": "Pembayaran yang terlupa, dicatat belakangan"
  "Amount": "Jumlah"
  "Before the fix": "Sebelum perbaikan"
  "Date": "Tanggal"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Mulai 1 Maret dan seterusnya, sewa bulan Januari selalu ikut dihitung. Hanya tanggal-tanggal sebelumnya yang terdampak."
  "Money put into the account": "Uang yang dimasukkan ke rekening"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Pada tanggal ini belum terjadi apa-apa, jadi nol memang benar, dulu maupun sekarang."
  "Now": "Sekarang"
  "Rent paid (entered late)": "Sewa dibayar (dicatat belakangan)"
  "Sale received": "Penjualan diterima"
  "Show the balance as at": "Tampilkan saldo per tanggal"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Tanggal ini sebelum 1 Maret, yang tadinya merupakan hari pertama rekening tersebut. Manager bersikap seolah-olah tidak mungkin ada apa pun yang terjadi sedini itu, lalu tidak menyertakan sewa bulan Januari."
  "Transaction": "Transaksi"
---
Ada satu perbaikan dalam rilis ini, untuk situasi langka ketika Manager menampilkan saldo yang tidak memuat transaksi yang sudah Anda catat.

## Apa yang mungkin pernah Anda lihat

Misalkan transaksi pertama di sebuah rekening bank bertanggal 1 Maret. Belakangan Anda teringat pembayaran sewa tanggal 10 Januari, lalu mencatatnya.

Saat Anda meminta saldo per akhir Maret, pembayaran bulan Januari itu ada. Saat Anda meminta saldo per akhir Januari, Manager menampilkan nol, seolah-olah pembayaran itu tidak pernah ada.

| Saldo per tanggal | Sebelum perbaikan | Sekarang |
|---|---|---|
| 31 Maret | Memuat pembayaran Januari | Memuat pembayaran Januari |
| 31 Januari | Nol | Memuat pembayaran Januari |

Pilih tanggal dan bandingkan:

<div data-widget="early-balance"></div>

Laporan untuk suatu periode bisa meleset dengan cara yang sama, bila periodenya dimulai dalam rentang awal tersebut.

## Siapa yang bisa mengalaminya

Hanya jika Anda mencatat sesuatu yang bertanggal *sebelum* transaksi paling awal yang sudah ada di akun tersebut, lalu melihat tanggal di antaranya. Ini kebanyakan terjadi ketika Anda baru memakai Manager dan mencatat riwayat Anda tidak berurutan, atau ketika Anda mengoreksi sesuatu dari masa sebelum pembukuan Anda dimulai.

Masalah ini tidak terbatas pada rekening bank. Hal yang sama bisa terjadi pada akun apa pun, juga pada saldo pegawai, aset tetap, dan persediaan barang.

## Data Anda selalu aman

Tidak ada yang hilang atau tersimpan dengan keliru. Transaksi disimpan persis seperti yang Anda catat. Manager menyimpan total berjalan agar saldo langsung tampil, dan salah satu total itu melewatkan entri baru tersebut untuk tanggal-tanggal awal.

## Apa yang berubah

Manager kini langsung menghitung entri bertanggal mundur di setiap tanggal, mulai dari hari yang tertera pada entri itu. Tidak ada yang perlu Anda lakukan setelah memperbarui.
