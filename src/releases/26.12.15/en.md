---
title: Safer logins, and a Manager that stays quick under load
navTitle: Safer logins, steadier under load
description: Logging out and changing your password now reach every device you are logged in on. And when another program sends Manager a flood of requests, the people using it no longer have to wait.
areas: [Security, Users, Performance]
previous: 26.11.27
---
Three improvements for businesses that use Manager online: the cloud edition and the server edition. Two make your login safer. One keeps Manager quick for people while other programs are busy with it.

## Changing your password protects every device

The usual reason to change a password is the worry that someone else knows it. Until now, changing it did nothing about anyone who was already logged in. They simply stayed in.

From this version:

- **Change your password**, and you are logged out everywhere else. The device you made the change on stays logged in.
- **Reset a forgotten password**, and you are logged out everywhere. You log in again with the new password.

Try it:

<div data-widget="sessions"></div>

| You do this | Other devices before | Other devices now |
|---|---|---|
| Change your password | Stay logged in | Logged out |
| Reset a forgotten password | Stay logged in | Logged out |

::: action
Nothing to set up. Just expect to log in again on your other devices after changing your password.
:::

## Logging out really logs you out

`Logout` now cancels your login in Manager itself, not only in the browser you are using.

Before, the browser forgot that you were logged in, but Manager would still have accepted that same login if someone had managed to copy it. That took effort and bad intent, but on a shared or borrowed computer it is exactly what you want to rule out. Now it is ruled out: once you log out, that login is finished everywhere.

## Manager stays quick when other programs are busy

Many businesses connect other software to Manager: a web shop that creates invoices, a script that imports bank transactions overnight. These programs can send requests far faster than a person clicks.

Two things changed so that people working in Manager do not feel it:

- **Requests from programs take turns.** When a program sends more than the server can handle at once, the extra requests wait in a short queue. The program just gets its answers a little later. People using Manager in a browser never wait in that queue.
- **Programs are recognised faster.** Checking a password is slow on purpose, to make guessing hopeless. A program used to go through that check on every single request. Now Manager remembers a program it has already let in, so the check is done once. Wrong passwords are still checked in full, every time.

**Why this matters:** an overnight import or a busy integration should never be the reason your screen feels slow.

::: note For developers
Send a handful of requests at a time, not hundreds. If Manager answers that it is too busy (status ``429``), wait a second and send the request again. See [the API guide](https://guides.manager.io/admin/api/).
:::
