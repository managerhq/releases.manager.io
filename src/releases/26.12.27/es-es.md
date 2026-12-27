---
title: "No pierda de vista la mercancía que se movió antes que la factura"
navTitle: "Mercancía sin facturar y estado de los pedidos"
description: "Dos columnas nuevas muestran lo que usted ha entregado pero aún no ha facturado, y lo que ha recibido pero aún no le han facturado. Los pedidos tienen ahora un único Estado, claro. Y las traducciones a 62 idiomas han quedado más limpias."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 sillas (un artículo de existencias)"
  "10 hours of consulting": "10 horas de consultoría"
  "A cancelled order now says so. Before, it was shown like any other order.": "Un pedido cancelado ahora lo dice. Antes se mostraba como cualquier otro pedido."
  "Before": "Antes"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Antes, las {0} entregadas sin factura se descontaban de las {1} que usted todavía debe, y quedaban {2}. Ahora ve los dos datos: {1} por entregar y {0} por facturar."
  "Before: Delivery Status": "Antes: Estado de entrega"
  "Cancelled": "Cancelado"
  "Chairs, and two customers": "Sillas y dos clientes"
  "Completed": "Terminado"
  "Customer A": "Cliente A"
  "Customer B": "Cliente B"
  "Deliver 2 chairs": "Entregar 2 sillas"
  "Delivered": "Entregado"
  "Delivered, waiting for {0} to be invoiced": "Entregado, faltan {0} por facturar"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "A todos los clientes se les ha facturado primero, así que las dos versiones coinciden: {0} sillas por entregar."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Todo lo facturado se ha entregado y todo lo entregado se ha facturado. No hay nada que reclamar."
  "Invoice 2 chairs": "Facturar 2 sillas"
  "Invoiced": "Facturado"
  "Invoiced and delivered. Nothing left to do.": "Facturado y entregado. No queda nada por hacer."
  "Invoiced in full, so the order is Completed.": "Facturado por completo, así que el pedido está en Terminado."
  "Invoiced, waiting for {0} to be delivered": "Facturado, faltan {0} por entregar"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Todavía no ha pasado nada. Las sillas están reservadas para este cliente y el pedido le está esperando a usted."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "No hay nada pendiente de entrega, pero {0} sillas han salido sin factura. Antes, eso aparecía como un desconcertante {1} por entregar. Ahora es un recordatorio claro de que hay que facturar."
  "Nothing outstanding": "Nada pendiente"
  "Now": "Ahora"
  "Now: Status": "Ahora: Estado"
  "One sales order": "Un pedido de venta"
  "Pending": "Pendiente"
  "Qty to deliver": "Cant. a entregar"
  "Qty to invoice": "Cantidad a facturar"
  "Start again": "Empezar de nuevo"
  "The item's columns": "Las columnas del artículo"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "El pedido ha cumplido su función. Las sillas que faltan por facturar están ahora en Cantidad a facturar de este cliente."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "El pedido ha cumplido su función. Las sillas que faltan por entregar están ahora en Cant. a entregar de este cliente. La columna anterior decía Entregado, y no lo estaban."
  "The order is for": "El pedido es de"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "No hay nada que entregar, así que la columna anterior marcaba este pedido como Entregado desde el momento en que se creaba. Ahora sigue en Pendiente hasta que usted lo factura."
  "What has happened": "Qué ha pasado"
  "no column": "sin columna"
labels:
  "Qty to invoice": "Cantidad a facturar"
  "Customers": "Clientes"
  "Inventory Items": "Artículos de existencias"
  "Suppliers": "Proveedores"
  "Edit columns": "Editar columnas"
  "Qty to deliver": "Cant. a entregar"
  "Qty to receive": "Cant. a recibir"
  "Sales Orders": "Pedidos de venta"
  "Purchase Orders": "Pedido de compra"
  "Delivery Status": "Estado de entrega"
  "Status": "Estado"
  "Pending": "Pendiente"
  "Completed": "Terminado"
  "Cancelled": "Cancelado"
  "Delivered": "Entregado"
---
En la vida real, la mercancía suele moverse antes que el papeleo. Usted entrega unas sillas a un cliente hoy y factura a final de mes. Un proveedor deja un palé y su factura llega una semana después.

Manager siempre ha registrado esto correctamente. Lo que no hacía bien era *mostrarlo*. Esta versión lo arregla.

## Dos columnas nuevas para la mercancía sin factura

