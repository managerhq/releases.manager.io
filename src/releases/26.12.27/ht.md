---
title: "Pa janm pèdi tras machandiz ki deplase anvan fakti a"
navTitle: "Machandiz san fakti ak eta kòmand yo"
description: "De nouvo kolòn montre sa ou livre men ou poko faktire, ak sa ou resevwa men yo poko faktire ou. Kòmand yo jwenn yon sèl Eta ki klè. Epi tradiksyon nan 62 lang yo jwenn yon ti netwayaj."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 chèz (yon itèm envantè)"
  "10 hours of consulting": "10 èdtan konsiltasyon"
  "A cancelled order now says so. Before, it was shown like any other order.": "Yon kòmand ki anile di sa kounye a. Anvan, li te parèt tankou nenpòt lòt kòmand."
  "Before": "Anvan"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Anvan, {0} ki te livre san fakti yo te retire nan {1} ou toujou dwe yo, sa ki te kite {2}. Kounye a ou wè toude reyalite yo: {1} pou livre ak {0} pou faktire."
  "Before: Delivery Status": "Anvan: Estati Livrezon"
  "Cancelled": "Anile"
  "Chairs, and two customers": "Chèz, ak de kliyan"
  "Completed": "Konplè"
  "Customer A": "Kliyan A"
  "Customer B": "Kliyan B"
  "Deliver 2 chairs": "Livre 2 chèz"
  "Delivered": "Livré"
  "Delivered, waiting for {0} to be invoiced": "Livre, ap tann pou {0} faktire"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Chak kliyan te faktire an premye, kidonk toude vèsyon yo dakò: {0} chèz pou livre."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Tout sa ki faktire livre, epi tout sa ki livre faktire. Pa gen anyen pou kouri dèyè."
  "Invoice 2 chairs": "Faktire 2 chèz"
  "Invoiced": "Faktire"
  "Invoiced and delivered. Nothing left to do.": "Faktire epi livre. Pa gen anyen ki rete pou fè."
  "Invoiced in full, so the order is Completed.": "Li faktire nèt, kidonk kòmand lan Konplè."
  "Invoiced, waiting for {0} to be delivered": "Faktire, ap tann pou {0} livre"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Anyen poko pase. Chèz yo rezève pou kliyan sa a epi kòmand lan ap tann ou."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Pa gen anyen k ap tann pou livre, men {0} chèz soti san fakti. Anvan, sa te parèt tankou yon {1} pou livre ki te difisil pou konprann. Kounye a se yon rapèl klè pou ou faktire."
  "Nothing outstanding": "Pa gen anyen an reta"
  "Now": "Kounye a"
  "Now: Status": "Kounye a: Eta"
  "One sales order": "Yon kòman vant"
  "Pending": "An atant"
  "Qty to deliver": "Kte a delivre"
  "Qty to invoice": "Kantite pou Facture"
  "Start again": "Rekòmanse"
  "The item's columns": "Kolòn itèm nan"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Kòmand lan fin fè travay li. Chèz ki rete pou faktire yo kounye a nan Kantite pou Facture pou kliyan sa a."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Kòmand lan fin fè travay li. Chèz ki rete pou remèt yo kounye a nan Kte a delivre pou kliyan sa a. Ansyen kolòn nan te di Livré, alòske yo pa t livre."
  "The order is for": "Kòmand lan se pou"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Pa gen anyen pou livre, kidonk ansyen kolòn nan te rele kòmand sa a Livré depi lè li te kreye. Kounye a li rete An atant jiskaske ou faktire l."
  "What has happened": "Sa ki pase"
  "no column": "pa gen kolòn"
labels:
  "Qty to invoice": "Kantite pou Facture"
  "Customers": "Kliyan"
  "Inventory Items": "Itèm Envantè"
  "Suppliers": "Founisè"
  "Edit columns": "Edite kolòn yo"
  "Qty to deliver": "Kte a delivre"
  "Qty to receive": "Kte a resevwa"
  "Sales Orders": "Kòman Vant"
  "Purchase Orders": "Bon Kòmand"
  "Delivery Status": "Estati Livrezon"
  "Status": "Eta"
  "Pending": "An atant"
  "Completed": "Konplè"
  "Cancelled": "Anile"
  "Delivered": "Livré"
---
Nan lavi reyèl, machandiz souvan deplase anvan papye yo. Ou remèt yon kliyan chèz jodi a epi ou faktire nan fen mwa a. Yon founisè depoze yon palèt epi fakti li a vini yon semèn apre.

Manager te toujou anrejistre sa kòrèkteman. Sa li pa t fè byen, se *montre* l. Vèsyon sa a korije sa.

## De nouvo kolòn pou machandiz san fakti

