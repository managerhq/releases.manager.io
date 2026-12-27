---
title: "Unosi sa starijim datumom sada se vide na svaki datum"
navTitle: "Unosi sa starijim datumom na svaki datum"
description: "Ako ste unijeli transakciju s datumom ranijim od svega što je već bilo na nekom kontu, salda za datume između mogla su je izostaviti. Sada su tačna na svaki datum."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. mart"
  "10 January": "10. januar"
  "15 March": "15. mart"
  "28 February": "28. februar"
  "31 December": "31. decembar"
  "31 January": "31. januar"
  "31 March": "31. mart"
  "A forgotten payment, entered late": "Zaboravljeno plaćanje, uneseno naknadno"
  "Amount": "Iznos"
  "Before the fix": "Prije ispravke"
  "Date": "Datum"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Od 1. marta nadalje januarska kirija se uvijek računala. Problem je postojao samo kod ranijih datuma."
  "Money put into the account": "Novac uplaćen na račun"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Na ovaj datum se još ništa nije desilo, pa je nula tačna, i prije i sada."
  "Now": "Sada"
  "Rent paid (entered late)": "Plaćena kirija (uneseno naknadno)"
  "Sale received": "Naplaćena prodaja"
  "Show the balance as at": "Prikaži saldo na dan"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Ovaj datum je prije 1. marta, koji je ranije bio prvi dan na računu. Manager se ponašao kao da se tako rano ništa nije moglo desiti i izostavljao je januarsku kiriju."
  "Transaction": "Transakcija"
---
Jedna ispravka u ovom izdanju, za rijetku situaciju u kojoj je Manager prikazivao saldo u kojem je nedostajala transakcija koju ste unijeli.

## Šta ste mogli vidjeti

Recimo da prva transakcija na bankovnom računu nosi datum 1. mart. Kasnije se sjetite plaćanja kirije od 10. januara i unesete ga.

Kada biste zatražili saldo na kraju marta, januarsko plaćanje je bilo tu. Kada biste zatražili saldo na kraju januara, Manager je prikazivao nulu, kao da plaćanje ne postoji.

| Saldo na dan | Prije ispravke | Sada |
|---|---|---|
| 31. mart | Uključuje januarsko plaćanje | Uključuje januarsko plaćanje |
| 31. januar | Nula | Uključuje januarsko plaćanje |

Odaberite datum i uporedite:

<div data-widget="early-balance"></div>

Izvještaj za neki period mogao je odstupati na isti način, ako je period počinjao u tom ranom razdoblju.

## Ko je mogao naići na ovo

Samo ako ste unijeli nešto s datumom *prije* najranije transakcije koja je već bila na tom kontu, a zatim pogledali neki datum između. To se uglavnom dešava kada ste novi u Manageru i unosite svoju historiju preko reda, ili kada ispravljate nešto iz vremena prije nego što ste počeli voditi knjige.

Nije bilo ograničeno na bankovne račune. Isto se moglo desiti sa svakim kontom, kao i sa saldima zaposlenika, stalnih sredstava i artikala na zalihi.

## Vaši podaci su cijelo vrijeme bili sigurni

Ništa nije izgubljeno niti pogrešno sačuvano. Transakcija je sačuvana tačno onako kako ste je unijeli. Manager vodi tekuće zbirove kako bi se salda prikazivala trenutno, a jedan od tih zbirova je za rane datume previdio novi unos.

## Šta se promijenilo

Manager sada unos sa starijim datumom računa na svaki datum, počevši od dana na koji glasi, i to odmah. Nakon ažuriranja ne trebate ništa raditi.
