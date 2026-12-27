---
title: "Faturadan önce yola çıkan malların izini asla kaybetmeyin"
navTitle: "Faturalanmamış mallar ve sipariş durumu"
description: "İki yeni sütun, teslim ettiğiniz ama henüz faturalamadığınız ve teslim aldığınız ama henüz size faturalanmamış olan malları gösteriyor. Siparişler tek ve net bir Durum kazanıyor. 62 dildeki çeviriler de elden geçirildi."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 sandalye (bir envanter ürünü)"
  "10 hours of consulting": "10 saat danışmanlık"
  "A cancelled order now says so. Before, it was shown like any other order.": "İptal edilen bir sipariş artık bunu söylüyor. Önceden diğer siparişler gibi gösteriliyordu."
  "Before": "Önceden"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Önceden, faturasız teslim edilen {0} adet, hâlâ borçlu olduğunuz {1} adetten düşülüyor ve geriye {2} kalıyordu. Artık iki gerçeği de görüyorsunuz: teslim edilecek {1}, faturalanacak {0}."
  "Before: Delivery Status": "Önceden: Gönderim Durumu"
  "Cancelled": "İptal Edildi"
  "Chairs, and two customers": "Sandalyeler ve iki müşteri"
  "Completed": "Tamamlandı"
  "Customer A": "A müşterisi"
  "Customer B": "B müşterisi"
  "Deliver 2 chairs": "2 sandalye teslim et"
  "Delivered": "Teslim edildi"
  "Delivered, waiting for {0} to be invoiced": "Teslim edildi, {0} adedin faturalanması bekleniyor"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Her müşteriye önce fatura kesildi, bu yüzden iki sürüm de aynı şeyi söylüyor: teslim edilecek {0} sandalye."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Faturalanan her şey teslim edildi, teslim edilen her şey faturalandı. Takip edilecek bir şey yok."
  "Invoice 2 chairs": "2 sandalye faturala"
  "Invoiced": "Faturalanmış"
  "Invoiced and delivered. Nothing left to do.": "Faturalandı ve teslim edildi. Yapılacak bir şey kalmadı."
  "Invoiced in full, so the order is Completed.": "Tamamı faturalandı, bu yüzden sipariş Tamamlandı durumunda."
  "Invoiced, waiting for {0} to be delivered": "Faturalandı, {0} adedin teslim edilmesi bekleniyor"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Henüz hiçbir şey olmadı. Sandalyeler bu müşteri için ayrıldı ve sipariş sizi bekliyor."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Teslim edilmeyi bekleyen bir şey yok, ama {0} sandalye faturasız çıktı. Önceden bu, teslim edilecek şaşırtıcı bir {1} olarak görünüyordu. Artık fatura kesmeniz için açık bir hatırlatma."
  "Nothing outstanding": "Bekleyen bir şey yok"
  "Now": "Şimdi"
  "Now: Status": "Şimdi: Durum"
  "One sales order": "Bir satış siparişi"
  "Pending": "Beklemede"
  "Qty to deliver": "Teslim Edilecek Miktar"
  "Qty to invoice": "Fatura için adet"
  "Start again": "Baştan başla"
  "The item's columns": "Ürünün sütunları"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Sipariş görevini tamamladı. Henüz faturalanmamış sandalyeler artık bu müşterinin Fatura için adet sütununda."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Sipariş görevini tamamladı. Henüz teslim edilmemiş sandalyeler artık bu müşterinin Teslim Edilecek Miktar sütununda. Eski sütun Teslim edildi diyordu, oysa edilmemişlerdi."
  "The order is for": "Siparişin konusu"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Teslim edilecek bir şey yok, bu yüzden eski sütun bu siparişe oluşturulduğu anda Teslim edildi diyordu. Artık siz faturalayana kadar Beklemede olarak kalıyor."
  "What has happened": "Neler oldu"
  "no column": "sütun yok"
labels:
  "Qty to invoice": "Fatura için adet"
  "Customers": "Müşteriler"
  "Inventory Items": "Envanter Ürünleri"
  "Suppliers": "Satıcılar"
  "Edit columns": "Sütunları düzenle"
  "Qty to deliver": "Teslim Edilecek Miktar"
  "Qty to receive": "Alınacak Miktar"
  "Sales Orders": "Satış Siparişleri"
  "Purchase Orders": "Satın Alma Siparişleri"
  "Delivery Status": "Gönderim Durumu"
  "Status": "Durum"
  "Pending": "Beklemede"
  "Completed": "Tamamlandı"
  "Cancelled": "İptal Edildi"
  "Delivered": "Teslim edildi"
---
Gerçek hayatta mallar çoğu zaman evraktan önce hareket eder. Sandalyeleri bugün müşteriye verir, faturayı ay sonunda kesersiniz. Bir satıcı bir palet bırakır, faturası bir hafta sonra gelir.

Manager bunu her zaman doğru kaydetti. İyi yapamadığı şey bunu *göstermekti*. Bu sürüm bunu düzeltiyor.

## Faturası olmayan mallar için iki yeni sütun