| Columna nueva | Dónde encontrarla | Qué le dice |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Usted lo ha entregado. Todavía no lo ha facturado. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Usted lo ha recibido. El proveedor todavía no le ha facturado. |

Actívelas con `Edit columns`. Haga clic en cualquier cifra para ver qué clientes, proveedores y artículos hay detrás, y haga clic otra vez para abrir los propios documentos.

**Por qué es mejor:** esta es justo la mercancía que se olvida. Las existencias que han salido sin factura son dinero que usted aún no ha reclamado. Las existencias que han llegado sin factura son una factura por pagar que viene de camino. Ahora cada una tiene una cifra que puede ver de un vistazo y una lista que puede ir resolviendo.

## Lo que usted todavía debe ya no queda oculto

Hasta ahora, Manager mostraba las entregas sin facturar *restándolas* de `Qty to deliver`. Eso podía ocultar lo que usted todavía debía a otra persona.

::: example
Ha facturado 10 sillas al cliente A y todavía no se las ha entregado. Ha entregado 4 sillas al cliente B y todavía no se las ha facturado.

| Las columnas de la silla | Antes | Ahora |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | sin columna | 4 |

Usted debe 10 sillas al cliente A. Lo que ha pasado con el cliente B no cambia eso.
:::

Pruébelo usted mismo. Facture y entregue en cualquier orden y observe las dos versiones:

<div data-widget="uninvoiced-goods"></div>

Lo mismo vale para los proveedores: `Qty to receive` muestra ahora todo lo que usted sigue esperando, y la mercancía que ha llegado antes se cuenta aparte en `Qty awaiting invoice`.

::: note
Si `Qty to deliver` o `Qty to receive` ha aumentado después de actualizar, no pasa nada malo. La diferencia siempre estuvo ahí. Ahora se muestra en la columna nueva de al lado, en lugar de descontarse del total.
:::

Sus existencias disponibles, el valor de sus existencias y sus cuentas no se ven afectados. Solo ha cambiado la forma de presentar estas cantidades. La guía sobre [las cantidades que Manager controla](https://guides.manager.io/inventory/quantities/) las explica todas.

## Los pedidos tienen un único Estado, claro

En `Sales Orders` y `Purchase Orders`, la columna `Delivery Status` es ahora simplemente `Status`. Si tenía activada la columna anterior, la nueva ha ocupado su lugar.

| Estado | Qué significa |
|---|---|
| `Pending` | El pedido todavía le necesita: algo en él no se ha facturado ni entregado |
| `Completed` | El pedido ha cumplido su función |
| `Cancelled` | Usted lo ha cancelado |

Además da mejores respuestas que la columna anterior:

- Un pedido de servicios, sin nada que entregar, mostraba `Delivered` desde el momento en que usted lo creaba. Ahora sigue en `Pending` hasta que usted lo factura.
- Un pedido cancelado dice ahora `Cancelled`.

Vea la diferencia usted mismo:

<div data-widget="order-status"></div>

Un pedido de mercancía pasa a `Completed` en cuanto cada artículo del pedido se factura *o* se entrega, lo que ocurra primero. Puede parecer pronto, pero es intencionado. Un pedido es una promesa. Una vez que usted factura o entrega, la promesa se ha convertido en algo real, y Manager la sigue por usted en el cliente: en `Qty to deliver` si ha facturado primero, en `Qty to invoice` si ha entregado primero. Nada se queda por el camino.

::: action
Si ha guardado una consulta avanzada que busca pedidos con el estado anterior `Delivered`, ábrala y compruebe que sigue mostrando lo que usted espera.
:::

Más información en las guías: [presupuestos y pedidos de venta](https://guides.manager.io/sales/quotes-and-orders/) y [pedidos de compra](https://guides.manager.io/purchases/purchase-orders/).

## Traducciones más limpias en 62 idiomas

Manager lo traducen voluntarios de todo el mundo. Con los años se habían ido acumulando pequeños defectos: una etiqueta entre comillas que sobraban, espacios de más, algunas palabras que habían ido a parar al archivo de otro idioma.

Hemos repasado los 62 idiomas y los hemos limpiado. No se ha cambiado ninguna redacción. Donde una etiqueta había acabado en el idioma equivocado, se muestra en inglés hasta que un traductor la complete. La nueva etiqueta `Qty awaiting invoice` también está en inglés por ahora.

A partir de ahora, una comprobación automática impide que defectos como estos vuelvan a colarse en una versión.
