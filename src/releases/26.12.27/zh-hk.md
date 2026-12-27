---
title: "貨物先行、發票後到，也不會再跟漏"
navTitle: "未開發票的貨物與訂單狀況"
description: "新增兩個欄位，分別顯示你已送貨但尚未開發票的數量，以及你已收貨但供應商尚未向你開發票的數量。訂單現在只有一個清晰的狀況。另外，62 種語言的翻譯也整理了一遍。"
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 張椅子（存貨項目）"
  "10 hours of consulting": "10 小時顧問服務"
  "A cancelled order now says so. Before, it was shown like any other order.": "已取消的訂單現在會如實顯示。以前，它看起來和其他訂單沒有分別。"
  "Before": "以前"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "以前，沒開發票就送出的 {0} 張，會從你還欠着的 {1} 張裏扣除，只剩 {2}。現在兩個事實都看得到：待送貨 {1}，待開發票 {0}。"
  "Before: Delivery Status": "以前：運送情況"
  "Cancelled": "已取消"
  "Chairs, and two customers": "椅子，和兩位客戶"
  "Completed": "完成"
  "Customer A": "客戶 A"
  "Customer B": "客戶 B"
  "Deliver 2 chairs": "送貨 2 張椅子"
  "Delivered": "已送貨"
  "Delivered, waiting for {0} to be invoiced": "已送貨，還有 {0} 張等待開發票"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "每位客戶都是先開發票，所以兩個版本結果一致：待送貨 {0} 張椅子。"
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "開了發票的都已送貨，送了貨的都已開發票。沒有需要跟進的事。"
  "Invoice 2 chairs": "為 2 張椅子開發票"
  "Invoiced": "已發票"
  "Invoiced and delivered. Nothing left to do.": "已開發票，也已送貨。沒有剩下要做的事。"
  "Invoiced in full, so the order is Completed.": "已全部開發票，所以訂單的狀況是「完成」。"
  "Invoiced, waiting for {0} to be delivered": "已開發票，還有 {0} 張等待送貨"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "還沒有發生任何事。椅子已為這位客戶預留，訂單正等着你處理。"
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "沒有等待送貨的貨物，但有 {0} 張椅子沒開發票就送出了。以前，這會顯示成令人摸不着頭腦的「待送貨 {1}」。現在，它是一個清楚的開發票提示。"
  "Nothing outstanding": "沒有未完成的事項"
  "Now": "現在"
  "Now: Status": "現在：狀況"
  "One sales order": "一張銷售訂單"
  "Pending": "待定"
  "Qty to deliver": "送貨數量"
  "Qty to invoice": "未開發票貨件數量"
  "Start again": "重新開始"
  "The item's columns": "該項目的各個欄位"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "訂單已經完成了它的任務。還沒開發票的椅子，現在記在這位客戶的「未開發票貨件數量」裏。"
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "訂單已經完成了它的任務。還沒交到客戶手上的椅子，現在記在這位客戶的「送貨數量」裏。舊欄位顯示「已送貨」，但實際上並沒有送貨。"
  "The order is for": "訂單內容"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "沒有東西需要送貨，所以這張訂單一建立，舊欄位就把它標示為「已送貨」。現在，在你開發票之前，它會一直保持「待定」。"
  "What has happened": "發生了甚麼事"
  "no column": "沒有此欄"
labels:
  "Qty to invoice": "未開發票貨件數量"
  "Customers": "客戶"
  "Inventory Items": "存貨品項"
  "Suppliers": "供應商"
  "Edit columns": "編輯行列"
  "Qty to deliver": "送貨數量"
  "Qty to receive": "接收數量"
  "Sales Orders": "銷售訂單"
  "Purchase Orders": "購貨訂單"
  "Delivery Status": "運送情況"
  "Status": "狀況"
  "Pending": "待定"
  "Completed": "完成"
  "Cancelled": "已取消"
  "Delivered": "已送貨"
---
現實中，貨物往往比文件先走一步。你今天把椅子交給客戶，月底才開發票。供應商卸下一板貨，發票一星期後才到。

Manager 一直都能正確記錄這些情況，只是*顯示*得不夠清楚。這個版本解決了這個問題。

## 新增兩個欄位，顯示還沒有發票的貨物

