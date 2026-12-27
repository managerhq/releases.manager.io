---
title: Never lose track of goods that moved before the invoice
navTitle: Uninvoiced goods and order status
description: Two new columns show what you have delivered but not yet invoiced, and what you have received but not yet been invoiced for. Orders get one clear Status. And the translations in 62 languages got a tidy-up.
areas: [Inventory, Sales orders, Purchase orders, Translations]
---
In real life, goods often move before the paperwork does. You hand chairs to a customer today and invoice at the end of the month. A supplier drops off a pallet and their invoice follows a week later.

Manager has always recorded this correctly. What it did not do well was *show* it. This release fixes that.

## Two new columns for goods without an invoice

| New column | Where to find it | What it tells you |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | You delivered it. You have not invoiced it yet. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | You received it. The supplier has not invoiced you yet. |

Turn them on with `Edit columns`. Click any figure to see which customers, suppliers and items are behind it, and click again to open the documents themselves.

**Why this is better:** these are exactly the goods that get forgotten. Stock that left without an invoice is money you have not asked for. Stock that arrived without an invoice is a bill on its way. Now each has a number you can glance at, and a list you can work through.

## What you still owe is no longer hidden

Until now, Manager showed uninvoiced deliveries by *subtracting* them from `Qty to deliver`. That could hide what you still owed someone else.

::: example
You invoiced customer A for 10 chairs and have not delivered them yet. You delivered 4 chairs to customer B and have not invoiced them yet.

| The chair's columns | Before | Now |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | no column | 4 |

You owe customer A 10 chairs. What happened with customer B does not change that.
:::

Try it yourself. Invoice and deliver in any order and watch both versions:

<div data-widget="uninvoiced-goods"></div>

The same goes for suppliers: `Qty to receive` now shows everything you are still waiting for, and goods that arrived early are counted separately in `Qty awaiting invoice`.

::: note
If `Qty to deliver` or `Qty to receive` went up after updating, nothing is wrong. The difference was always there. It is now shown in the new column next to it, not taken off the total.
:::

Your stock on hand, your stock value and your accounts are not affected. Only the way these quantities are presented changed. The guide to [the quantities Manager tracks](https://guides.manager.io/inventory/quantities/) explains all of them.

## Orders get one clear Status

On `Sales Orders` and `Purchase Orders`, the `Delivery Status` column is now simply `Status`. If you had the old column switched on, the new one has taken its place.

| Status | What it means |
|---|---|
| `Pending` | The order still needs you: something on it has been neither invoiced nor delivered |
| `Completed` | The order has done its job |
| `Cancelled` | You cancelled it |

It also gives better answers than the old column did:

- An order for services, with nothing to deliver, used to show `Delivered` from the moment you created it. It now stays `Pending` until you invoice it.
- A cancelled order now says `Cancelled`.

See the difference for yourself:

<div data-widget="order-status"></div>

An order for goods is `Completed` as soon as each item on it is invoiced *or* delivered, whichever comes first. That can sound early, but it is deliberate. An order is a promise. Once you invoice or deliver, the promise has become something real, and Manager keeps following it for you under the customer: in `Qty to deliver` if you invoiced first, in `Qty to invoice` if you delivered first. Nothing falls through the gap.

::: action
If you saved an advanced query that looks for orders with the old `Delivered` status, open it and check it still shows what you expect.
:::

More in the guides: [sales quotes and orders](https://guides.manager.io/sales/quotes-and-orders/) and [purchase orders](https://guides.manager.io/purchases/purchase-orders/).

## Tidier translations in 62 languages

Manager is translated by volunteers around the world. Over the years, small blemishes had built up: a label wrapped in stray quotation marks, extra spaces, a few words that had landed in the wrong language's file.

We went through all 62 languages and cleaned these up. No wording was changed. Where a label had ended up in the wrong language, it is shown in English until a translator fills it in. The new `Qty awaiting invoice` label is also in English for now.

From now on, an automatic check stops blemishes like these from getting into a release again.
