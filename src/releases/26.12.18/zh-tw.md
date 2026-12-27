---
title: "補登的早期交易，現在每個日期都看得到"
navTitle: "補登的交易在每個日期都顯示"
description: "如果您輸入的交易日期早於某個帳戶中已有的所有交易，兩者之間各個日期的餘額可能會漏掉它。現在，每個日期的餘額都是正確的。"
sourceHash: "eb3049252941"
strings:
  "1 March": "3月1日"
  "10 January": "1月10日"
  "15 March": "3月15日"
  "28 February": "2月28日"
  "31 December": "12月31日"
  "31 January": "1月31日"
  "31 March": "3月31日"
  "A forgotten payment, entered late": "一筆忘記了、後來才補登的付款"
  "Amount": "款額"
  "Before the fix": "修正前"
  "Date": "日期"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "從 3月1日起，1 月的租金一直都計算在內。受影響的只是更早的日期。"
  "Money put into the account": "存入帳戶的款項"
  "Nothing had happened yet on this date, so zero is right, before and now.": "在這個日期還沒有發生任何事，所以顯示零是對的，以前和現在都一樣。"
  "Now": "現在"
  "Rent paid (entered late)": "支付租金（後來補登）"
  "Sale received": "收到銷售款項"
  "Show the balance as at": "顯示截至該日的餘額"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "這個日期早於 3月1日，而 3月1日原本是這個帳戶的第一天。Manager 當時以為那麼早不可能發生任何事，於是漏掉了 1 月的租金。"
  "Transaction": "交易項目"
---
這個版本只有一項修正，針對一種少見的情況：Manager 顯示的餘額漏掉了您已經輸入的一筆交易。

## 您可能看過的情況

假設某個銀行帳戶的第一筆交易日期是 3月1日。後來您想起 1月10日有一筆租金付款，於是把它輸入進去。

查看 3 月底的餘額，1 月的那筆付款在裡面。查看 1 月底的餘額，Manager 卻顯示為零，就好像這筆付款不存在。

| 截至該日的餘額 | 修正前 | 現在 |
|---|---|---|
| 3月31日 | 包含 1 月的付款 | 包含 1 月的付款 |
| 1月31日 | 零 | 包含 1 月的付款 |

選一個日期比較看看：

<div data-widget="early-balance"></div>

某個期間的報表，如果開始日期落在這段較早的時間裡，也可能出現同樣的偏差。

## 誰可能遇到

只有當您輸入的項目日期*早於*該帳戶中已有的最早一筆交易，然後又查看了兩者之間的某個日期時，才會遇到。這多半發生在您剛開始使用 Manager、不按先後順序補登過往資料的時候，或是您更正開帳之前的某些項目的時候。

這並不限於銀行帳戶。任何帳戶都可能出現同樣的情況，員工、固定資產和庫存品項的餘額也一樣。

## 您的資料始終是安全的

沒有任何資料遺失或儲存錯誤。交易完全按照您輸入的樣子儲存著。Manager 會保留累計總數，好讓餘額立即顯示，而其中一個總數在較早的日期上漏算了這筆新輸入的交易。

## 改了什麼

現在，補登的交易會從它所註明的日期起，立即計入每一個日期。更新後您不需要做任何事。
