---
title: "請求書より先に動いた商品を、もう見失いません"
navTitle: "未請求の商品と注文のステータス"
description: "納品したのにまだ請求していないもの、受け取ったのにまだ請求されていないものを示す、2つの新しい列が加わりました。注文には、わかりやすいステータスが1つだけ付きます。また、62言語の翻訳を整理しました。"
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "椅子10脚（在庫品目）"
  "10 hours of consulting": "コンサルティング10時間"
  "A cancelled order now says so. Before, it was shown like any other order.": "キャンセルした注文は、そのとおりに表示されるようになりました。これまでは、ほかの注文と同じように表示されていました。"
  "Before": "これまで"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "これまでは、請求書なしで納品した{0}が、まだ渡していない{1}から差し引かれ、{2}と表示されていました。これからは両方の事実が見えます。納品する分が{1}、請求する分が{0}です。"
  "Before: Delivery Status": "これまで：配送ステータス"
  "Cancelled": "キャンセルされた"
  "Chairs, and two customers": "椅子と、2人の顧客"
  "Completed": "完了"
  "Customer A": "顧客A"
  "Customer B": "顧客B"
  "Deliver 2 chairs": "椅子2脚を納品"
  "Delivered": "配達済み"
  "Delivered, waiting for {0} to be invoiced": "納品済み、{0}が請求待ち"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "どの顧客にも先に請求しているので、両方のバージョンが一致します。納品する椅子は{0}脚です。"
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "請求したものはすべて納品済みで、納品したものはすべて請求済みです。追いかけるものはありません。"
  "Invoice 2 chairs": "椅子2脚を請求"
  "Invoiced": "請求済み"
  "Invoiced and delivered. Nothing left to do.": "請求も納品も済んでいます。することは残っていません。"
  "Invoiced in full, so the order is Completed.": "全額を請求したので、注文は「完了」です。"
  "Invoiced, waiting for {0} to be delivered": "請求済み、{0}が納品待ち"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "まだ何も起きていません。椅子はこの顧客のために確保されていて、注文はあなたの対応を待っています。"
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "納品待ちのものはありませんが、椅子{0}脚が請求書なしで出ていきました。これまでは、納品する分が{1}という不可解な表示になっていました。これからは、請求を忘れないためのはっきりした目印になります。"
  "Nothing outstanding": "残っているものはありません"
  "Now": "これから"
  "Now: Status": "これから：ステータス"
  "One sales order": "1件の販売注文"
  "Pending": "保留中"
  "Qty to deliver": "配達する数量"
  "Qty to invoice": "請求書に記載する数量"
  "Start again": "最初からやり直す"
  "The item's columns": "品目の列"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "注文は役目を終えました。まだ請求していない椅子は、この顧客の「請求書に記載する数量」に表示されるようになりました。"
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "注文は役目を終えました。まだ渡していない椅子は、この顧客の「配達する数量」に表示されるようになりました。以前の列は「配達済み」と表示していましたが、実際にはそうではありませんでした。"
  "The order is for": "注文の内容"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "納品するものがないので、以前の列は、この注文を作成した瞬間から「配達済み」としていました。これからは、請求書を発行するまで「保留中」のままです。"
  "What has happened": "起きたこと"
  "no column": "列なし"
labels:
  "Qty to invoice": "請求書に記載する数量"
  "Customers": "顧客"
  "Inventory Items": "在庫品目"
  "Suppliers": "供給業者"
  "Edit columns": "列の編集"
  "Qty to deliver": "配達する数量"
  "Qty to receive": "受け取るべき数量"
  "Sales Orders": "販売注文"
  "Purchase Orders": "購入注文"
  "Delivery Status": "配送ステータス"
  "Status": "ステータス"
  "Pending": "保留中"
  "Completed": "完了"
  "Cancelled": "キャンセルされた"
  "Delivered": "配達済み"
---
実際の商売では、書類より先に商品が動くことがよくあります。今日お客様に椅子を渡して、請求書は月末に発行する。供給業者がパレットを置いていき、請求書は1週間後に届く、といった具合です。

Managerは、これを以前から正しく記録してきました。うまくできていなかったのは、それを*見せる*ことです。このリリースで、そこを直しました。

## 請求書のない商品のための2つの新しい列

