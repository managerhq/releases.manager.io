---
title: "Înregistrările antedatate apar acum la orice dată"
navTitle: "Înregistrări antedatate la orice dată"
description: "Dacă introduceați o tranzacție cu o dată mai veche decât tot ce exista deja într-un cont, soldurile pentru datele dintre ele puteau să nu o cuprindă. Acum sunt corecte la orice dată."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 martie"
  "10 January": "10 ianuarie"
  "15 March": "15 martie"
  "28 February": "28 februarie"
  "31 December": "31 decembrie"
  "31 January": "31 ianuarie"
  "31 March": "31 martie"
  "A forgotten payment, entered late": "O plată uitată, introdusă târziu"
  "Amount": "Suma"
  "Before the fix": "Înainte de corecție"
  "Date": "Data"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "De la 1 martie încolo, chiria din ianuarie a fost luată în calcul întotdeauna. Erau afectate doar datele mai vechi."
  "Money put into the account": "Bani depuși în cont"
  "Nothing had happened yet on this date, so zero is right, before and now.": "La această dată nu se întâmplase încă nimic, așa că zero este corect, și înainte, și acum."
  "Now": "Acum"
  "Rent paid (entered late)": "Chirie plătită (introdusă târziu)"
  "Sale received": "Încasare din vânzare"
  "Show the balance as at": "Arată soldul la data de"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Această dată este înainte de 1 martie, care era prima zi a contului. Manager se purta ca și cum nimic nu s-ar fi putut întâmpla atât de devreme și lăsa pe dinafară chiria din ianuarie."
  "Transaction": "Tranzacție"
---
O singură corecție în această versiune, pentru o situație rară în care Manager afișa un sold din care lipsea o tranzacție introdusă de dumneavoastră.

## Ce ați fi putut vedea

Să zicem că prima tranzacție a unui cont bancar are data de 1 martie. Mai târziu vă amintiți de o plată a chiriei din 10 ianuarie și o introduceți.

Cereați soldul de la sfârșitul lunii martie, iar plata din ianuarie era acolo. Cereați soldul de la sfârșitul lunii ianuarie, iar Manager afișa zero, ca și cum plata nu ar fi existat.

| Soldul la data de | Înainte de corecție | Acum |
|---|---|---|
| 31 martie | Cuprinde plata din ianuarie | Cuprinde plata din ianuarie |
| 31 ianuarie | Zero | Cuprinde plata din ianuarie |

Alegeți o dată și comparați:

<div data-widget="early-balance"></div>

Un raport pentru o perioadă putea fi greșit în același fel, atunci când perioada începea în acel interval de la început.

## Cine s-ar fi putut lovi de asta

Doar dacă ați introdus ceva cu o dată *anterioară* celei mai vechi tranzacții existente deja în acel cont și apoi v-ați uitat la o dată dintre cele două. Asta se întâmplă mai ales când abia ați început să folosiți Manager și vă introduceți istoricul pe sărite sau când corectați ceva dinainte de începutul evidenței dumneavoastră.

Nu era ceva limitat la conturile bancare. Același lucru se putea întâmpla cu orice cont, precum și cu soldurile angajaților, ale mijloacelor fixe și ale articolelor de stoc.

## Datele dumneavoastră au fost mereu în siguranță

Nimic nu s-a pierdut și nimic nu a fost stocat greșit. Tranzacția a fost salvată exact așa cum ați introdus-o. Manager ține totaluri curente, pentru ca soldurile să apară instantaneu, iar unul dintre aceste totaluri trecea cu vederea noua înregistrare pentru datele de la început.

## Ce s-a schimbat

Manager ia acum în calcul o înregistrare antedatată la orice dată începând cu ziua pe care o poartă, imediat. Nu trebuie să faceți nimic după actualizare.
