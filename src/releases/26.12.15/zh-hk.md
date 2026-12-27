---
title: "登入更安全，Manager 在繁忙時依然暢順"
navTitle: "登入更安全，繁忙時更穩定"
description: "登出和更改密碼，現在會影響你登入過的每一部裝置。另外，當其他程式向 Manager 送來大量請求時，正在使用它的人不用再等。"
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "手提電腦登入的複本"
  "Before": "以前"
  "Change password on the office computer": "在辦公室電腦上更改密碼"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "每部裝置都必須用新密碼重新登入。以前，已經登入的裝置完全不受重設影響。"
  "Laptop": "手提電腦"
  "Log out on the laptop": "在手提電腦上登出"
  "Logged in": "已登入"
  "Logged out": "已登出"
  "Now": "現在"
  "Office computer": "辦公室電腦"
  "Phone": "手機"
  "Pick one of the three to see what happens to each device.": "從三項中選一項，看看每部裝置會怎樣。"
  "Refused": "被拒絕"
  "Reset a forgotten password": "重設忘記了的密碼"
  "Start again": "重新開始"
  "Still works": "仍然有效"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "無論以前還是現在，手提電腦都會登出，你的其他裝置不受影響。分別在幕後：以前，手提電腦只是忘記了它的登入，而那次登入的複本仍然會被接受。現在，登入本身被取消了。"
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "你進行更改的辦公室電腦保持登入。手提電腦和手機必須用新密碼重新登入。以前，它們照常使用，不受影響。"
  "What do you do?": "你要做甚麼？"
  "You are logged in on three devices": "你在三部裝置上登入了"
labels:
  "Logout": "登出"
---
這次為在網上使用 Manager 的企業帶來三項改進，適用於雲端版和伺服器版。其中兩項令你的登入更安全，另一項令 Manager 在其他程式忙着存取它時，對使用它的人依然保持暢順。

## 更改密碼會保護每一部裝置

更改密碼最常見的原因，是擔心有其他人知道了密碼。在此之前，更改密碼對已經登入的人毫無影響。他們照樣留在裏面。

由這個版本起：

- **更改密碼**後，你會在其他所有裝置上被登出。你進行更改的那部裝置則保持登入。
- **重設忘記了的密碼**後，你會在所有裝置上被登出。你需要用新密碼重新登入。

試試看：

<div data-widget="sessions"></div>

| 你的操作 | 其他裝置（以前） | 其他裝置（現在） |
|---|---|---|
| 更改密碼 | 保持登入 | 已登出 |
| 重設忘記了的密碼 | 保持登入 | 已登出 |

::: action
無需任何設定。只要記得，更改密碼後需要在其他裝置上重新登入。
:::

## 登出就是真正登出

`Logout` 現在會在 Manager 本身取消你的登入，而不只是在你正在使用的瀏覽器裏。

以前，瀏覽器會忘記你已登入，但如果有人設法複製了那次登入，Manager 仍然會接受它。這樣做既要花一番工夫，也要心懷不軌，但在共用或借來的電腦上，這正是你想杜絕的事。現在它已被杜絕：你一登出，那次登入在任何地方都即時失效。

## 其他程式繁忙時，Manager 依然暢順

不少企業會把其他軟件連接到 Manager：例如會建立發票的網店，或者在夜間匯入銀行交易的指令碼。這些程式送出請求的速度，遠遠快過人手點按。

有兩處改動，令在 Manager 裏工作的人感覺不到這些：

- **程式的請求輪流處理**：當程式送出的請求超過伺服器一次過能處理的數量時，多出來的請求會在一條很短的隊伍裏等候。程式只是稍遲一點得到回覆。在瀏覽器中使用 Manager 的人永遠不用排這條隊。
- **辨認程式更快**：檢查密碼是刻意做得很慢的，好讓猜密碼變得毫無希望。以前，程式的每一個請求都要經過這項檢查。現在 Manager 會記住已經放行過的程式，所以檢查只做一次。錯誤的密碼仍然每次都會完整檢查。

**為甚麼重要**：夜間匯入或繁忙的整合，絕不應該成為你的畫面變慢的原因。

::: note 開發人員須知
請每次送出少量請求，而不是幾百個。如果 Manager 回覆說它太忙（狀態 ``429``），請等一秒再重新送出請求。請參閱 [API 指南](https://guides.manager.io/admin/api/)。
:::
