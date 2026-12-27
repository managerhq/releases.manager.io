---
title: "補記的早期交易，現在每個日期都看得到"
navTitle: "補記的交易在每個日期都顯示"
description: "如果你輸入的交易日期早於某個賬戶內已有的所有交易，兩者之間各個日期的結餘可能會漏掉它。現在，每個日期的結餘都是正確的。"
sourceHash: "eb3049252941"
strings:
  "1 March": "3月1日"
  "10 January": "1月10日"
  "15 March": "3月15日"
  "28 February": "2月28日"
  "31 December": "12月31日"
  "31 January": "1月31日"
  "31 March": "3月31日"
  "A forgotten payment, entered late": "一筆忘記了、後來才補記的付款"
  "Amount": "款額"
  "Before the fix": "修正前"
  "Date": "日期"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "由 3月1日起，1 月的租金一直都計算在內。受影響的只是更早的日期。"
  "Money put into the account": "存入賬戶的款項"
  "Nothing had happened yet on this date, so zero is right, before and now.": "在這個日期還沒有發生任何事，所以顯示零是對的，以前和現在都一樣。"
  "Now": "現在"
  "Rent paid (entered late)": "支付租金（後來補記）"
  "Sale received": "收到銷售款項"
  "Show the balance as at": "顯示截至該日的結餘"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "這個日期早於 3月1日，而 3月1日原本是這個賬戶的第一天。Manager 當時以為那麼早不可能發生任何事，於是漏掉了 1 月的租金。"
  "Transaction": "交易"
---
這個版本只有一項修正，針對一種少見的情況：Manager 顯示的結餘漏掉了你已經輸入的一筆交易。

## 你可能見過的情況

假設某個銀行賬戶的第一筆交易日期是 3月1日。後來你記起 1月10日有一筆租金付款，於是把它輸入。

查看 3 月底的結餘，1 月的那筆付款在裏面。查看 1 月底的結餘，Manager 卻顯示為零，就好像這筆付款不存在。

| 截至該日的結餘 | 修正前 | 現在 |
|---|---|---|
| 3月31日 | 包括 1 月的付款 | 包括 1 月的付款 |
| 1月31日 | 零 | 包括 1 月的付款 |

選一個日期比較一下：

<div data-widget="early-balance"></div>

某個期間的報告，如果開始日期落在這段較早的時間內，也可能出現同樣的偏差。

## 誰可能遇到

只有當你輸入的項目日期*早於*該賬戶內已有的最早一筆交易，然後又查看了兩者之間的某個日期時，才會遇到。這多數發生在你剛開始使用 Manager、不按先後次序補記過往資料的時候，或者你更正開賬之前的某些項目的時候。

這並不限於銀行賬戶。任何賬戶都可能出現同樣的情況，員工、固定資產和存貨項目的結餘也一樣。

## 你的資料一直都安全

沒有任何資料遺失或儲存錯誤。交易完全按照你輸入的樣子儲存着。Manager 會保留累計總數，好讓結餘即時顯示，而其中一個總數在較早的日期上漏計了這筆新輸入的交易。

## 改了甚麼

現在，補記的交易會由它所註明的日期起，即時計入每一個日期。更新後你不需要做任何事。
