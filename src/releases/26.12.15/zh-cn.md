---
title: "登录更安全，Manager 在高负载下依然流畅"
navTitle: "登录更安全，高负载下更稳"
description: "登出和更改密码现在会作用到您登录过的每一台设备。另外，当其他程序向 Manager 发来大量请求时，正在使用它的人不必再等待。"
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "笔记本电脑登录的副本"
  "Before": "以前"
  "Change password on the office computer": "在办公室电脑上更改密码"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "每台设备都必须用新密码重新登录。以前，已经登录的设备完全不受重置影响。"
  "Laptop": "笔记本电脑"
  "Log out on the laptop": "在笔记本电脑上登出"
  "Logged in": "已登录"
  "Logged out": "已登出"
  "Now": "现在"
  "Office computer": "办公室电脑"
  "Phone": "手机"
  "Pick one of the three to see what happens to each device.": "从三项中选一项，看看每台设备会怎样。"
  "Refused": "被拒绝"
  "Reset a forgotten password": "重置忘记的密码"
  "Start again": "重新开始"
  "Still works": "仍然有效"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "无论以前还是现在，笔记本电脑都会登出，您的其他设备不受影响。区别在幕后：以前，笔记本电脑只是忘记了它的登录，而那次登录的副本仍然会被接受。现在，登录本身被取消了。"
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "您进行更改的办公室电脑保持登录。笔记本电脑和手机必须用新密码重新登录。以前，它们照常使用，不受影响。"
  "What do you do?": "您要做什么？"
  "You are logged in on three devices": "您在三台设备上登录了"
labels:
  "Logout": "登出"
---
这次为在线使用 Manager 的企业带来三项改进，适用于云端版和服务器版。其中两项让您的登录更安全，另一项让 Manager 在其他程序忙着访问它时，对使用它的人依然保持流畅。

## 更改密码会保护每一台设备

更改密码最常见的原因，是担心别人知道了密码。在此之前，更改密码对已经登录的人毫无影响。他们照样留在里面。

从这个版本起：

- **更改密码**后，您会在其他所有设备上被登出。您进行更改的那台设备保持登录。
- **重置忘记的密码**后，您会在所有设备上被登出。您需要用新密码重新登录。

试一试：

<div data-widget="sessions"></div>

| 您的操作 | 其他设备（以前） | 其他设备（现在） |
|---|---|---|
| 更改密码 | 保持登录 | 已登出 |
| 重置忘记的密码 | 保持登录 | 已登出 |

::: action
无需任何设置。只要记得，更改密码后需要在其他设备上重新登录。
:::

## 登出就是真正登出

`Logout` 现在会在 Manager 本身取消您的登录，而不只是在您正在使用的浏览器里。

以前，浏览器会忘记您已登录，但如果有人设法复制了那次登录，Manager 仍然会接受它。这样做既要费一番功夫，又得心怀恶意，但在共用或借来的电脑上，这正是您想杜绝的事。现在它被杜绝了：一旦您登出，那次登录在任何地方都就此失效。

## 其他程序繁忙时，Manager 依然流畅

许多企业会把其他软件连接到 Manager：比如创建发票的网店，或者夜间导入银行交易的脚本。这些程序发送请求的速度，远远快过人的点击。

有两处改动，让在 Manager 里工作的人感觉不到这些：

- **程序的请求轮流处理**：当程序发送的请求超过服务器一次能处理的数量时，多出来的请求会在一个很短的队列里等待。程序只是稍晚一点得到答复。在浏览器中使用 Manager 的人永远不用排这个队。
- **识别程序更快**：检查密码是故意做得很慢的，好让猜密码变得毫无希望。以前，程序的每一个请求都要经过这项检查。现在 Manager 会记住已经放行过的程序，所以检查只做一次。错误的密码仍然每次都会完整检查。

**为什么重要**：夜间导入或繁忙的集成，绝不应该成为您屏幕变慢的原因。

::: note 开发者须知
请一次发送少量请求，而不是几百个。如果 Manager 回复说它太忙（状态 ``429``），请等一秒再重新发送请求。参见 [API 指南](https://guides.manager.io/admin/api/)。
:::
