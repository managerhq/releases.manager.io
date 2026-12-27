---
title: "货物先动、发票后到，也不会再跟丢"
navTitle: "未开票货物与订单状态"
description: "新增两列，分别显示您已交货但尚未开发票的数量，以及您已收货但供应商尚未向您开发票的数量。订单现在只有一个清晰的状态。另外，62 种语言的翻译也整理了一遍。"
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 把椅子（库存物品）"
  "10 hours of consulting": "10 小时咨询服务"
  "A cancelled order now says so. Before, it was shown like any other order.": "已取消的订单现在会如实显示。以前，它看起来和其他订单没有区别。"
  "Before": "以前"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "以前，没开发票就交货的 {0} 把，会从您还欠着的 {1} 把里扣掉，只剩 {2}。现在两个事实都能看到：待交货 {1}，待开发票 {0}。"
  "Before: Delivery Status": "以前：送货状态"
  "Cancelled": "已取消"
  "Chairs, and two customers": "椅子，和两位客户"
  "Completed": "完成"
  "Customer A": "客户 A"
  "Customer B": "客户 B"
  "Deliver 2 chairs": "交货 2 把椅子"
  "Delivered": "已交付"
  "Delivered, waiting for {0} to be invoiced": "已交货，还有 {0} 把等待开发票"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "每位客户都是先开的发票，所以两个版本结果一致：待交货 {0} 把椅子。"
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "开了发票的都已交货，交了货的都已开发票。没有需要跟进的事。"
  "Invoice 2 chairs": "为 2 把椅子开发票"
  "Invoiced": "已开票"
  "Invoiced and delivered. Nothing left to do.": "已开发票，也已交货。没有剩下要做的事。"
  "Invoiced in full, so the order is Completed.": "已全部开发票，所以订单的状态是“完成”。"
  "Invoiced, waiting for {0} to be delivered": "已开发票，还有 {0} 把等待交货"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "还没有发生任何事。椅子已为这位客户预留，订单正等着您处理。"
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "没有等待交货的货物，但有 {0} 把椅子没开发票就发出去了。以前，这会显示成让人摸不着头脑的“待交货 {1}”。现在，它是一条清楚的开发票提醒。"
  "Nothing outstanding": "没有未结事项"
  "Now": "现在"
  "Now: Status": "现在：状态"
  "One sales order": "一张销售订单"
  "Pending": "未核实"
  "Qty to deliver": "待交货数量"
  "Qty to invoice": "应发票数量"
  "Start again": "重新开始"
  "The item's columns": "该物品的各列"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "订单已经完成了它的使命。还没开发票的椅子，现在记在这位客户的“应发票数量”里。"
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "订单已经完成了它的使命。还没交到客户手上的椅子，现在记在这位客户的“待交货数量”里。旧列显示“已交付”，可实际上并没有交付。"
  "The order is for": "订单内容"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "没有东西需要交货，所以这张订单一创建，旧列就把它标为“已交付”。现在，在您开发票之前，它会一直保持“未核实”。"
  "What has happened": "发生了什么"
  "no column": "没有此列"
labels:
  "Qty to invoice": "应发票数量"
  "Customers": "客户"
  "Inventory Items": "库存物品"
  "Suppliers": "供应商"
  "Edit columns": "编辑列"
  "Qty to deliver": "待交货数量"
  "Qty to receive": "待入库数量"
  "Sales Orders": "销售订单"
  "Purchase Orders": "采购订单"
  "Delivery Status": "送货状态"
  "Status": "状态"
  "Pending": "未核实"
  "Completed": "完成"
  "Cancelled": "已取消"
  "Delivered": "已交付"
---
现实中，货物常常比单据先走一步。您今天把椅子交给客户，月底才开发票。供应商卸下一托盘货，发票一周后才到。

Manager 一直都能正确记录这些情况，只是*显示*得不够清楚。这个版本解决了这个问题。

## 新增两列，显示还没有发票的货物

