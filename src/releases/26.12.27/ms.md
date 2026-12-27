---
title: "Jangan sesekali terlepas pandang barangan yang bergerak sebelum invois"
navTitle: "Barangan belum diinvois dan taraf pesanan"
description: "Dua lajur baharu menunjukkan apa yang telah anda hantar tetapi belum diinvois, dan apa yang telah anda terima tetapi belum diinvois kepada anda. Pesanan mendapat satu Taraf yang jelas. Dan terjemahan dalam 62 bahasa telah dikemaskan."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 kerusi (butiran inventori)"
  "10 hours of consulting": "10 jam perundingan"
  "A cancelled order now says so. Before, it was shown like any other order.": "Pesanan yang dibatalkan kini menyatakannya dengan jelas. Dahulu, ia dipaparkan seperti pesanan lain."
  "Before": "Dahulu"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Dahulu, {0} yang dihantar tanpa invois ditolak daripada {1} yang masih anda hutang, lalu tinggal {2}. Kini anda melihat kedua-dua fakta: {1} untuk dihantar dan {0} untuk diinvois."
  "Before: Delivery Status": "Dahulu: Status Penghantaran"
  "Cancelled": "Dibatalkan"
  "Chairs, and two customers": "Kerusi, dan dua pelanggan"
  "Completed": "Selesai"
  "Customer A": "Pelanggan A"
  "Customer B": "Pelanggan B"
  "Deliver 2 chairs": "Hantar 2 kerusi"
  "Delivered": "Dihantar"
  "Delivered, waiting for {0} to be invoiced": "Dihantar, menunggu {0} diinvois"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Setiap pelanggan telah diinvois dahulu, jadi kedua-dua versi sepadan: {0} kerusi untuk dihantar."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Semua yang diinvois telah dihantar dan semua yang dihantar telah diinvois. Tiada apa-apa yang perlu dikejar."
  "Invoice 2 chairs": "Invois 2 kerusi"
  "Invoiced": "Telah diinvois"
  "Invoiced and delivered. Nothing left to do.": "Telah diinvois dan dihantar. Tiada apa-apa lagi yang perlu dilakukan."
  "Invoiced in full, so the order is Completed.": "Telah diinvois sepenuhnya, jadi pesanan itu Selesai."
  "Invoiced, waiting for {0} to be delivered": "Telah diinvois, menunggu {0} dihantar"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Belum ada apa-apa yang berlaku. Kerusi itu disimpan khas untuk pelanggan ini dan pesanan sedang menunggu anda."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Tiada apa-apa yang menunggu untuk dihantar, tetapi {0} kerusi telah keluar tanpa invois. Dahulu, ia dipaparkan sebagai {1} untuk dihantar, angka yang membingungkan. Kini ia menjadi peringatan yang jelas untuk menginvois."
  "Nothing outstanding": "Tiada yang tertunggak"
  "Now": "Sekarang"
  "Now: Status": "Sekarang: Taraf"
  "One sales order": "Satu pesanan jualan"
  "Pending": "Belum selesai"
  "Qty to deliver": "Kuantiti untuk dihantar"
  "Qty to invoice": "Kuantiti untuk invois"
  "Start again": "Mula semula"
  "The item's columns": "Lajur bagi butiran"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Pesanan itu telah menjalankan tugasnya. Kerusi yang masih perlu dibilkan kini berada dalam Kuantiti untuk invois bagi pelanggan ini."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Pesanan itu telah menjalankan tugasnya. Kerusi yang masih perlu diserahkan kini berada dalam Kuantiti untuk dihantar bagi pelanggan ini. Lajur lama menyatakan Dihantar, sedangkan kerusi itu belum dihantar."
  "The order is for": "Pesanan ini untuk"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Tiada apa-apa untuk dihantar, jadi lajur lama melabelkan pesanan ini Dihantar sebaik sahaja ia dicipta. Kini ia kekal Belum selesai sehingga anda menginvoisnya."
  "What has happened": "Apa yang telah berlaku"
  "no column": "tiada lajur"
labels:
  "Qty to invoice": "Kuantiti untuk invois"
  "Customers": "Pelanggan"
  "Inventory Items": "Butiran Inventori"
  "Suppliers": "Pembekal"
  "Edit columns": "Sunting lajur"
  "Qty to deliver": "Kuantiti untuk dihantar"
  "Qty to receive": "Kuantiti untuk diterima"
  "Sales Orders": "Pesanan Jualan"
  "Purchase Orders": "Pesanan Belian"
  "Delivery Status": "Status Penghantaran"
  "Status": "Taraf"
  "Pending": "Belum selesai"
  "Completed": "Selesai"
  "Cancelled": "Dibatalkan"
  "Delivered": "Dihantar"
---
Dalam kehidupan sebenar, barangan sering bergerak sebelum kertas kerjanya. Anda menyerahkan kerusi kepada pelanggan hari ini dan menginvois pada hujung bulan. Pembekal menurunkan satu palet dan invois mereka menyusul seminggu kemudian.

Manager sentiasa merekodkan perkara ini dengan betul. Apa yang kurang baik ialah cara ia *memaparkannya*. Keluaran ini membetulkannya.

## Dua lajur baharu untuk barangan tanpa invois

| Lajur baharu | Di mana untuk mencarinya | Apa yang diberitahunya |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Anda telah menghantarnya. Anda belum menginvoisnya. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Anda telah menerimanya. Pembekal belum menginvois anda. |

