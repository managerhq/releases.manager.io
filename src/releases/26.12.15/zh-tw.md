---
title: "登入更安全，Manager 在高負載下依然順暢"
navTitle: "登入更安全，高負載下更穩"
description: "登出和變更密碼，現在會影響您登入過的每一台裝置。另外，當其他程式向 Manager 送來大量請求時，正在使用它的人不必再等待。"
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "筆記型電腦登入的複本"
  "Before": "以前"
  "Change password on the office computer": "在辦公室電腦上變更密碼"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "每台裝置都必須用新密碼重新登入。以前，已經登入的裝置完全不受重設影響。"
  "Laptop": "筆記型電腦"
  "Log out on the laptop": "在筆記型電腦上登出"
  "Logged in": "已登入"
  "Logged out": "已登出"
  "Now": "現在"
  "Office computer": "辦公室電腦"
  "Phone": "手機"
  "Pick one of the three to see what happens to each device.": "從三項中選一項，看看每台裝置會怎樣。"
  "Refused": "被拒絕"
  "Reset a forgotten password": "重設忘記的密碼"
  "Start again": "重新開始"
  "Still works": "仍然有效"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "無論以前還是現在，筆記型電腦都會登出，您的其他裝置不受影響。差別在幕後：以前，筆記型電腦只是忘記了它的登入，而那次登入的複本仍然會被接受。現在，登入本身被取消了。"
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "您進行變更的辦公室電腦保持登入。筆記型電腦和手機必須用新密碼重新登入。以前，它們照常使用，不受影響。"
  "What do you do?": "您要做什麼？"
  "You are logged in on three devices": "您在三台裝置上登入了"
labels:
  "Logout": "登出"
---
這次為線上使用 Manager 的企業帶來三項改進，適用於雲端版和伺服器版。其中兩項讓您的登入更安全，另一項讓 Manager 在其他程式忙著存取它時，對使用它的人依然保持順暢。

## 變更密碼會保護每一台裝置

變更密碼最常見的原因，是擔心別人知道了密碼。在此之前，變更密碼對已經登入的人毫無影響。他們照樣留在裡面。

從這個版本起：

- **變更密碼**後，您會在其他所有裝置上被登出。您進行變更的那台裝置則保持登入。
- **重設忘記的密碼**後，您會在所有裝置上被登出。您需要用新密碼重新登入。

試試看：

<div data-widget="sessions"></div>

| 您的操作 | 其他裝置（以前） | 其他裝置（現在） |
|---|---|---|
| 變更密碼 | 保持登入 | 已登出 |
| 重設忘記的密碼 | 保持登入 | 已登出 |

::: action
不需要任何設定。只要記得，變更密碼後需要在其他裝置上重新登入。
:::

## 登出就是真正登出

`Logout` 現在會在 Manager 本身取消您的登入，而不只是在您正在使用的瀏覽器裡。

以前，瀏覽器會忘記您已登入，但如果有人設法複製了那次登入，Manager 仍然會接受它。這樣做既要費一番工夫，也得心懷不軌，但在共用或借來的電腦上，這正是您想杜絕的事。現在它已被杜絕：您一登出，那次登入在任何地方都立即失效。

## 其他程式忙碌時，Manager 依然順暢

許多企業會把其他軟體連接到 Manager：例如會建立帳單的網路商店，或是在夜間匯入銀行交易的指令碼。這些程式送出請求的速度，遠遠快過人的點按。

有兩處改動，讓在 Manager 裡工作的人感覺不到這些：

- **程式的請求輪流處理**：當程式送出的請求超過伺服器一次能處理的數量時，多出來的請求會在一個很短的佇列裡等候。程式只是稍晚一點得到回覆。在瀏覽器中使用 Manager 的人永遠不用排這個隊。
- **辨識程式更快**：檢查密碼是刻意做得很慢的，好讓猜密碼變得毫無希望。以前，程式的每一個請求都要經過這項檢查。現在 Manager 會記住已經放行過的程式，所以檢查只做一次。錯誤的密碼仍然每次都會完整檢查。

**為什麼重要**：夜間匯入或忙碌的整合，絕不應該成為您的畫面變慢的原因。

::: note 開發人員須知
請一次送出少量請求，而不是幾百個。如果 Manager 回覆說它太忙（狀態 ``429``），請等一秒再重新送出請求。請參閱 [API 指南](https://guides.manager.io/admin/api/)。
:::
