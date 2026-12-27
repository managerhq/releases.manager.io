---
title: Back-dated entries now show up on every date
navTitle: Back-dated entries on every date
description: If you entered a transaction dated earlier than anything already in an account, balances for the dates in between could miss it. They are now right on every date.
areas: [Reports, Balances]
---
One fix in this release, for a rare situation where Manager showed a balance that was missing a transaction you had entered.

## What you might have seen

Say a bank account's first transaction is dated 1 March. Later you remember a rent payment from 10 January and enter it.

Ask for the balance at the end of March, and the January payment was there. Ask for the balance at the end of January, and Manager showed zero, as if the payment did not exist.

| Balance as at | Before the fix | Now |
|---|---|---|
| 31 March | Includes the January payment | Includes the January payment |
| 31 January | Zero | Includes the January payment |

Pick a date and compare:

<div data-widget="early-balance"></div>

A report for a period could be off in the same way, when the period started in that early stretch.

## Who could run into it

Only if you entered something dated *before* the earliest transaction already in that account, and then looked at a date in between. That mostly happens when you are new to Manager and entering your history out of order, or when you correct something from before your books began.

It was not limited to bank accounts. The same could happen with any account, and with the balances of employees, fixed assets and inventory items.

## Your data was always safe

Nothing was lost or stored wrongly. The transaction was saved exactly as you entered it. Manager keeps running totals so that balances appear instantly, and one of those totals overlooked the new entry for early dates.

## What changed

Manager now counts a back-dated entry on every date from the day it is dated, straight away. There is nothing you need to do after updating.
