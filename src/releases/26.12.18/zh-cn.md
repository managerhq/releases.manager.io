---
title: "补录的早期交易，现在每个日期都能看到"
navTitle: "补录的交易在每个日期都显示"
description: "如果您录入的交易日期早于某个账户中已有的所有交易，那么两者之间各日期的余额可能会漏掉它。现在，每个日期的余额都是正确的。"
sourceHash: "eb3049252941"
strings:
  "1 March": "3月1日"
  "10 January": "1月10日"
  "15 March": "3月15日"
  "28 February": "2月28日"
  "31 December": "12月31日"
  "31 January": "1月31日"
  "31 March": "3月31日"
  "A forgotten payment, entered late": "一笔忘记了、后来才补录的付款"
  "Amount": "金额"
  "Before the fix": "修复前"
  "Date": "日期"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "从 3月1日起，1 月的租金一直都计算在内。受影响的只是更早的日期。"
  "Money put into the account": "存入账户的钱"
  "Nothing had happened yet on this date, so zero is right, before and now.": "在这个日期还没有发生任何事，所以显示零是对的，以前和现在都一样。"
  "Now": "现在"
  "Rent paid (entered late)": "支付租金（后来补录）"
  "Sale received": "收到销售款"
  "Show the balance as at": "显示截至该日的余额"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "这个日期早于 3月1日，而 3月1日原本是这个账户的第一天。Manager 当时以为那么早不可能发生任何事，于是漏掉了 1 月的租金。"
  "Transaction": "交易"
---
这个版本只有一项修复，针对一种少见的情况：Manager 显示的余额漏掉了您已经录入的一笔交易。

## 您可能看到过的情况

假设某个银行账户的第一笔交易日期是 3月1日。后来您想起 1月10日有一笔租金付款，于是把它录了进去。

查看 3 月底的余额，1 月的那笔付款在里面。查看 1 月底的余额，Manager 却显示为零，就好像这笔付款不存在。

| 截至该日的余额 | 修复前 | 现在 |
|---|---|---|
| 3月31日 | 包含 1 月的付款 | 包含 1 月的付款 |
| 1月31日 | 零 | 包含 1 月的付款 |

选一个日期比较一下：

<div data-widget="early-balance"></div>

某个期间的报表，如果起始日期落在这段较早的时间里，也可能出现同样的偏差。

## 谁可能遇到

只有当您录入的内容日期*早于*该账户中已有的最早一笔交易，然后又查看了两者之间的某个日期时，才会遇到。这多半发生在您刚开始使用 Manager、不按先后顺序补录历史数据的时候，或者您更正建账之前的某些内容的时候。

这并不限于银行账户。任何账户都可能出现同样的情况，员工、固定资产和库存物品的余额也是如此。

## 您的数据始终是安全的

没有任何数据丢失或存错。交易完全按照您录入的样子保存着。Manager 会保留累计总数，好让余额瞬间显示出来，而其中一个总数在较早的日期上漏算了这笔新录入的交易。

## 改了什么

现在，补录的交易会从它所注明的日期起，立即计入每一个日期。更新后您不需要做任何事。
