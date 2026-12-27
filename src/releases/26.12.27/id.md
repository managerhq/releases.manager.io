---
title: "Jangan lagi kehilangan jejak barang yang bergerak sebelum fakturnya"
navTitle: "Barang belum difakturkan dan status pesanan"
description: "Dua kolom baru menunjukkan apa yang sudah Anda kirim tetapi belum difakturkan, dan apa yang sudah Anda terima tetapi fakturnya belum datang. Pesanan mendapat satu Status yang jelas. Dan terjemahan dalam 62 bahasa telah dirapikan."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 kursi (persediaan barang)"
  "10 hours of consulting": "10 jam konsultasi"
  "A cancelled order now says so. Before, it was shown like any other order.": "Pesanan yang dibatalkan kini menyatakannya dengan jelas. Dulu, pesanan itu ditampilkan seperti pesanan lainnya."
  "Before": "Dulu"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Dulu, {0} yang dikirim tanpa faktur dikurangkan dari {1} yang masih harus Anda kirim, sehingga tersisa {2}. Kini Anda melihat kedua faktanya: {1} yang akan dikirim dan {0} yang akan difakturkan."
  "Before: Delivery Status": "Dulu: Status Pengiriman"
  "Cancelled": "Dibatalkan"
  "Chairs, and two customers": "Kursi, dan dua pelanggan"
  "Completed": "Selesai"
  "Customer A": "Pelanggan A"
  "Customer B": "Pelanggan B"
  "Deliver 2 chairs": "Kirim 2 kursi"
  "Delivered": "Terkirim"
  "Delivered, waiting for {0} to be invoiced": "Terkirim, {0} menunggu difakturkan"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Semua pelanggan difakturkan lebih dulu, jadi kedua versi sepakat: {0} kursi yang akan dikirim."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Semua yang difakturkan sudah dikirim dan semua yang dikirim sudah difakturkan. Tidak ada yang perlu dikejar."
  "Invoice 2 chairs": "Fakturkan 2 kursi"
  "Invoiced": "Sudah Terfaktur"
  "Invoiced and delivered. Nothing left to do.": "Sudah difakturkan dan dikirim. Tidak ada lagi yang perlu dilakukan."
  "Invoiced in full, so the order is Completed.": "Sudah difakturkan seluruhnya, jadi pesanan berstatus Selesai."
  "Invoiced, waiting for {0} to be delivered": "Sudah difakturkan, {0} menunggu dikirim"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Belum terjadi apa-apa. Kursi-kursi itu disisihkan untuk pelanggan ini dan pesanan menunggu tindakan Anda."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Tidak ada yang menunggu dikirim, tetapi {0} kursi sudah keluar tanpa faktur. Dulu, itu tampil sebagai angka membingungkan: {1} yang akan dikirim. Kini itu menjadi pengingat yang jelas untuk membuat faktur."
  "Nothing outstanding": "Tidak ada yang tertunggak"
  "Now": "Sekarang"
  "Now: Status": "Sekarang: Status"
  "One sales order": "Satu pesanan penjualan"
  "Pending": "Tertunda"
  "Qty to deliver": "Kuantitas yang akan dikirim"
  "Qty to invoice": "Jumlah ke Faktur"
  "Start again": "Mulai lagi"
  "The item's columns": "Kolom untuk barang ini"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Pesanan sudah menunaikan tugasnya. Kursi yang masih harus ditagihkan kini ada di Jumlah ke Faktur untuk pelanggan ini."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Pesanan sudah menunaikan tugasnya. Kursi yang masih harus diserahkan kini ada di Kuantitas yang akan dikirim untuk pelanggan ini. Kolom yang lama menyebutnya Terkirim, padahal belum."
  "The order is for": "Pesanan ini untuk"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Tidak ada yang perlu dikirim, jadi kolom yang lama menyebut pesanan ini Terkirim sejak saat dibuat. Kini statusnya tetap Tertunda sampai Anda memfakturkannya."
  "What has happened": "Apa yang sudah terjadi"
  "no column": "tidak ada kolom"
labels:
  "Qty to invoice": "Jumlah ke Faktur"
  "Customers": "Pelanggan"
  "Inventory Items": "Persediaan Barang"
  "Suppliers": "Pemasok"
  "Edit columns": "Sunting kolom"
  "Qty to deliver": "Kuantitas yang akan dikirim"
  "Qty to receive": "Kuantitas yang akan diterima"
  "Sales Orders": "Pesanan Penjualan"
  "Purchase Orders": "Pesanan Pembelian"
  "Delivery Status": "Status Pengiriman"
  "Pending": "Tertunda"
  "Completed": "Selesai"
  "Cancelled": "Dibatalkan"
  "Delivered": "Terkirim"
---
Dalam kenyataan, barang sering bergerak lebih dulu daripada dokumennya. Hari ini Anda menyerahkan kursi kepada pelanggan, dan baru membuat fakturnya di akhir bulan. Pemasok menurunkan satu palet barang, dan fakturnya menyusul seminggu kemudian.

Manager selalu mencatat hal ini dengan benar. Yang kurang baik adalah cara *menampilkannya*. Rilis ini memperbaikinya.

## Dua kolom baru untuk barang tanpa faktur

| Kolom baru | Di mana menemukannya | Apa yang ditunjukkannya |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Anda sudah mengirimnya. Anda belum membuat fakturnya. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Anda sudah menerimanya. Pemasok belum mengirim fakturnya kepada Anda. |

