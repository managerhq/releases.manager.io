---
title: "Moet nooit weer tred verloor met goedere wat voor die faktuur beweeg het nie"
navTitle: "Ongefaktureerde goedere en bestellingstatus"
description: "Twee nuwe kolomme wys wat jy afgelewer maar nog nie gefaktureer het nie, en wat jy ontvang het maar waarvoor jy nog nie gefaktureer is nie. Bestellings kry een duidelike Status. En die vertalings in 62 tale is netjies gemaak."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stoele ('n voorraaditem)"
  "10 hours of consulting": "10 uur se konsultasie"
  "A cancelled order now says so. Before, it was shown like any other order.": "'n Gekanselleerde bestelling sê dit nou. Voorheen is dit soos enige ander bestelling gewys."
  "Before": "Voorheen"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Voorheen is die {0} wat sonder 'n faktuur afgelewer is, afgetrek van die {1} wat jy nog skuld, sodat {2} oorgebly het. Nou sien jy albei feite: {1} om af te lewer en {0} om te faktureer."
  "Before: Delivery Status": "Voorheen: Afleweringstatus"
  "Cancelled": "Gekanselleer"
  "Chairs, and two customers": "Stoele, en twee kliënte"
  "Completed": "Voltooide"
  "Customer A": "Kliënt A"
  "Customer B": "Kliënt B"
  "Deliver 2 chairs": "Lewer 2 stoele af"
  "Delivered": "Afgelewer"
  "Delivered, waiting for {0} to be invoiced": "Afgelewer, wag dat {0} gefaktureer word"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Elke kliënt is eerste gefaktureer, dus stem albei weergawes ooreen: {0} stoele om af te lewer."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Alles wat gefaktureer is, is afgelewer, en alles wat afgelewer is, is gefaktureer. Niks om op te volg nie."
  "Invoice 2 chairs": "Faktureer 2 stoele"
  "Invoiced": "Gefaktureerd"
  "Invoiced and delivered. Nothing left to do.": "Gefaktureer en afgelewer. Niks meer om te doen nie."
  "Invoiced in full, so the order is Completed.": "Ten volle gefaktureer, dus is die bestelling Voltooide."
  "Invoiced, waiting for {0} to be delivered": "Gefaktureer, wag dat {0} afgelewer word"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Niks het nog gebeur nie. Die stoele is vir hierdie kliënt gereserveer en die bestelling wag vir jou."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Niks wag om afgelewer te word nie, maar {0} stoele het sonder 'n faktuur vertrek. Voorheen het dit as 'n raaiselagtige {1} om af te lewer gewys. Nou is dit 'n duidelike herinnering om te faktureer."
  "Nothing outstanding": "Niks uitstaande nie"
  "Now": "Nou"
  "Now: Status": "Nou: Status"
  "One sales order": "Een verkope bestelling"
  "Pending": "Hangende"
  "Qty to deliver": "Aantal vir aflewering"
  "Qty to invoice": "Hoev. vir Fakturering"
  "Start again": "Begin weer"
  "The item's columns": "Die item se kolomme"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Die bestelling het sy werk gedoen. Die stoele wat nog gefaktureer moet word, is nou in Hoev. vir Fakturering vir hierdie kliënt."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Die bestelling het sy werk gedoen. Die stoele wat nog oorhandig moet word, is nou in Aantal vir aflewering vir hierdie kliënt. Die ou kolom het Afgelewer gesê, en dit was hulle nie."
  "The order is for": "Die bestelling is vir"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Daar is niks om af te lewer nie, dus het die ou kolom hierdie bestelling Afgelewer genoem die oomblik toe dit geskep is. Nou bly dit Hangende totdat jy dit faktureer."
  "What has happened": "Wat gebeur het"
  "no column": "geen kolom"
labels:
  "Qty to invoice": "Hoev. vir Fakturering"
  "Customers": "Kliënte"
  "Inventory Items": "Voorraaditems"
  "Suppliers": "Verskaffers"
  "Edit columns": "Wysig kolomme"
  "Qty to deliver": "Aantal vir aflewering"
  "Qty to receive": "Aantal vir ontvangs"
  "Sales Orders": "Verkope Bestellings"
  "Purchase Orders": "Aankoopsbestelling"
  "Delivery Status": "Afleweringstatus"
  "Pending": "Hangende"
  "Completed": "Voltooide"
  "Cancelled": "Gekanselleer"
  "Delivered": "Afgelewer"
---
In die regte lewe beweeg goedere dikwels voordat die papierwerk dit doen. Jy gee vandag stoele aan 'n kliënt en faktureer aan die einde van die maand. 'n Verskaffer laai 'n palet af en hul faktuur volg 'n week later.

Manager het dit nog altyd korrek aangeteken. Wat dit nie goed gedoen het nie, was om dit te *wys*. Hierdie vrystelling maak dit reg.

## Twee nuwe kolomme vir goedere sonder 'n faktuur

| Nuwe kolom | Waar om dit te kry | Wat dit vir jou sê |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Jy het dit afgelewer. Jy het dit nog nie gefaktureer nie. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Jy het dit ontvang. Die verskaffer het jou nog nie gefaktureer nie. |

Skakel hulle aan met `Edit columns`. Klik op enige syfer om te sien watter kliënte, verskaffers en items daaragter sit, en klik weer om die dokumente self oop te maak.

**Hoekom dit beter is:** dit is juis die goedere wat vergeet word. Voorraad wat sonder 'n faktuur vertrek het, is geld waarvoor jy nog nie gevra het nie. Voorraad wat sonder 'n faktuur aangekom het, is 'n rekening wat op pad is. Nou het elkeen 'n syfer wat jy met een oogopslag kan sien, en 'n lys wat jy kan deurwerk.

## Wat jy nog skuld, word nie meer weggesteek nie

Tot nou toe het Manager ongefaktureerde aflewerings gewys deur hulle van `Qty to deliver` *af te trek*. Dit kon wegsteek wat jy nog aan iemand anders geskuld het.

::: example
Jy het kliënt A vir 10 stoele gefaktureer en hulle nog nie afgelewer nie. Jy het 4 stoele aan kliënt B afgelewer en hulle nog nie gefaktureer nie.

| Die stoel se kolomme | Voorheen | Nou |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | geen kolom | 4 |

Jy skuld kliënt A 10 stoele. Wat met kliënt B gebeur het, verander dit nie.
:::

Probeer dit self. Faktureer en lewer af in enige volgorde en hou albei weergawes dop:

<div data-widget="uninvoiced-goods"></div>

Dieselfde geld vir verskaffers: `Qty to receive` wys nou alles waarvoor jy nog wag, en goedere wat vroeg aangekom het, word afsonderlik getel in `Qty awaiting invoice`.

::: note
As `Qty to deliver` of `Qty to receive` ná die opdatering gestyg het, is niks fout nie. Die verskil was altyd daar. Dit word nou in die nuwe kolom daarnaas gewys, en nie van die totaal afgetrek nie.
:::

Jou voorraad voorhande, jou voorraadwaarde en jou rekeninge word nie geraak nie. Net die manier waarop hierdie hoeveelhede voorgestel word, het verander. Die gids oor [die hoeveelhede wat Manager byhou](https://guides.manager.io/inventory/quantities/) verduidelik hulle almal.

## Bestellings kry een duidelike Status

Op `Sales Orders` en `Purchase Orders` is die kolom `Delivery Status` nou eenvoudig `Status`. As jy die ou kolom aangeskakel gehad het, het die nuwe een sy plek ingeneem.

| Status | Wat dit beteken |
|---|---|
| `Pending` | Die bestelling het jou nog nodig: iets daarop is nóg gefaktureer nóg afgelewer |
| `Completed` | Die bestelling het sy werk gedoen |
| `Cancelled` | Jy het dit gekanselleer |

Dit gee ook beter antwoorde as wat die ou kolom gegee het:

- 'n Bestelling vir dienste, met niks om af te lewer nie, het voorheen `Delivered` gewys van die oomblik dat jy dit geskep het. Dit bly nou `Pending` totdat jy dit faktureer.
- 'n Gekanselleerde bestelling sê nou `Cancelled`.

Sien self die verskil:

<div data-widget="order-status"></div>

'n Bestelling vir goedere is `Completed` sodra elke item daarop gefaktureer *of* afgelewer is, wat ook al eerste gebeur. Dit klink dalk vroeg, maar dit is doelbewus. 'n Bestelling is 'n belofte. Sodra jy faktureer of aflewer, het die belofte iets werkliks geword, en Manager hou dit vir jou verder dop onder die kliënt: in `Qty to deliver` as jy eerste gefaktureer het, in `Qty to invoice` as jy eerste afgelewer het. Niks glip deur die krake nie.

::: action
As jy 'n gevorderde navraag gestoor het wat bestellings met die ou status `Delivered` soek, maak dit oop en kyk of dit nog wys wat jy verwag.
:::

Meer in die gidse: [verkoopskwotasies en verkope bestellings](https://guides.manager.io/sales/quotes-and-orders/) en [aankoopsbestellings](https://guides.manager.io/purchases/purchase-orders/).

## Netjieser vertalings in 62 tale

Manager word deur vrywilligers regoor die wêreld vertaal. Oor die jare het klein vlekkies opgehoop: 'n etiket met verdwaalde aanhalingstekens om, ekstra spasies, 'n paar woorde wat in die verkeerde taal se lêer beland het.

Ons het deur al 62 tale gegaan en hulle skoongemaak. Geen bewoording is verander nie. Waar 'n etiket in die verkeerde taal beland het, word dit in Engels gewys totdat 'n vertaler dit invul. Die nuwe etiket `Qty awaiting invoice` is vir eers ook in Engels.

Van nou af keer 'n outomatiese kontrole dat sulke vlekkies weer in 'n vrystelling beland.