| Yeni sütun | Nerede bulunur | Size ne söyler |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Teslim ettiniz. Henüz faturalamadınız. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Teslim aldınız. Satıcı size henüz fatura kesmedi. |

Bu sütunları `Edit columns` ile açın. Arkasında hangi müşterilerin, satıcıların ve ürünlerin olduğunu görmek için herhangi bir rakama tıklayın, belgelerin kendisini açmak için bir kez daha tıklayın.

**Bu neden daha iyi:** unutulan mallar tam da bunlardır. Faturasız çıkan stok, henüz istemediğiniz paradır. Faturasız gelen stok, yolda olan bir borçtur. Artık her birinin bir bakışta görebileceğiniz bir sayısı ve tek tek üzerinden geçebileceğiniz bir listesi var.

## Hâlâ borçlu olduğunuz şey artık gizlenmiyor

Manager şimdiye kadar faturalanmamış teslimatları, `Qty to deliver` değerinden *düşerek* gösteriyordu. Bu, bir başkasına hâlâ borçlu olduğunuz şeyi gizleyebiliyordu.

::: example
A müşterisine 10 sandalye için fatura kestiniz ve henüz teslim etmediniz. B müşterisine 4 sandalye teslim ettiniz ve henüz fatura kesmediniz.

| Sandalyenin sütunları | Önceden | Şimdi |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | sütun yok | 4 |

A müşterisine 10 sandalye borçlusunuz. B müşterisiyle olanlar bunu değiştirmez.
:::

Kendiniz deneyin. İstediğiniz sırayla fatura kesin ve teslim edin, iki sürümü de izleyin:

<div data-widget="uninvoiced-goods"></div>

Aynısı satıcılar için de geçerli: `Qty to receive` artık hâlâ beklediğiniz her şeyi gösteriyor, erken gelen mallar ise `Qty awaiting invoice` sütununda ayrıca sayılıyor.

::: note
Güncellemeden sonra `Qty to deliver` veya `Qty to receive` arttıysa bir sorun yok. Fark hep oradaydı. Artık toplamdan düşülmüyor, hemen yanındaki yeni sütunda gösteriliyor.
:::

Eldeki stoğunuz, stok değeriniz ve hesaplarınız etkilenmiyor. Yalnızca bu miktarların sunuluş biçimi değişti. [Manager'ın izlediği miktarlar](https://guides.manager.io/inventory/quantities/) rehberi hepsini açıklıyor.

## Siparişler tek ve net bir Durum kazanıyor

`Sales Orders` ve `Purchase Orders` sekmelerinde `Delivery Status` sütununun adı artık yalnızca `Status`. Eski sütunu açtıysanız, yerini yenisi aldı.

| Durum | Ne anlama gelir |
|---|---|
| `Pending` | Sipariş hâlâ sizi bekliyor: içindeki bir şey ne faturalandı ne de teslim edildi |
| `Completed` | Sipariş görevini tamamladı |
| `Cancelled` | Siz iptal ettiniz |

Ayrıca eski sütuna göre daha iyi yanıtlar veriyor:

- Teslim edilecek bir şeyi olmayan bir hizmet siparişi, oluşturduğunuz andan itibaren `Delivered` gösteriyordu. Artık siz faturalayana kadar `Pending` olarak kalıyor.
- İptal edilen bir sipariş artık `Cancelled` diyor.

Farkı kendi gözünüzle görün:

<div data-widget="order-status"></div>

Bir mal siparişi, içindeki her ürün faturalandığı *veya* teslim edildiği anda, hangisi önce olursa, `Completed` olur. Bu erken gibi gelebilir, ama bilerek böyle. Sipariş bir sözdür. Fatura kestiğiniz veya teslim ettiğiniz anda söz gerçek bir şeye dönüşür ve Manager onu sizin için müşterinin altında izlemeye devam eder: önce fatura kestiyseniz `Qty to deliver` sütununda, önce teslim ettiyseniz `Qty to invoice` sütununda. Hiçbir şey arada kaynamaz.

::: action
Eski `Delivered` durumundaki siparişleri arayan bir gelişmiş sorgu kaydettiyseniz, onu açın ve hâlâ beklediğiniz sonucu gösterdiğini kontrol edin.
:::

Rehberlerde daha fazlası: [satış teklifleri ve siparişleri](https://guides.manager.io/sales/quotes-and-orders/) ve [satın alma siparişleri](https://guides.manager.io/purchases/purchase-orders/).

## 62 dilde daha derli toplu çeviriler

Manager, dünyanın dört bir yanındaki gönüllüler tarafından çevriliyor. Yıllar içinde küçük kusurlar birikmişti: gereksiz tırnak işaretleri içine alınmış bir etiket, fazladan boşluklar, yanlış dilin dosyasına düşmüş birkaç kelime.

62 dilin hepsini gözden geçirdik ve bunları temizledik. Hiçbir ifade değiştirilmedi. Bir etiket yanlış dile düşmüşse, bir çevirmen onu doldurana kadar İngilizce gösteriliyor. Yeni `Qty awaiting invoice` etiketi de şimdilik İngilizce.

Bundan sonra otomatik bir kontrol, bu tür kusurların yeniden bir sürüme girmesini engelliyor.
