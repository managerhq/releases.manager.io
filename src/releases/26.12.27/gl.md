---
title: "Non volva perder de vista a mercadoría que se moveu antes da factura"
navTitle: "Mercadoría sen facturar e estado dos pedidos"
description: "Dúas columnas novas mostran o que entregou pero aínda non facturou, e o que recibiu pero aínda non lle facturaron. Os pedidos pasan a ter un único Estado, ben claro. E as traducións a 62 idiomas recibiron un bo repaso."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 cadeiras (un artigo de inventario)"
  "10 hours of consulting": "10 horas de consultoría"
  "A cancelled order now says so. Before, it was shown like any other order.": "Un pedido cancelado agora dío. Antes mostrábase coma calquera outro pedido."
  "Before": "Antes"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Antes, as {0} entregadas sen factura descontábanse das {1} que aínda debe, e quedaban {2}. Agora ve os dous datos: {1} a entregar e {0} a facturar."
  "Before: Delivery Status": "Antes: Estado de entrega"
  "Cancelled": "Cancelado"
  "Chairs, and two customers": "Cadeiras, e dous clientes"
  "Completed": "Completado"
  "Customer A": "Cliente A"
  "Customer B": "Cliente B"
  "Deliver 2 chairs": "Entregar 2 cadeiras"
  "Delivered": "Entregado"
  "Delivered, waiting for {0} to be invoiced": "Entregado, {0} á espera de facturar"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "A todos os clientes se lles facturou primeiro, así que as dúas versións coinciden: {0} cadeiras a entregar."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Todo o facturado está entregado e todo o entregado está facturado. Non hai nada que reclamar."
  "Invoice 2 chairs": "Facturar 2 cadeiras"
  "Invoiced": "Facturado"
  "Invoiced and delivered. Nothing left to do.": "Facturado e entregado. Non queda nada por facer."
  "Invoiced in full, so the order is Completed.": "Facturado por completo, así que o pedido está «Completado»."
  "Invoiced, waiting for {0} to be delivered": "Facturado, {0} á espera de entregar"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Aínda non pasou nada. As cadeiras están reservadas para este cliente e o pedido está á espera de vostede."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Non hai nada á espera de entrega, pero {0} cadeiras saíron sen factura. Antes, iso aparecía como un desconcertante {1} a entregar. Agora é un aviso claro de que hai que facturar."
  "Nothing outstanding": "Nada pendente"
  "Now": "Agora"
  "Now: Status": "Agora: Estado"
  "One sales order": "Un pedido de venda"
  "Pending": "Pendente"
  "Qty to deliver": "Cantidade a entregar"
  "Qty to invoice": "Cantidade a facturar"
  "Start again": "Comezar de novo"
  "The item's columns": "As columnas do artigo"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "O pedido cumpriu a súa función. As cadeiras que quedan por facturar están agora en «Cantidade a facturar» para este cliente."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "O pedido cumpriu a súa función. As cadeiras que quedan por entregar están agora en «Cantidade a entregar» para este cliente. A columna antiga dicía «Entregado», e non o estaban."
  "The order is for": "O pedido é de"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Non hai nada que entregar, así que a columna antiga daba este pedido por «Entregado» no momento en que se creaba. Agora segue en «Pendente» ata que o factura."
  "What has happened": "O que pasou"
  "no column": "sen columna"
labels:
  "Qty to invoice": "Cantidade a facturar"
  "Customers": "Clientes"
  "Inventory Items": "Artigos de inventario"
  "Suppliers": "Proveedores"
  "Edit columns": "Editar columnas"
  "Qty to deliver": "Cantidade a entregar"
  "Qty to receive": "Cantidade a recibir"
  "Sales Orders": "Pedidos de Vendas"
  "Purchase Orders": "Ordes de compra"
  "Delivery Status": "Estado de entrega"
  "Status": "Estado"
  "Pending": "Pendente"
  "Completed": "Completado"
  "Cancelled": "Cancelado"
  "Delivered": "Entregado"
---
Na vida real, a mercadoría móvese moitas veces antes ca os papeis. Hoxe entrégalle unhas cadeiras a un cliente e factura a fin de mes. Un proveedor déixalle un palé e a súa factura chega unha semana despois.

Manager sempre rexistrou isto correctamente. O que non facía ben era *mostralo*. Esta versión arránxao.

## Dúas columnas novas para a mercadoría sen factura

