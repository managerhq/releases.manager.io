---
title: "Ar atpakaļejošu datumu ievadīti ieraksti tagad redzami katrā datumā"
navTitle: "Atpakaļejoši ieraksti katrā datumā"
description: "Ja ievadījāt transakciju ar datumu, kas ir agrāks par visu, kas kontā jau bija, atlikumos starpposma datumos tā varēja nebūt iekļauta. Tagad atlikumi ir pareizi katrā datumā."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. marts"
  "10 January": "10. janvāris"
  "15 March": "15. marts"
  "28 February": "28. februāris"
  "31 December": "31. decembris"
  "31 January": "31. janvāris"
  "31 March": "31. marts"
  "A forgotten payment, entered late": "Aizmirsts maksājums, ievadīts ar nokavēšanos"
  "Amount": "Summa"
  "Before the fix": "Pirms labojuma"
  "Date": "Datums"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Sākot no 1. marta, janvāra īre vienmēr tika ieskaitīta. Skarti bija tikai agrāki datumi."
  "Money put into the account": "Kontā ieskaitīta nauda"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Šajā datumā vēl nekas nebija noticis, tāpēc nulle ir pareizi gan iepriekš, gan tagad."
  "Now": "Tagad"
  "Rent paid (entered late)": "Samaksāta īre (ievadīta ar nokavēšanos)"
  "Sale received": "Saņemta samaksa par pārdošanu"
  "Show the balance as at": "Rādīt atlikumu uz datumu"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Šis datums ir pirms 1. marta, kas agrāk bija konta pirmā diena. Manager rīkojās tā, it kā tik agri nekas nevarētu būt noticis, un janvāra īri neieskaitīja."
  "Transaction": "Transakcija"
---
Šajā laidienā ir viens labojums retai situācijai, kurā Manager rādīja atlikumu, kam trūka jūsu ievadītas transakcijas.

## Ko jūs varējāt pamanīt

Pieņemsim, ka bankas konta pirmā transakcija ir datēta ar 1. martu. Vēlāk jūs atceraties īres maksājumu no 10. janvāra un ievadāt to.

Ja prasījāt atlikumu marta beigās, janvāra maksājums tajā bija. Ja prasījāt atlikumu janvāra beigās, Manager rādīja nulli, it kā maksājuma nebūtu.

| Atlikums uz datumu | Pirms labojuma | Tagad |
|---|---|---|
| 31. marts | Ietver janvāra maksājumu | Ietver janvāra maksājumu |
| 31. janvāris | Nulle | Ietver janvāra maksājumu |

Izvēlieties datumu un salīdziniet:

<div data-widget="early-balance"></div>

Tāpat kļūdains varēja būt pārskats par periodu, ja periods sākās šajā agrīnajā posmā.

## Kuru tas varēja skart

Tikai tad, ja ievadījāt kaut ko ar datumu *pirms* agrākās transakcijas, kas šajā kontā jau bija, un pēc tam skatījāties kādu starpposma datumu. Tā pārsvarā notiek, kad tikko esat sācis lietot Manager un ievadāt savu vēsturi jauktā secībā, vai kad labojat kaut ko no laika, pirms sākāt vest grāmatvedību.

Tas neattiecās tikai uz bankas kontiem. Tas pats varēja notikt ar jebkuru kontu, kā arī ar darbinieku, ilgtermiņa aktīvu un inventāra vienību atlikumiem.

## Jūsu dati vienmēr bija drošībā

Nekas netika pazaudēts vai saglabāts nepareizi. Transakcija tika saglabāta tieši tā, kā to ievadījāt. Manager uztur tekošās kopsummas, lai atlikumi parādītos acumirklī, un viena no šīm kopsummām agrīnajos datumos nepamanīja jauno ierakstu.

## Kas mainījās

Tagad Manager uzreiz ieskaita ar atpakaļejošu datumu ievadītu ierakstu katrā datumā, sākot no dienas, ar kuru tas datēts. Pēc atjaunināšanas jums nekas nav jādara.
