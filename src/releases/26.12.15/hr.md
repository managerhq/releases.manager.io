---
title: "Sigurnija prijava i Manager koji ostaje brz i pod opterećenjem"
navTitle: "Sigurnija prijava, stabilniji rad"
description: "Odjava i promjena lozinke sada vrijede na svakom uređaju na kojem ste prijavljeni. A kada neki drugi program zatrpa Manager zahtjevima, ljudi koji u njemu rade više ne moraju čekati."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "Kopija prijave s prijenosnog računala"
  "Before": "Prije"
  "Change password on the office computer": "Promijeni lozinku na uredskom računalu"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Svaki se uređaj mora ponovno prijaviti novom lozinkom. Prije ponovno postavljanje lozinke uopće nije utjecalo na uređaj koji je već bio prijavljen."
  "Laptop": "Prijenosno računalo"
  "Log out on the laptop": "Odjavi se na prijenosnom računalu"
  "Logged in": "Prijavljen"
  "Logged out": "Odjavljen"
  "Now": "Sada"
  "Office computer": "Uredsko računalo"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Odaberite jedno od troga i pogledajte što se događa sa svakim uređajem."
  "Refused": "Odbijeno"
  "Reset a forgotten password": "Ponovno postavi zaboravljenu lozinku"
  "Start again": "Kreni ispočetka"
  "Still works": "I dalje radi"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Prijenosno računalo odjavljeno je u oba slučaja, a vaši ostali uređaji ostaju netaknuti. Razlika je iza kulisa: prije je prijenosno računalo samo zaboravilo svoju prijavu, a kopija te prijave i dalje bi bila prihvaćena. Sada se poništava sama prijava."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Uredsko računalo, na kojem ste napravili promjenu, ostaje prijavljeno. Prijenosno računalo i telefon moraju se ponovno prijaviti novom lozinkom. Prije su jednostavno nastavili raditi."
  "What do you do?": "Što radite?"
  "You are logged in on three devices": "Prijavljeni ste na tri uređaja"
labels:
  "Logout": "Odjava"
---
Tri poboljšanja za tvrtke koje Manager koriste na internetu: za izdanje u oblaku i poslužiteljsko izdanje. Dva čine vašu prijavu sigurnijom. Treće se brine da Manager ljudima ostane brz dok su drugi programi zauzeti njime.

## Promjena lozinke štiti svaki uređaj

Lozinku najčešće mijenjamo zato što se bojimo da je zna još netko. Dosad promjena lozinke nije ništa mijenjala za one koji su već bili prijavljeni. Jednostavno su ostali prijavljeni.

Od ove verzije:

- **Promijenite lozinku** i odjavljeni ste svugdje drugdje. Uređaj na kojem ste napravili promjenu ostaje prijavljen.
- **Ponovno postavite zaboravljenu lozinku** i odjavljeni ste svugdje. Ponovno se prijavljujete novom lozinkom.

Isprobajte:

<div data-widget="sessions"></div>

| Što napravite | Ostali uređaji prije | Ostali uređaji sada |
|---|---|---|
| Promijenite lozinku | Ostaju prijavljeni | Odjavljeni |
| Ponovno postavite zaboravljenu lozinku | Ostaju prijavljeni | Odjavljeni |

::: action
Ne morate ništa podešavati. Samo računajte na to da ćete se nakon promjene lozinke morati ponovno prijaviti na ostalim uređajima.
:::

## Odjava vas sada doista odjavljuje

Naredba `Logout` sada poništava vašu prijavu u samom Manageru, a ne samo u pregledniku koji koristite.

Prije je preglednik zaboravio da ste prijavljeni, ali Manager bi tu istu prijavu i dalje prihvatio da ju je netko uspio kopirati. Za to su trebali trud i loša namjera, no na zajedničkom ili posuđenom računalu upravo to želite isključiti. Sada je isključeno: kada se odjavite, ta prijava više ne vrijedi nigdje.

## Manager ostaje brz i kada su drugi programi zauzeti

Mnoge tvrtke povezuju Manager s drugim softverom: s internetskom trgovinom koja izrađuje račune ili sa skriptom koja preko noći uvozi bankovne transakcije. Takvi programi mogu slati zahtjeve mnogo brže nego što čovjek klika.

Dvije su se stvari promijenile kako ljudi koji rade u Manageru to ne bi osjetili:

- **Zahtjevi programa čekaju svoj red.** Kada program pošalje više nego što poslužitelj može obraditi odjednom, višak zahtjeva čeka u kratkom redu. Program odgovore jednostavno dobije malo kasnije. Ljudi koji Manager koriste u pregledniku nikada ne čekaju u tom redu.
- **Programi se brže prepoznaju.** Provjera lozinke namjerno je spora, kako bi pogađanje bilo beznadno. Program je prije prolazio tu provjeru pri svakom pojedinom zahtjevu. Sada Manager pamti program koji je već pustio unutra, pa se provjera obavlja jednom. Pogrešne lozinke i dalje se provjeravaju u cijelosti, svaki put.

**Zašto je to važno:** noćni uvoz ili zaposlena integracija nikada ne bi smjeli biti razlog zbog kojeg vam se zaslon čini sporim.

::: note Za razvojne programere
Šaljite nekoliko zahtjeva odjednom, a ne stotine. Ako Manager odgovori da je prezauzet (status ``429``), pričekajte sekundu i pošaljite zahtjev ponovno. Pogledajte [vodič za API](https://guides.manager.io/admin/api/).
:::
