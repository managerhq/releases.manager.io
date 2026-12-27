---
title: "No perdeu mai de vista la mercaderia que s'ha mogut abans que la factura"
navTitle: "Mercaderia sense facturar i estat de les ordres"
description: "Dues columnes noves mostren què heu lliurat i encara no heu facturat, i què heu rebut i encara no us han facturat. Les ordres tenen un únic estat, ben clar. I les traduccions a 62 idiomes s'han polit."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 cadires (un article d'inventari)"
  "10 hours of consulting": "10 hores de consultoria"
  "A cancelled order now says so. Before, it was shown like any other order.": "Una ordre cancel·lada ara ho diu. Abans es mostrava com qualsevol altra ordre."
  "Before": "Abans"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Abans, les {0} lliurades sense factura es restaven de les {1} que encara deveu, i en quedaven {2}. Ara veieu totes dues dades: {1} per lliurar i {0} per facturar."
  "Before: Delivery Status": "Abans: Estat de lliurament"
  "Cancelled": "Cancel·lat"
  "Chairs, and two customers": "Cadires i dos clients"
  "Completed": "Completat"
  "Customer A": "Client A"
  "Customer B": "Client B"
  "Deliver 2 chairs": "Lliurar 2 cadires"
  "Delivered": "Lliurat"
  "Delivered, waiting for {0} to be invoiced": "Lliurat, falten {0} per facturar"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "A tots els clients se'ls ha facturat primer, de manera que les dues versions coincideixen: {0} cadires per lliurar."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Tot el que s'ha facturat s'ha lliurat i tot el que s'ha lliurat s'ha facturat. No cal perseguir res."
  "Invoice 2 chairs": "Facturar 2 cadires"
  "Invoiced": "Facturat"
  "Invoiced and delivered. Nothing left to do.": "Facturat i lliurat. No queda res per fer."
  "Invoiced in full, so the order is Completed.": "Facturada del tot, de manera que l'ordre està en «Completat»."
  "Invoiced, waiting for {0} to be delivered": "Facturat, falten {0} per lliurar"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Encara no ha passat res. Les cadires estan reservades per a aquest client i l'ordre us espera."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "No hi ha res pendent de lliurar, però han sortit {0} cadires sense factura. Abans, això es mostrava com un desconcertant {1} per lliurar. Ara és un recordatori clar que cal facturar."
  "Nothing outstanding": "Res pendent"
  "Now": "Ara"
  "Now: Status": "Ara: Estat"
  "One sales order": "Una ordre de venda"
  "Pending": "Pendent"
  "Qty to deliver": "Quantitat a lliurar"
  "Qty to invoice": "Quantitat a facturar"
  "Start again": "Torna a començar"
  "The item's columns": "Les columnes de l'article"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "L'ordre ha fet la seva feina. Les cadires que encara s'han de cobrar ara són a «Quantitat a facturar» d'aquest client."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "L'ordre ha fet la seva feina. Les cadires que encara s'han d'entregar ara són a «Quantitat a lliurar» d'aquest client. La columna antiga deia «Lliurat», i no ho estaven."
  "The order is for": "L'ordre és de"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "No hi ha res per lliurar, de manera que la columna antiga marcava aquesta ordre com a «Lliurat» en el moment de crear-la. Ara es queda en «Pendent» fins que la factureu."
  "What has happened": "Què ha passat"
  "no column": "sense columna"
labels:
  "Qty to invoice": "Quantitat a facturar"
  "Customers": "Clients"
  "Inventory Items": "Articles d'inventaris"
  "Suppliers": "Proveidors"
  "Edit columns": "Edita columnes"
  "Qty to deliver": "Quantitat a lliurar"
  "Qty to receive": "Quantitat a rebre"
  "Sales Orders": "Ordres de vendes"
  "Purchase Orders": "Comandes"
  "Delivery Status": "Estat de lliurament"
  "Status": "Estat"
  "Pending": "Pendent"
  "Completed": "Completat"
  "Cancelled": "Cancel·lat"
  "Delivered": "Lliurat"
---
A la vida real, la mercaderia sovint es mou abans que els papers. Avui lliureu unes cadires a un client i factureu a final de mes. Un proveïdor us deixa un palet i la seva factura arriba una setmana més tard.

Manager sempre ho ha registrat correctament. El que no feia prou bé era *mostrar-ho*. Aquesta versió ho arregla.

## Dues columnes noves per a la mercaderia sense factura

| Columna nova | On la trobareu | Què us diu |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Ho heu lliurat. Encara no ho heu facturat. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Ho heu rebut. El proveïdor encara no us ho ha facturat. |

Activeu-les amb `Edit columns`. Feu clic a qualsevol xifra per veure quins clients, proveïdors i articles hi ha al darrere, i torneu a fer clic per obrir els documents mateixos.

**Per què és millor:** aquesta és justament la mercaderia que s'oblida. L'estoc que ha sortit sense factura són diners que no heu reclamat. L'estoc que ha arribat sense factura és una factura que ve de camí. Ara cadascun té una xifra que podeu veure d'un cop d'ull i una llista que podeu anar resolent.

## El que encara deveu ja no queda amagat

Fins ara, Manager mostrava els lliuraments sense facturar *restant-los* de `Qty to deliver`. Això podia amagar el que encara devíeu a algú altre.

::: example
Heu facturat 10 cadires al client A i encara no les heu lliurat. Heu lliurat 4 cadires al client B i encara no les heu facturat.

| Les columnes de la cadira | Abans | Ara |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | sense columna | 4 |

Deveu 10 cadires al client A. El que hagi passat amb el client B no ho canvia.
:::

Proveu-ho vosaltres mateixos. Factureu i lliureu en l'ordre que vulgueu i observeu les dues versions:

<div data-widget="uninvoiced-goods"></div>

El mateix val per als proveïdors: `Qty to receive` ara mostra tot el que encara espereu, i la mercaderia que ha arribat abans d'hora es compta a part a `Qty awaiting invoice`.

::: note
Si `Qty to deliver` o `Qty to receive` han pujat després d'actualitzar, no hi ha res malament. La diferència sempre hi havia estat. Ara es mostra a la columna nova del costat, en lloc de restar-se del total.
:::

Les vostres existències, el valor del vostre estoc i els vostres comptes no es veuen afectats. Només ha canviat la manera de presentar aquestes quantitats. La guia sobre [les quantitats que Manager controla](https://guides.manager.io/inventory/quantities/) les explica totes.

## Les ordres tenen un únic estat, ben clar

A `Sales Orders` i `Purchase Orders`, la columna `Delivery Status` ara és simplement `Status`. Si teníeu activada la columna antiga, la nova n'ha ocupat el lloc.

| Estat | Què vol dir |
|---|---|
| `Pending` | L'ordre encara us necessita: hi ha alguna cosa que no s'ha facturat ni lliurat |
| `Completed` | L'ordre ha fet la seva feina |
| `Cancelled` | L'heu cancel·lada |

També dona respostes millors que la columna antiga:

- Una ordre de serveis, sense res per lliurar, abans mostrava `Delivered` des del moment que la creàveu. Ara es queda en `Pending` fins que la factureu.
- Una ordre cancel·lada ara diu `Cancelled`.

Comproveu la diferència vosaltres mateixos:

<div data-widget="order-status"></div>

Una ordre de mercaderia passa a `Completed` tan bon punt cada article que conté s'ha facturat *o* lliurat, el que passi primer. Pot semblar aviat, però és intencionat. Una ordre és una promesa. Un cop factureu o lliureu, la promesa s'ha convertit en una cosa real, i Manager la continua seguint per vosaltres a la fitxa del client: a `Qty to deliver` si heu facturat primer, a `Qty to invoice` si heu lliurat primer. No s'escapa res.

::: action
Si vau desar una consulta avançada que busca ordres amb l'estat antic `Delivered`, obriu-la i comproveu que encara mostra el que espereu.
:::

Més informació a les guies: [cotitzacions i ordres de venda](https://guides.manager.io/sales/quotes-and-orders/) i [ordres de compra](https://guides.manager.io/purchases/purchase-orders/).

## Traduccions més polides en 62 idiomes

Manager el tradueixen voluntaris d'arreu del món. Amb els anys s'hi havien anat acumulant petites imperfeccions: una etiqueta envoltada de cometes sobreres, espais de més, unes quantes paraules que havien anat a parar al fitxer d'un altre idioma.

Hem repassat els 62 idiomes i ho hem netejat. No s'ha canviat cap redactat. Allà on una etiqueta havia acabat en un idioma equivocat, es mostra en anglès fins que un traductor l'ompli. L'etiqueta nova `Qty awaiting invoice` també és en anglès de moment.

A partir d'ara, una comprovació automàtica impedeix que imperfeccions com aquestes tornin a entrar en una versió.