Hidupkan lajur ini dengan `Edit columns`. Klik mana-mana angka untuk melihat pelanggan, pembekal dan butiran mana yang berada di sebaliknya, dan klik sekali lagi untuk membuka dokumen itu sendiri.

**Mengapa ini lebih baik:** inilah barangan yang selalu terlupa. Stok yang keluar tanpa invois ialah wang yang belum anda tuntut. Stok yang tiba tanpa invois ialah bil yang sedang dalam perjalanan. Kini setiap satunya mempunyai angka yang boleh anda lihat sepintas lalu, dan senarai yang boleh anda selesaikan satu demi satu.

## Apa yang masih anda hutang tidak lagi tersembunyi

Sehingga kini, Manager memaparkan penghantaran yang belum diinvois dengan *menolaknya* daripada `Qty to deliver`. Itu boleh menyembunyikan apa yang masih anda hutang kepada orang lain.

::: example
Anda telah menginvois pelanggan A untuk 10 kerusi dan belum menghantarnya. Anda telah menghantar 4 kerusi kepada pelanggan B dan belum menginvoisnya.

| Lajur bagi kerusi | Dahulu | Sekarang |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | tiada lajur | 4 |

Anda berhutang 10 kerusi kepada pelanggan A. Apa yang berlaku dengan pelanggan B tidak mengubah hal itu.
:::

Cuba sendiri. Invois dan hantar dalam apa-apa urutan dan perhatikan kedua-dua versi:

<div data-widget="uninvoiced-goods"></div>

Begitu juga bagi pembekal: `Qty to receive` kini menunjukkan semua yang masih anda tunggu, dan barangan yang tiba awal dikira berasingan dalam `Qty awaiting invoice`.

::: note
Jika `Qty to deliver` atau `Qty to receive` meningkat selepas mengemas kini, tiada apa-apa yang tidak kena. Perbezaan itu memang sentiasa ada. Kini ia ditunjukkan dalam lajur baharu di sebelahnya, bukan ditolak daripada jumlah.
:::

Stok di tangan anda, nilai stok anda dan akaun anda tidak terjejas. Hanya cara kuantiti ini dipersembahkan yang berubah. Panduan tentang [kuantiti yang dijejaki oleh Manager](https://guides.manager.io/inventory/quantities/) menerangkan kesemuanya.

## Pesanan mendapat satu Taraf yang jelas

Pada `Sales Orders` dan `Purchase Orders`, lajur `Delivery Status` kini hanya `Status`. Jika lajur lama itu anda hidupkan sebelum ini, lajur baharu telah mengambil tempatnya.

| Taraf | Maksudnya |
|---|---|
| `Pending` | Pesanan itu masih memerlukan anda: ada sesuatu padanya yang belum diinvois dan belum juga dihantar |
| `Completed` | Pesanan itu telah menjalankan tugasnya |
| `Cancelled` | Anda membatalkannya |

Ia juga memberi jawapan yang lebih baik daripada lajur lama:

- Pesanan untuk perkhidmatan, yang tiada apa-apa untuk dihantar, dahulunya memaparkan `Delivered` sejak saat anda menciptanya. Kini ia kekal `Pending` sehingga anda menginvoisnya.
- Pesanan yang dibatalkan kini memaparkan `Cancelled`.

Lihat sendiri perbezaannya:

<div data-widget="order-status"></div>

Pesanan untuk barangan menjadi `Completed` sebaik sahaja setiap butiran padanya diinvois *atau* dihantar, yang mana lebih dahulu. Itu mungkin kedengaran terlalu awal, tetapi ia memang disengajakan. Pesanan ialah satu janji. Sebaik sahaja anda menginvois atau menghantar, janji itu telah menjadi sesuatu yang nyata, dan Manager terus mengikutinya untuk anda di bawah pelanggan tersebut: dalam `Qty to deliver` jika anda menginvois dahulu, dalam `Qty to invoice` jika anda menghantar dahulu. Tiada apa-apa yang tercicir.

::: action
Jika anda menyimpan pertanyaan lanjutan yang mencari pesanan dengan taraf lama `Delivered`, buka pertanyaan itu dan semak sama ada ia masih menunjukkan apa yang anda jangkakan.
:::

Maklumat lanjut dalam panduan: [sebut harga dan pesanan jualan](https://guides.manager.io/sales/quotes-and-orders/) dan [pesanan belian](https://guides.manager.io/purchases/purchase-orders/).

## Terjemahan yang lebih kemas dalam 62 bahasa

Manager diterjemahkan oleh sukarelawan di seluruh dunia. Selama bertahun-tahun, cacat-cela kecil telah terkumpul: label yang dikelilingi tanda petikan yang tidak sepatutnya, ruang berlebihan, beberapa perkataan yang tersasar ke dalam fail bahasa yang salah.

Kami telah meneliti kesemua 62 bahasa dan membersihkannya. Tiada perkataan yang diubah. Jika sesuatu label tersasar ke dalam bahasa yang salah, ia dipaparkan dalam bahasa Inggeris sehingga seorang penterjemah mengisinya. Label baharu `Qty awaiting invoice` juga dalam bahasa Inggeris buat masa ini.

Mulai sekarang, semakan automatik menghalang cacat-cela sebegini daripada masuk ke dalam mana-mana keluaran lagi.
