---
title: "Sigurnije prijave i Manager koji ostaje brz pod opterećenjem"
navTitle: "Sigurnije prijave, stabilniji pod opterećenjem"
description: "Odjava i promjena lozinke sada vrijede na svakom uređaju na kojem ste prijavljeni. A kada neki drugi program zatrpa Manager zahtjevima, ljudi koji u njemu rade više ne moraju čekati."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "Kopija prijave s laptopa"
  "Before": "Prije"
  "Change password on the office computer": "Promijeni lozinku na uredskom računaru"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Svaki uređaj se mora ponovo prijaviti novom lozinkom. Prije poništavanje lozinke uopće nije uticalo na uređaj koji je već bio prijavljen."
  "Laptop": "Laptop"
  "Log out on the laptop": "Odjavi se na laptopu"
  "Logged in": "Prijavljen"
  "Logged out": "Odjavljen"
  "Now": "Sada"
  "Office computer": "Uredski računar"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Odaberite jedno od troje da vidite šta se dešava sa svakim uređajem."
  "Refused": "Odbijena"
  "Reset a forgotten password": "Poništi zaboravljenu lozinku"
  "Start again": "Kreni ispočetka"
  "Still works": "I dalje radi"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Laptop je u oba slučaja odjavljen, a vaši ostali uređaji ostaju netaknuti. Razlika je iza kulisa: prije je laptop samo zaboravljao svoju prijavu, a kopija te prijave bila bi i dalje prihvaćena. Sada se poništava sama prijava."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Uredski računar, na kojem ste napravili promjenu, ostaje prijavljen. Laptop i telefon se moraju ponovo prijaviti novom lozinkom. Prije su jednostavno nastavljali raditi."
  "What do you do?": "Šta radite?"
  "You are logged in on three devices": "Prijavljeni ste na tri uređaja"
labels:
  "Logout": "Odjava"
---
Tri poboljšanja za firme koje Manager koriste na internetu: za cloud izdanje i za serversko izdanje. Dva čine vašu prijavu sigurnijom. Jedno se brine da Manager ostane brz za ljude dok su drugi programi zauzeti njime.

## Promjena lozinke štiti svaki uređaj

Lozinku obično mijenjamo zato što se brinemo da je zna još neko. Do sada promjena lozinke nije ništa značila za one koji su već bili prijavljeni. Jednostavno su ostajali prijavljeni.

Od ove verzije:

- **Promijenite lozinku** i bit ćete odjavljeni svugdje drugdje. Uređaj na kojem ste napravili promjenu ostaje prijavljen.
- **Poništite zaboravljenu lozinku** i bit ćete odjavljeni svugdje. Ponovo se prijavljujete novom lozinkom.

Isprobajte:

<div data-widget="sessions"></div>

| Šta uradite | Ostali uređaji prije | Ostali uređaji sada |
|---|---|---|
| Promijenite lozinku | Ostaju prijavljeni | Odjavljeni |
| Poništite zaboravljenu lozinku | Ostaju prijavljeni | Odjavljeni |

::: action
Ništa ne trebate podešavati. Samo računajte na to da ćete se nakon promjene lozinke morati ponovo prijaviti na ostalim uređajima.
:::

## Odjava vas zaista odjavljuje

Opcija `Logout` sada poništava vašu prijavu u samom Manageru, a ne samo u pregledniku koji koristite.

Prije je preglednik zaboravljao da ste prijavljeni, ali bi Manager i dalje prihvatio tu istu prijavu da ju je neko uspio kopirati. Za to su trebali trud i loša namjera, ali na zajedničkom ili posuđenom računaru upravo to želite isključiti. Sada je isključeno: kada se odjavite, ta prijava više ne vrijedi nigdje.

## Manager ostaje brz i kada su drugi programi zauzeti

Mnoge firme povezuju Manager s drugim softverom: internet prodavnica koja izrađuje fakture, skripta koja preko noći uvozi bankovne transakcije. Ti programi mogu slati zahtjeve mnogo brže nego što čovjek klikće.

Dvije stvari su promijenjene kako ljudi koji rade u Manageru to ne bi osjetili:

- **Zahtjevi programa čekaju na red.** Kada program pošalje više nego što server može obraditi odjednom, višak zahtjeva čeka u kratkom redu. Program samo malo kasnije dobije svoje odgovore. Ljudi koji Manager koriste u pregledniku nikada ne čekaju u tom redu.
- **Programi se brže prepoznaju.** Provjera lozinke je namjerno spora, kako bi pogađanje bilo beznadežno. Program je ranije kroz tu provjeru prolazio pri svakom pojedinom zahtjevu. Sada Manager pamti program koji je već pustio, pa se provjera radi jednom. Pogrešne lozinke se i dalje provjeravaju u potpunosti, svaki put.

**Zašto je ovo važno:** noćni uvoz ili zauzeta integracija nikada ne bi smjeli biti razlog što vam ekran djeluje sporo.

::: note Za programere
Šaljite po nekoliko zahtjeva odjednom, a ne stotine. Ako Manager odgovori da je prezauzet (status ``429``), sačekajte sekundu i pošaljite zahtjev ponovo. Pogledajte [vodič za API](https://guides.manager.io/admin/api/).
:::