| Columna nova | Onde atopala | O que lle di |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Entregouno. Aínda non o facturou. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Recibiuno. O proveedor aínda non llo facturou. |

Actíveas con `Edit columns`. Faga clic en calquera cifra para ver que clientes, proveedores e artigos hai detrás, e faga clic outra vez para abrir os propios documentos.

**Por que é mellor:** esta é xusto a mercadoría que se esquece. As existencias que saíron sen factura son cartos que aínda non pediu. As existencias que chegaron sen factura son unha factura que vén de camiño. Agora cada unha ten un número que pode ver dunha ollada, e unha lista que pode ir despachando.

## O que aínda debe xa non queda oculto

Ata agora, Manager mostraba as entregas sen facturar *restándoas* de `Qty to deliver`. Iso podía ocultar o que aínda lle debía a outra persoa.

::: example
Facturoulle 10 cadeiras ao cliente A e aínda non llas entregou. Entregoulle 4 cadeiras ao cliente B e aínda non llas facturou.

| As columnas da cadeira | Antes | Agora |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | sen columna | 4 |

Débelle 10 cadeiras ao cliente A. O que pasou co cliente B non cambia iso.
:::

Próbeo vostede mesmo. Facture e entregue na orde que queira e observe as dúas versións:

<div data-widget="uninvoiced-goods"></div>

O mesmo vale para os proveedores: `Qty to receive` mostra agora todo o que aínda está a agardar, e a mercadoría que chegou antes de tempo cóntase á parte en `Qty awaiting invoice`.

::: note
Se `Qty to deliver` ou `Qty to receive` subiu despois de actualizar, non pasa nada malo. A diferenza sempre estivo aí. Agora móstrase na columna nova que ten ao lado, en vez de descontarse do total.
:::

As súas existencias dispoñibles, o valor das existencias e as súas contas non se ven afectados. Só cambiou a maneira de presentar estas cantidades. A guía sobre [as cantidades que Manager controla](https://guides.manager.io/inventory/quantities/) explícaas todas.

## Os pedidos pasan a ter un único Estado, ben claro

En `Sales Orders` e `Purchase Orders`, a columna `Delivery Status` é agora simplemente `Status`. Se tiña activada a columna antiga, a nova ocupou o seu lugar.

| Estado | O que significa |
|---|---|
| `Pending` | O pedido aínda precisa de vostede: algo del non está nin facturado nin entregado |
| `Completed` | O pedido cumpriu a súa función |
| `Cancelled` | Vostede cancelouno |

Ademais, dá mellores respostas ca a columna antiga:

- Un pedido de servizos, sen nada que entregar, mostraba `Delivered` desde o momento en que se creaba. Agora segue en `Pending` ata que o factura.
- Un pedido cancelado di agora `Cancelled`.

Vexa a diferenza vostede mesmo:

<div data-widget="order-status"></div>

Un pedido de mercadoría queda en `Completed` en canto cada artigo del está facturado *ou* entregado, o que ocorra primeiro. Pode parecer cedo, pero é á mantenta. Un pedido é unha promesa. En canto factura ou entrega, a promesa converteuse en algo real, e Manager segue a levarlle a conta dentro do cliente: en `Qty to deliver` se facturou primeiro, en `Qty to invoice` se entregou primeiro. Non queda nada sen atar.

::: action
Se gardou unha consulta avanzada que busca pedidos co estado antigo `Delivered`, ábraa e comprobe que segue mostrando o que espera.
:::

Máis información nas guías: [notas de venta e pedidos](https://guides.manager.io/sales/quotes-and-orders/) e [ordes de compra](https://guides.manager.io/purchases/purchase-orders/).

## Traducións máis coidadas en 62 idiomas

Manager tradúceno persoas voluntarias de todo o mundo. Co paso dos anos fóranse acumulando pequenas imperfeccións: unha etiqueta envolta en comiñas que sobraban, espazos de máis, algunhas palabras que foran parar ao ficheiro doutro idioma.

Repasamos os 62 idiomas e limpamos todo isto. Non se cambiou ningunha redacción. Onde unha etiqueta acabara no idioma equivocado, móstrase en inglés ata que un tradutor a complete. A nova etiqueta `Qty awaiting invoice` tamén está en inglés polo de agora.

De agora en diante, unha comprobación automática impide que imperfeccións coma estas volvan entrar nunha versión.
