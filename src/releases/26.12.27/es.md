---
title: "No pierda de vista la mercancía que se movió antes de la factura"
navTitle: "Mercancía sin facturar y estado de las órdenes"
description: "Dos columnas nuevas muestran lo que usted entregó pero aún no facturó, y lo que recibió pero aún no le facturaron. Las órdenes tienen ahora un solo Estado, claro. Y las traducciones a 62 idiomas quedaron más ordenadas."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 sillas (un artículo de inventario)"
  "10 hours of consulting": "10 horas de consultoría"
  "A cancelled order now says so. Before, it was shown like any other order.": "Una orden cancelada ahora lo dice. Antes se mostraba como cualquier otra orden."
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
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "A todos los clientes se les facturó primero, así que las dos versiones coinciden: {0} sillas por entregar."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Todo lo facturado se entregó y todo lo entregado se facturó. No hay nada pendiente que perseguir."
  "Invoice 2 chairs": "Facturar 2 sillas"
  "Invoiced": "Facturado"
  "Invoiced and delivered. Nothing left to do.": "Facturado y entregado. No queda nada por hacer."
  "Invoiced in full, so the order is Completed.": "Facturada por completo, así que la orden está en Terminado."
  "Invoiced, waiting for {0} to be delivered": "Facturado, faltan {0} por entregar"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Todavía no ha pasado nada. Las sillas están reservadas para este cliente y la orden lo está esperando a usted."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "No hay nada pendiente de entrega, pero {0} sillas salieron sin factura. Antes, eso aparecía como un desconcertante {1} por entregar. Ahora es un recordatorio claro de que hay que facturar."
  "Nothing outstanding": "Nada pendiente"
  "Now": "Ahora"
  "Now: Status": "Ahora: Estado"
  "One sales order": "Una orden de venta"
  "Pending": "Pendiente"
  "Qty to deliver": "Cantidad a entregar"
  "Qty to invoice": "Cantidad a facturar"
  "Start again": "Empezar de nuevo"
  "The item's columns": "Las columnas del artículo"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "La orden cumplió su función. Las sillas que faltan por facturar ahora están en Cantidad a facturar de este cliente."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "La orden cumplió su función. Las sillas que faltan por entregar ahora están en Cantidad a entregar de este cliente. La columna anterior decía Entregado, y no lo estaban."
  "The order is for": "La orden es por"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "No hay nada que entregar, así que la columna anterior marcaba esta orden como Entregado desde el momento en que se creaba. Ahora sigue en Pendiente hasta que usted la factura."
  "What has happened": "Qué ha pasado"
  "no column": "sin columna"
labels:
  "Qty to invoice": "Cantidad a facturar"
  "Customers": "Clientes"
  "Inventory Items": "Artículos de inventario"
  "Suppliers": "Proveedores"
  "Edit columns": "Editar columnas"
  "Qty to deliver": "Cantidad a entregar"
  "Qty to receive": "Cantidad a recibir"
  "Sales Orders": "Órdenes de Ventas"
  "Purchase Orders": "Órdenes de compra"
  "Delivery Status": "Estado de entrega"
  "Status": "Estado"
  "Pending": "Pendiente"
  "Completed": "Terminado"
  "Cancelled": "Cancelado"
  "Delivered": "Entregado"
---
En la vida real, la mercancía suele moverse antes que el papeleo. Usted le entrega unas sillas a un cliente hoy y factura a fin de mes. Un proveedor deja una tarima y su factura llega una semana después.

Manager siempre registró esto correctamente. Lo que no hacía bien era *mostrarlo*. Esta versión lo corrige.

## Dos columnas nuevas para la mercancía sin factura

| Columna nueva | Dónde encontrarla | Qué le dice |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Usted lo entregó. Todavía no lo facturó. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Usted lo recibió. El proveedor todavía no le facturó. |

Actívelas con `Edit columns`. Haga clic en cualquier cifra para ver qué clientes, proveedores y artículos hay detrás, y haga clic otra vez para abrir los documentos mismos.

