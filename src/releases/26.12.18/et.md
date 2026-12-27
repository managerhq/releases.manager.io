---
title: "Tagantjärele sisestatud kanded on nüüd näha igal kuupäeval"
navTitle: "Tagantjärele kanded igal kuupäeval"
description: "Kui sisestasite tehingu, mille kuupäev oli varasem kui miski muu sellel kontol, võis see vahepealsete kuupäevade saldodest puududa. Nüüd on saldod õiged igal kuupäeval."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. märts"
  "10 January": "10. jaanuar"
  "15 March": "15. märts"
  "28 February": "28. veebruar"
  "31 December": "31. detsember"
  "31 January": "31. jaanuar"
  "31 March": "31. märts"
  "A forgotten payment, entered late": "Unustatud makse, mis sisestati hiljem"
  "Amount": "Summa"
  "Before the fix": "Enne parandust"
  "Date": "Kuupäev"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Alates 1. märtsist võeti jaanuari üür alati arvesse. Viga puudutas ainult varasemaid kuupäevi."
  "Money put into the account": "Kontole pandud raha"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Sel kuupäeval polnud veel midagi juhtunud, seega on null õige nii enne kui ka nüüd."
  "Now": "Nüüd"
  "Rent paid (entered late)": "Tasutud üür (sisestatud hiljem)"
  "Sale received": "Laekunud müük"
  "Show the balance as at": "Näita saldot seisuga"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "See kuupäev on varasem kui 1. märts, mis oli varem konto esimene päev. Manager käitus nii, nagu poleks nii vara saanud midagi juhtuda, ja jättis jaanuari üüri välja."
  "Transaction": "Tehing"
---
Selles väljalaskes on üks parandus. See puudutab harva esinevat olukorda, kus Manager näitas saldot, millest puudus teie sisestatud tehing.

## Mida te võisite näha

Oletame, et pangakonto esimese tehingu kuupäev on 1. märts. Hiljem meenub teile 10. jaanuaril tasutud üür ja te sisestate selle.

Kui küsisite saldot märtsi lõpu seisuga, oli jaanuari makse seal sees. Kui küsisite saldot jaanuari lõpu seisuga, näitas Manager nulli, justkui poleks seda makset olemaski.

| Saldo seisuga | Enne parandust | Nüüd |
|---|---|---|
| 31. märts | Sisaldab jaanuari makset | Sisaldab jaanuari makset |
| 31. jaanuar | Null | Sisaldab jaanuari makset |

Valige kuupäev ja võrrelge:

<div data-widget="early-balance"></div>

Samamoodi võis paigast ära olla perioodi aruanne, kui periood algas selles varases ajavahemikus.

## Keda see võis puudutada

Ainult siis, kui sisestasite midagi kuupäevaga, mis oli *varasem* kui selle konto seni kõige varasem tehing, ja vaatasite seejärel mõnda vahepealset kuupäeva. Enamasti juhtub nii siis, kui olete Manageris uus ja sisestate oma ajalugu läbisegi, või kui parandate midagi ajast enne oma raamatupidamise algust.

See ei piirdunud pangakontodega. Sama võis juhtuda iga kontoga ning töötajate, põhivarade ja laoartiklite saldodega.

## Teie andmed olid kogu aeg kaitstud

Midagi ei läinud kaduma ega salvestatud valesti. Tehing salvestati täpselt nii, nagu te selle sisestasite. Manager peab jooksvaid kogusummasid, et saldod ilmuksid silmapilkselt, ja üks neist summadest jättis uue kande varaste kuupäevade puhul kahe silma vahele.

## Mis muutus

Manager arvestab nüüd tagantjärele sisestatud kannet kohe igal kuupäeval alates kande enda kuupäevast. Pärast uuendamist ei pea te midagi tegema.