| 新しい列 | 表示される場所 | わかること |
|---|---|---|
| `Qty to invoice` | `Customers`、`Inventory Items` | 納品済みです。まだ請求書を発行していません。 |
| `Qty awaiting invoice` | `Suppliers`、`Inventory Items` | 受け取り済みです。供給業者からの請求書がまだ届いていません。 |

`Edit columns` で表示をオンにしてください。数字をクリックすると、その内訳となる顧客、供給業者、品目が表示され、もう一度クリックすると書類そのものが開きます。

**なぜ良くなったのか：** これこそ、忘れられがちな商品だからです。請求書なしで出ていった在庫は、まだ請求していないお金です。請求書なしで届いた在庫は、これから届く支払いです。これからは、どちらにもひと目でわかる数字と、順に片づけていける一覧があります。

## まだ渡していない分が、隠れなくなりました

これまでManagerは、未請求の納品分を `Qty to deliver` から*差し引く*ことで表示していました。そのせいで、別の相手にまだ渡していない分が隠れてしまうことがありました。

::: example
顧客Aに椅子10脚の請求書を発行し、まだ納品していません。顧客Bには椅子4脚を納品し、まだ請求書を発行していません。

| 椅子の列 | これまで | これから |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | 列なし | 4 |

顧客Aには椅子10脚を渡す必要があります。顧客Bとの間で起きたことで、それが変わることはありません。
:::

ご自身で試してみてください。請求と納品を好きな順番で行い、両方のバージョンを見比べてみましょう。

<div data-widget="uninvoiced-goods"></div>

供給業者についても同じです。`Qty to receive` には、まだ届くのを待っているものがすべて表示されるようになり、先に届いた商品は `Qty awaiting invoice` で別に数えられます。

::: note
アップデート後に `Qty to deliver` や `Qty to receive` が増えていても、問題はありません。その差は以前からずっとありました。これからは、合計から差し引かれるのではなく、隣の新しい列に表示されます。
:::

手元の在庫、在庫の金額、勘定に影響はありません。変わったのは、これらの数量の見せ方だけです。[Managerが管理する数量](https://guides.manager.io/inventory/quantities/)のガイドで、すべての数量を説明しています。

## 注文に、わかりやすいステータスが1つだけ付きます

`Sales Orders` と `Purchase Orders` では、`Delivery Status` 列がシンプルに `Status` になりました。以前の列を表示していた場合は、新しい列がその場所に入っています。

| ステータス | 意味 |
|---|---|
| `Pending` | 注文はまだあなたの対応を待っています。請求も納品もされていないものが残っています |
| `Completed` | 注文は役目を終えました |
| `Cancelled` | あなたがキャンセルしました |

以前の列よりも、的確な答えを返すようにもなりました。

- 納品するものがないサービスの注文は、これまで作成した瞬間から `Delivered` と表示されていました。これからは、請求書を発行するまで `Pending` のままです。
- キャンセルした注文は、`Cancelled` と表示されるようになりました。

違いをご自身で確かめてみてください。

<div data-widget="order-status"></div>

商品の注文は、注文に含まれる各品目が請求*または*納品された時点で、どちらが先であっても `Completed` になります。早すぎるように聞こえるかもしれませんが、これは意図したものです。注文は約束です。請求または納品をした時点で、その約束は現実のものになります。そこから先は、Managerが顧客のもとで引き続き追いかけます。先に請求した場合は `Qty to deliver` に、先に納品した場合は `Qty to invoice` に表示されます。何ひとつ取りこぼされません。

::: action
以前の `Delivered` ステータスの注文を探す高度なクエリを保存している場合は、開いて、期待どおりの結果がいまも表示されるか確認してください。
:::

詳しくはガイドをご覧ください：[販売見積もりと販売注文](https://guides.manager.io/sales/quotes-and-orders/)、[購入注文](https://guides.manager.io/purchases/purchase-orders/)。

## 62言語の翻訳がすっきりしました

Managerは、世界中のボランティアによって翻訳されています。長い年月の間に、小さな乱れがたまっていました。余計な引用符で囲まれたラベル、余分な空白、別の言語のファイルに紛れ込んだいくつかの言葉などです。

62言語すべてを見直し、これらをきれいにしました。言い回しは一切変えていません。ラベルが別の言語に紛れ込んでいた箇所は、翻訳者が埋めるまで英語で表示されます。新しい `Qty awaiting invoice` のラベルも、いまのところ英語です。

これからは、このような乱れが再びリリースに入り込まないよう、自動チェックが防ぎます。
