---
title: "Vnosi s starejšim datumom so zdaj upoštevani na vsak datum"
navTitle: "Vnosi za nazaj na vsak datum"
description: "Če ste vnesli knjižbo z datumom pred vsem, kar je že bilo na kontu, so jo lahko saldi za vmesne datume izpustili. Zdaj so pravilni na vsak datum."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. marec"
  "10 January": "10. januar"
  "15 March": "15. marec"
  "28 February": "28. februar"
  "31 December": "31. december"
  "31 January": "31. januar"
  "31 March": "31. marec"
  "A forgotten payment, entered late": "Pozabljeno plačilo, vneseno naknadno"
  "Amount": "Znesek"
  "Before the fix": "Pred popravkom"
  "Date": "Datum"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Od 1. marca naprej je bila januarska najemnina vedno upoštevana. Težava je zadevala le zgodnejše datume."
  "Money put into the account": "Denar, položen na račun"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Do tega datuma se še ni zgodilo nič, zato je nič pravilno, prej in zdaj."
  "Now": "Zdaj"
  "Rent paid (entered late)": "Plačana najemnina (vnesena naknadno)"
  "Sale received": "Prejeto plačilo za prodajo"
  "Show the balance as at": "Prikaži saldo na dan"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Ta datum je pred 1. marcem, ki je bil prej prvi dan konta. Manager je ravnal, kot da se tako zgodaj ni moglo zgoditi nič, in je januarsko najemnino izpustil."
  "Transaction": "Knjižba"
---
V tej izdaji je en popravek, in sicer za redek primer, ko je Manager prikazal saldo, v katerem je manjkala knjižba, ki ste jo vnesli.

## Kaj ste morda videli

Recimo, da ima prva knjižba na bančnem računu datum 1. marec. Pozneje se spomnite plačila najemnine z dne 10. januarja in ga vnesete.

Če ste zahtevali saldo na konec marca, je bilo januarsko plačilo v njem. Če ste zahtevali saldo na konec januarja, je Manager prikazal nič, kot da plačila ne bi bilo.

| Saldo na dan | Pred popravkom | Zdaj |
|---|---|---|
| 31. marec | Vključuje januarsko plačilo | Vključuje januarsko plačilo |
| 31. januar | Nič | Vključuje januarsko plačilo |

Izberite datum in primerjajte:

<div data-widget="early-balance"></div>

Na enak način je lahko odstopalo tudi poročilo za obdobje, če se je obdobje začelo v tem zgodnjem delu.

## Koga je to lahko doletelo

Samo tiste, ki ste vnesli nekaj z datumom *pred* najzgodnejšo knjižbo, ki je že bila na tem kontu, in nato pogledali datum vmes. To se zgodi predvsem, ko Manager šele začenjate uporabljati in zgodovino vnašate v pomešanem vrstnem redu, ali ko popravljate nekaj iz časa pred začetkom vaših poslovnih knjig.

Težava ni bila omejena na bančne račune. Enako se je lahko zgodilo pri kateremkoli kontu ter pri saldih zaposlenih, opredmetenih sredstev in artiklov na zalogi.

## Vaši podatki so bili ves čas varni

Nič se ni izgubilo in nič ni bilo napačno shranjeno. Knjižba je bila shranjena natanko tako, kot ste jo vnesli. Manager vodi sprotne seštevke, da se saldi prikažejo v trenutku, in eden od teh seštevkov je pri zgodnjih datumih novi vnos spregledal.

## Kaj se je spremenilo

Manager zdaj vnos s starejšim datumom upošteva na vsak datum od dneva, na katerega je datiran, in to takoj. Po posodobitvi vam ni treba storiti ničesar.