| 新列 | 在哪里找 | 它告诉您什么 |
|---|---|---|
| `Qty to invoice` | `Customers`、`Inventory Items` | 货已交付，但您还没有开发票。 |
| `Qty awaiting invoice` | `Suppliers`、`Inventory Items` | 货已收到，但供应商还没有给您开发票。 |

通过 `Edit columns` 打开它们。点击任意数字，可以看到背后是哪些客户、供应商和物品；再点一次，就能打开相关单据。

**为什么更好**：最容易被忘掉的正是这些货物。没开发票就发出去的货，是您还没去要的钱。没有发票就到的货，是一张正在路上的账单。现在，它们各有一个一眼就能看到的数字，还有一份可以逐项处理的清单。

## 您还欠着的货，不再被遮住

在此之前，Manager 显示未开票交货的方式，是把它们从 `Qty to deliver` 中*减掉*。这可能会遮住您还欠其他客户的货。

::: example
您给客户 A 开了 10 把椅子的发票，但还没有交货。您给客户 B 交了 4 把椅子，但还没有开发票。

| 椅子的各列 | 以前 | 现在 |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | 没有此列 | 4 |

您欠客户 A 10 把椅子。客户 B 那边发生了什么，并不会改变这一点。
:::

亲自试一试。按任意顺序开发票和交货，对比两个版本：

<div data-widget="uninvoiced-goods"></div>

供应商这边也一样：`Qty to receive` 现在显示您仍在等待的全部货物，提前到的货则单独计入 `Qty awaiting invoice`。

::: note
如果更新后 `Qty to deliver` 或 `Qty to receive` 变大了，并不是出了问题。这个差额一直都在，只是现在显示在旁边的新列里，而不再从总数中扣掉。
:::

您的现有库存、库存价值和账目都不受影响，改变的只是这些数量的呈现方式。指南[Manager 跟踪的各种数量](https://guides.manager.io/inventory/quantities/)对它们一一作了说明。

## 订单有了一个清晰的状态

在 `Sales Orders` 和 `Purchase Orders` 中，`Delivery Status` 列现在简化为 `Status`。如果您之前打开了旧列，新列已经取代了它的位置。

| 状态 | 含义 |
|---|---|
| `Pending` | 订单还需要您处理：其中有些内容既没有开发票，也没有交货 |
| `Completed` | 订单已经完成了它的使命 |
| `Cancelled` | 您取消了它 |

它给出的答案也比旧列更准确：

- 服务类订单没有东西需要交货，过去从您创建的那一刻起就显示 `Delivered`。现在，在您开发票之前，它会一直保持 `Pending`。
- 已取消的订单现在会显示 `Cancelled`。

亲眼看看区别：

<div data-widget="order-status"></div>

货物订单中的每一项，只要开了发票*或者*交了货，以先发生的为准，订单就是 `Completed`。这听起来可能有点早，但这是有意为之。订单是一个承诺。一旦您开了发票或交了货，承诺就变成了实实在在的东西，Manager 会在该客户名下继续替您跟进：先开发票的，记在 `Qty to deliver`；先交货的，记在 `Qty to invoice`。什么都不会漏掉。

::: action
如果您保存过查找旧 `Delivered` 状态订单的高级查询，请打开它，确认结果仍然符合您的预期。
:::

更多内容请见指南：[销售报价和订单](https://guides.manager.io/sales/quotes-and-orders/)和[采购订单](https://guides.manager.io/purchases/purchase-orders/)。

## 62 种语言的翻译更整洁了

Manager 由世界各地的志愿者翻译。多年下来，积累了一些小瑕疵：有的标签外面多了一对引号，有的多了空格，还有几个词放进了别的语言的文件里。

我们把全部 62 种语言检查了一遍，清理了这些问题。措辞没有任何改动。如果某个标签放错了语言，在译者补上之前会暂时显示英文。新的 `Qty awaiting invoice` 标签目前也是英文。

从现在起，会有一项自动检查，防止这类瑕疵再次进入正式版本。