**Por qué es mejor:** esta es justamente la mercancía que se olvida. Las existencias que salieron sin factura son dinero que usted aún no ha pedido. Las existencias que llegaron sin factura son una cuenta por pagar que viene en camino. Ahora cada una tiene un número que puede ver de un vistazo y una lista que puede ir resolviendo.

## Lo que usted todavía debe ya no queda oculto

Hasta ahora, Manager mostraba las entregas sin facturar *restándolas* de `Qty to deliver`. Eso podía ocultar lo que usted todavía le debía a otra persona.

::: example
Usted le facturó 10 sillas al cliente A y todavía no se las entregó. Le entregó 4 sillas al cliente B y todavía no se las facturó.

| Las columnas de la silla | Antes | Ahora |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | sin columna | 4 |

Usted le debe 10 sillas al cliente A. Lo que pasó con el cliente B no cambia eso.
:::

Pruébelo usted mismo. Facture y entregue en cualquier orden y observe las dos versiones:

<div data-widget="uninvoiced-goods"></div>

Lo mismo vale para los proveedores: `Qty to receive` ahora muestra todo lo que usted sigue esperando, y la mercancía que llegó antes se cuenta por separado en `Qty awaiting invoice`.

::: note
Si `Qty to deliver` o `Qty to receive` aumentó después de actualizar, no hay ningún problema. La diferencia siempre estuvo ahí. Ahora se muestra en la columna nueva de al lado, en lugar de descontarse del total.
:::

Sus existencias disponibles, el valor de sus existencias y sus cuentas no se ven afectados. Solo cambió la forma de presentar estas cantidades. La guía sobre [las cantidades que Manager controla](https://guides.manager.io/inventory/quantities/) las explica todas.

## Las órdenes tienen un solo Estado, claro

En `Sales Orders` y `Purchase Orders`, la columna `Delivery Status` ahora es simplemente `Status`. Si usted tenía activada la columna anterior, la nueva ocupó su lugar.

| Estado | Qué significa |
|---|---|
| `Pending` | La orden todavía lo necesita: algo en ella no se ha facturado ni entregado |
| `Completed` | La orden cumplió su función |
| `Cancelled` | Usted la canceló |

Además da mejores respuestas que la columna anterior:

- Una orden de servicios, sin nada que entregar, mostraba `Delivered` desde el momento en que usted la creaba. Ahora sigue en `Pending` hasta que usted la factura.
- Una orden cancelada ahora dice `Cancelled`.

Vea la diferencia usted mismo:

<div data-widget="order-status"></div>

Una orden de mercancía pasa a `Completed` en cuanto cada artículo de la orden se factura *o* se entrega, lo que ocurra primero. Puede parecer pronto, pero es intencional. Una orden es una promesa. Una vez que usted factura o entrega, la promesa se convirtió en algo real, y Manager la sigue por usted en el cliente: en `Qty to deliver` si facturó primero, en `Qty to invoice` si entregó primero. Nada se queda en el camino.

::: action
Si guardó una consulta avanzada que busca órdenes con el estado anterior `Delivered`, ábrala y compruebe que siga mostrando lo que usted espera.
:::

Más información en las guías: [cotizaciones y órdenes de venta](https://guides.manager.io/sales/quotes-and-orders/) y [órdenes de compra](https://guides.manager.io/purchases/purchase-orders/).

## Traducciones más ordenadas en 62 idiomas

Manager es traducido por voluntarios de todo el mundo. Con los años se habían acumulado pequeños defectos: una etiqueta encerrada entre comillas sobrantes, espacios de más, algunas palabras que habían ido a parar al archivo de otro idioma.

Revisamos los 62 idiomas y los limpiamos. No se cambió ninguna redacción. Donde una etiqueta había quedado en el idioma equivocado, se muestra en inglés hasta que un traductor la complete. La nueva etiqueta `Qty awaiting invoice` también está en inglés por ahora.

De ahora en adelante, una verificación automática impide que defectos como estos vuelvan a colarse en una versión.