| Nouvo kolòn | Ki kote pou jwenn li | Sa li di ou |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Ou livre l. Ou poko faktire l. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Ou resevwa l. Founisè a poko faktire ou. |

Aktive yo ak `Edit columns`. Klike sou nenpòt chif pou wè ki kliyan, ki founisè ak ki itèm ki dèyè l, epi klike ankò pou louvri dokiman yo menm.

**Poukisa sa pi bon:** se egzakteman machandiz sa yo moun konn bliye. Estòk ki soti san fakti, se lajan ou poko mande. Estòk ki rive san fakti, se yon bòdwo ki sou wout. Kounye a chak gen yon chif ou ka wè nan yon koudèy, ak yon lis ou ka travay sou li youn apre lòt.

## Sa ou dwe toujou a pa kache ankò

Jiska kounye a, Manager te montre livrezon ki poko faktire yo lè li te *retire* yo nan `Qty to deliver`. Sa te ka kache sa ou te toujou dwe yon lòt moun.

::: example
Ou faktire kliyan A pou 10 chèz epi ou poko livre yo. Ou livre kliyan B 4 chèz epi ou poko faktire yo.

| Kolòn chèz la | Anvan | Kounye a |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | pa gen kolòn | 4 |

Ou dwe kliyan A 10 chèz. Sa ki pase ak kliyan B pa chanje sa.
:::

Eseye l ou menm. Faktire epi livre nan nenpòt lòd epi gade toude vèsyon yo:

<div data-widget="uninvoiced-goods"></div>

Se menm bagay la pou founisè yo: `Qty to receive` montre kounye a tout sa w ap tann toujou, epi machandiz ki rive bonè yo konte apa nan `Qty awaiting invoice`.

::: note
Si `Qty to deliver` oswa `Qty to receive` monte apre mizajou a, pa gen anyen ki mal. Diferans lan te toujou la. Kounye a li parèt nan nouvo kolòn ki bò kote l la, li pa retire nan total la.
:::

Estòk ou gen nan men, valè estòk ou ak kont ou yo pa chanje. Se sèlman fason kantite sa yo prezante ki chanje. Gid sou [kantite Manager swiv yo](https://guides.manager.io/inventory/quantities/) eksplike yo tout.

## Kòmand yo jwenn yon sèl Eta ki klè

Nan `Sales Orders` ak `Purchase Orders`, kolòn `Delivery Status` la rele kounye a tou senpleman `Status`. Si ou te aktive ansyen kolòn nan, nouvo a pran plas li.

| Eta | Sa li vle di |
|---|---|
| `Pending` | Kòmand lan toujou bezwen ou: gen yon bagay sou li ki poko ni faktire ni livre |
| `Completed` | Kòmand lan fin fè travay li |
| `Cancelled` | Ou anile l |

Li bay pi bon repons tou pase ansyen kolòn nan:

- Yon kòmand pou sèvis, ki pa gen anyen pou livre, te konn montre `Delivered` depi lè ou te kreye l. Kounye a li rete `Pending` jiskaske ou faktire l.
- Yon kòmand ki anile di kounye a `Cancelled`.

Gade diferans lan ou menm:

<div data-widget="order-status"></div>

Yon kòmand pou machandiz vin `Completed` depi chak atik sou li faktire *oswa* livre, sa ki rive an premye a. Sa ka sanble bonè, men se fèt espre. Yon kòmand se yon pwomès. Depi ou faktire oswa ou livre, pwomès la tounen yon bagay reyèl, epi Manager kontinye swiv li pou ou anba kliyan an: nan `Qty to deliver` si ou te faktire an premye, nan `Qty to invoice` si ou te livre an premye. Anyen pa pèdi nan wout.

::: action
Si ou te sove yon rechèch avanse ki chèche kòmand ak ansyen eta `Delivered` la, louvri l epi verifye li toujou montre sa ou atann.
:::

Plis enfòmasyon nan gid yo: [pwofòma vant ak kòman vant](https://guides.manager.io/sales/quotes-and-orders/) ak [bon kòmand](https://guides.manager.io/purchases/purchase-orders/).

## Tradiksyon pi pwòp nan 62 lang

Se volontè toupatou nan lemonn ki tradui Manager. Pandan ane yo, ti defo te akimile: yon etikèt ki antoure ak gimè ki pa nan plas yo, espas anplis, kèk mo ki te ateri nan fichye yon lòt lang.

Nou pase nan tout 62 lang yo epi nou netwaye bagay sa yo. Okenn fòmilasyon pa chanje. Kote yon etikèt te tonbe nan move lang, li parèt ann anglè jiskaske yon tradiktè ranpli l. Nouvo etikèt `Qty awaiting invoice` la ann anglè tou pou kounye a.

Apati kounye a, yon verifikasyon otomatik anpeche defo konsa antre nan yon vèsyon ankò.
