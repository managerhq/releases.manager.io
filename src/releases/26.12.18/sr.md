---
title: "Unosi sa ranijim datumom sada se vide na svaki datum"
navTitle: "Unosi sa ranijim datumom na svaki datum"
description: "Ako ste uneli transakciju sa datumom ranijim od svega što je već bilo na nekom računu, salda za datume između mogla su da je izostave. Sada su tačna na svaki datum."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. mart"
  "10 January": "10. januar"
  "15 March": "15. mart"
  "28 February": "28. februar"
  "31 December": "31. decembar"
  "31 January": "31. januar"
  "31 March": "31. mart"
  "A forgotten payment, entered late": "Zaboravljeno plaćanje, uneto naknadno"
  "Amount": "Iznos"
  "Before the fix": "Pre ispravke"
  "Date": "Datum"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Od 1. marta nadalje januarska kirija se uvek računala. Pogođeni su bili samo raniji datumi."
  "Money put into the account": "Novac uplaćen na račun"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Na ovaj datum se još ništa nije desilo, pa je nula tačna, i ranije i sada."
  "Now": "Sada"
  "Rent paid (entered late)": "Plaćena kirija (uneto naknadno)"
  "Sale received": "Naplaćena prodaja"
  "Show the balance as at": "Prikaži saldo na dan"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Ovaj datum je pre 1. marta, koji je ranije bio prvi dan računa. Manager se ponašao kao da se tako rano ništa nije moglo desiti i izostavljao je januarsku kiriju."
  "Transaction": "Transakcija"
---
Jedna ispravka u ovoj verziji, za retku situaciju u kojoj je Manager prikazivao saldo bez transakcije koju ste uneli.

## Šta ste mogli da vidite

Recimo da prva transakcija na računu u banci nosi datum 1. mart. Kasnije se setite plaćanja kirije od 10. januara i unesete ga.

Ako biste zatražili saldo na kraju marta, januarsko plaćanje je bilo tu. Ako biste zatražili saldo na kraju januara, Manager je prikazivao nulu, kao da plaćanje ne postoji.

| Saldo na dan | Pre ispravke | Sada |
|---|---|---|
| 31. mart | Sadrži januarsko plaćanje | Sadrži januarsko plaćanje |
| 31. januar | Nula | Sadrži januarsko plaćanje |

Izaberite datum i uporedite:

<div data-widget="early-balance"></div>

Izveštaj za neki period mogao je da odstupa na isti način, kada je period počinjao u tom ranom razdoblju.

## Ko je mogao da naiđe na ovo

Samo ako ste uneli nešto sa datumom *pre* najranije transakcije koja je već bila na tom računu, a zatim pogledali neki datum između. To se uglavnom dešava kada ste novi u Manageru i unosite istoriju preko reda, ili kada ispravljate nešto iz vremena pre nego što su vaše knjige počele.

Nije bilo ograničeno na račune u banci. Isto je moglo da se desi sa bilo kojim računom, kao i sa saldima zaposlenih, stalne imovine i stavki zaliha.

## Vaši podaci su sve vreme bili bezbedni

Ništa nije izgubljeno niti pogrešno sačuvano. Transakcija je sačuvana tačno onako kako ste je uneli. Manager vodi tekuće zbirove da bi se salda prikazivala trenutno, a jedan od tih zbirova je za rane datume prevideo novi unos.

## Šta je promenjeno

Manager sada računa unos sa ranijim datumom na svaki datum počev od dana na koji glasi, i to odmah. Posle ažuriranja ne treba ništa da radite.