Aktifkan keduanya lewat `Edit columns`. Klik angka mana pun untuk melihat pelanggan, pemasok, dan barang mana yang ada di baliknya, lalu klik sekali lagi untuk membuka dokumennya.

**Mengapa ini lebih baik:** justru barang-barang inilah yang sering terlupa. Stok yang keluar tanpa faktur adalah uang yang belum Anda tagih. Stok yang datang tanpa faktur adalah tagihan yang sedang dalam perjalanan. Kini masing-masing punya angka yang bisa Anda lihat sekilas, dan daftar yang bisa Anda selesaikan satu per satu.

## Yang masih harus Anda kirim tidak lagi tersembunyi

Sampai sekarang, Manager menampilkan pengiriman yang belum difakturkan dengan cara *mengurangkannya* dari `Qty to deliver`. Cara itu bisa menyembunyikan apa yang masih harus Anda kirim kepada pihak lain.

::: example
Anda sudah memfakturkan 10 kursi kepada pelanggan A dan belum mengirimnya. Anda sudah mengirim 4 kursi kepada pelanggan B dan belum memfakturkannya.

| Kolom untuk kursi | Dulu | Sekarang |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | tidak ada kolom | 4 |

Anda masih harus mengirim 10 kursi kepada pelanggan A. Apa yang terjadi dengan pelanggan B tidak mengubah hal itu.
:::

Coba sendiri. Buat faktur dan kirim barang dalam urutan apa pun, lalu perhatikan kedua versinya:

<div data-widget="uninvoiced-goods"></div>

Hal yang sama berlaku untuk pemasok: `Qty to receive` kini menunjukkan semua yang masih Anda tunggu, dan barang yang datang lebih awal dihitung terpisah di `Qty awaiting invoice`.

::: note
Jika `Qty to deliver` atau `Qty to receive` naik setelah memperbarui, tidak ada yang salah. Selisih itu memang selalu ada. Kini selisih itu ditampilkan di kolom baru di sebelahnya, bukan dikurangkan dari totalnya.
:::

Stok yang tersedia, nilai stok, dan akun-akun Anda tidak terpengaruh. Yang berubah hanyalah cara kuantitas ini disajikan. Panduan tentang [kuantitas yang dipantau Manager](https://guides.manager.io/inventory/quantities/) menjelaskan semuanya.

## Pesanan mendapat satu Status yang jelas

Di `Sales Orders` dan `Purchase Orders`, kolom `Delivery Status` kini cukup bernama `Status`. Jika sebelumnya Anda mengaktifkan kolom yang lama, kolom yang baru sudah menggantikannya.

| Status | Artinya |
|---|---|
| `Pending` | Pesanan masih memerlukan tindakan Anda: ada barang di dalamnya yang belum difakturkan dan belum pula dikirim |
| `Completed` | Pesanan sudah menunaikan tugasnya |
| `Cancelled` | Anda membatalkannya |

Kolom ini juga memberi jawaban yang lebih baik daripada kolom yang lama:

- Pesanan untuk jasa, yang tidak punya apa pun untuk dikirim, dulu menampilkan `Delivered` sejak saat Anda membuatnya. Kini statusnya tetap `Pending` sampai Anda memfakturkannya.
- Pesanan yang dibatalkan kini bertuliskan `Cancelled`.

Lihat sendiri perbedaannya:

<div data-widget="order-status"></div>

Pesanan untuk barang berstatus `Completed` begitu setiap barang di dalamnya difakturkan *atau* dikirim, mana pun yang lebih dulu. Itu mungkin terdengar terlalu cepat, tetapi memang disengaja. Pesanan adalah janji. Begitu Anda memfakturkan atau mengirim, janji itu sudah menjadi sesuatu yang nyata, dan Manager terus mengikutinya untuk Anda di bawah pelanggan tersebut: di `Qty to deliver` jika Anda memfakturkan lebih dulu, di `Qty to invoice` jika Anda mengirim lebih dulu. Tidak ada yang luput.

::: action
Jika Anda menyimpan pencarian lanjutan yang mencari pesanan dengan status lama `Delivered`, bukalah dan periksa apakah hasilnya masih sesuai dengan yang Anda harapkan.
:::

Selengkapnya di panduan: [penawaran dan pesanan penjualan](https://guides.manager.io/sales/quotes-and-orders/) dan [pesanan pembelian](https://guides.manager.io/purchases/purchase-orders/).

## Terjemahan yang lebih rapi dalam 62 bahasa

Manager diterjemahkan oleh para sukarelawan di seluruh dunia. Selama bertahun-tahun, cacat-cacat kecil menumpuk: label yang terbungkus tanda kutip nyasar, spasi berlebih, beberapa kata yang masuk ke berkas bahasa yang salah.

Kami menelusuri ke-62 bahasa itu dan membersihkan semuanya. Tidak ada kata-kata yang diubah. Label yang ternyata masuk ke bahasa yang salah ditampilkan dalam bahasa Inggris sampai seorang penerjemah mengisinya. Label baru `Qty awaiting invoice` untuk sementara juga masih dalam bahasa Inggris.

Mulai sekarang, pemeriksaan otomatis mencegah cacat semacam ini masuk lagi ke dalam sebuah rilis.