| 新欄位 | 在哪裏找 | 它告訴你甚麼 |
|---|---|---|
| `Qty to invoice` | `Customers`、`Inventory Items` | 貨已送出，但你還沒有開發票。 |
| `Qty awaiting invoice` | `Suppliers`、`Inventory Items` | 貨已收到，但供應商還沒有向你開發票。 |

透過 `Edit columns` 開啟它們。點按任何一個數字，就可以看到背後是哪些客戶、供應商和項目；再點按一次，就能開啟相關文件。

**為甚麼更好**：最容易被遺忘的正是這些貨物。沒開發票就送出的貨，是你還沒有追收的錢。沒有發票就到的貨，是一張正在路上的賬單。現在，它們各有一個一眼就看到的數字，還有一份可以逐項處理的清單。

## 你還欠着的貨，不再被遮蓋

在此之前，Manager 顯示未開發票送貨的方式，是把它們從 `Qty to deliver` 中*減去*。這可能會遮蓋你還欠其他客戶的貨。

::: example
你向客戶 A 開了 10 張椅子的發票，但還沒有送貨。你向客戶 B 送了 4 張椅子，但還沒有開發票。

| 椅子的各個欄位 | 以前 | 現在 |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | 沒有此欄 | 4 |

你欠客戶 A 10 張椅子。客戶 B 那邊發生了甚麼事，並不會改變這一點。
:::

親自試試看。以任何次序開發票和送貨，比較兩個版本：

<div data-widget="uninvoiced-goods"></div>

供應商這邊也一樣：`Qty to receive` 現在顯示你仍在等候的全部貨物，提早到的貨則另外計入 `Qty awaiting invoice`。

::: note
如果更新後 `Qty to deliver` 或 `Qty to receive` 增加了，並不是出了問題。這個差額一直都在，只是現在顯示在旁邊的新欄位裏，而不再從總數中扣除。
:::

你的現有存貨、存貨價值和賬目都不受影響，改變的只是這些數量的顯示方式。指南[Manager 追蹤的各種數量](https://guides.manager.io/inventory/quantities/)逐一說明了它們。

## 訂單有了一個清晰的狀況

在 `Sales Orders` 和 `Purchase Orders` 中，`Delivery Status` 欄位現在簡化為 `Status`。如果你之前開啟了舊欄位，新欄位已經取代了它的位置。

| 狀況 | 意思 |
|---|---|
| `Pending` | 訂單仍需要你處理：當中有些項目既沒有開發票，也沒有送貨 |
| `Completed` | 訂單已經完成了它的任務 |
| `Cancelled` | 你取消了它 |

它給出的答案也比舊欄位更準確：

- 服務類訂單沒有東西需要送貨，以往由你建立的那一刻起就顯示 `Delivered`。現在，在你開發票之前，它會一直保持 `Pending`。
- 已取消的訂單現在會顯示 `Cancelled`。

親眼看看分別：

<div data-widget="order-status"></div>

貨物訂單上的每一個項目，只要開了發票*或者*送了貨，以先發生者為準，訂單就是 `Completed`。這聽起來可能有點早，但這是刻意的安排。訂單是一個承諾。一旦你開了發票或送了貨，承諾就變成了實實在在的東西，Manager 會在該客戶名下繼續替你跟進：先開發票的，記在 `Qty to deliver`；先送貨的，記在 `Qty to invoice`。甚麼都不會遺漏。

::: action
如果你儲存過尋找舊有 `Delivered` 狀況訂單的進階搜尋，請開啟它，確認結果仍然符合你的預期。
:::

更多內容請參閱指南：[報價單和銷售訂單](https://guides.manager.io/sales/quotes-and-orders/)和[購貨訂單](https://guides.manager.io/purchases/purchase-orders/)。

## 62 種語言的翻譯更整齊了

Manager 由世界各地的義工翻譯。多年下來，累積了一些小瑕疵：有的標籤外面多了一對引號，有的多了空格，還有幾個字詞放進了其他語言的檔案裏。

我們把全部 62 種語言檢查了一遍，清理了這些問題。用字沒有任何改動。如果某個標籤放錯了語言，在譯者補上之前會暫時顯示英文。新的 `Qty awaiting invoice` 標籤目前也是英文。

由現在起，會有一項自動檢查，防止這類瑕疵再次進入正式版本。
