---
title: "Bezbednije prijavljivanje, a zauzeti programi manje usporavaju Manager"
description: "Odjavljivanje i promena lozinke sada važe na svakom uređaju na kojem ste prijavljeni. A kada neki drugi program zatrpa Manager zahtevima, ti zahtevi sada čekaju svoj red, pa su ljudi koji u Manageru rade manje zadržani."
strings:
  "A copy of the laptop's login": "Kopija prijave sa laptopa"
  "Before": "Ranije"
  "Change password on the office computer": "Promenite lozinku na računaru u kancelariji"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Svaki uređaj mora ponovo da se prijavi novom lozinkom. Ranije resetovanje uopšte nije uticalo na uređaj koji je već bio prijavljen."
  "Laptop": "Laptop"
  "Log out on the laptop": "Odjavite se na laptopu"
  "Logged in": "Prijavljen"
  "Logged out": "Odjavljen"
  "Now": "Sada"
  "Office computer": "Računar u kancelariji"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Izaberite jedno od tri da vidite šta se dešava sa svakim uređajem."
  "Refused": "Odbijeno"
  "Reset a forgotten password": "Resetujte zaboravljenu lozinku"
  "Start again": "Kreni ispočetka"
  "Still works": "I dalje radi"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Laptop je u oba slučaja odjavljen, a vaši ostali uređaji se ne diraju. Razlika je iza kulisa: ranije je laptop samo zaboravljao svoju prijavu, a kopija te prijave bi i dalje bila prihvaćena. Sada se poništava sama prijava."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Računar u kancelariji, na kojem ste izvršili promenu, ostaje prijavljen. Laptop i telefon moraju ponovo da se prijave novom lozinkom. Ranije su jednostavno nastavljali da rade."
  "What do you do?": "Šta radite?"
  "You are logged in on three devices": "Prijavljeni ste na tri uređaja"
labels:
  "Logout": "Izloguj se"
sourceHash: "3e71089c334a"
---
Tri poboljšanja za firme koje koriste Manager na mreži: cloud izdanje i serversko izdanje. Dva čine vašu prijavu bezbednijom. Jedno znači da su ljudi manje zadržani dok su drugi programi zauzeti Managerom.

## Promena lozinke vas odjavljuje sa ostalih uređaja

Lozinku obično menjamo zato što se brinemo da je zna još neko. Do sada promena nije nikako uticala na onoga ko je već bio prijavljen. Jednostavno je ostajao prijavljen.

Od ove verzije:

- **Promenite lozinku** i bićete odjavljeni svuda drugde. Uređaj na kojem ste izvršili promenu ostaje prijavljen.
- **Resetujte zaboravljenu lozinku** i bićete odjavljeni svuda. Ponovo se prijavljujete novom lozinkom.

Isprobajte:

<div data-widget="sessions"></div>

| Vi uradite ovo | Ostali uređaji ranije | Ostali uređaji sada |
|---|---|---|
| Promenite lozinku | Ostaju prijavljeni | Odjavljeni |
| Resetujete zaboravljenu lozinku | Ostaju prijavljeni | Odjavljeni |

::: action
Nema šta da se podešava. Samo računajte na to da ćete se posle promene lozinke ponovo prijaviti na ostalim uređajima.
:::

## Odjava vas zaista odjavljuje

Opcija `Logout` sada poništava vašu prijavu u samom Manageru, a ne samo u pregledaču koji koristite.

Ranije je pregledač zaboravljao da ste prijavljeni, ali bi Manager i dalje prihvatio tu istu prijavu da je neko uspeo da je kopira. Za to su bili potrebni trud i loša namera, ali na deljenom ili pozajmljenom računaru upravo to želite da isključite. Sada je isključeno: kada se odjavite, ta prijava je svuda završena.

## Zauzeti programi manje usporavaju Manager

Mnoge firme povezuju druge programe sa Managerom: internet prodavnicu koja pravi fakture, skriptu koja preko noći uvozi bankovne transakcije. Ti programi mogu da šalju zahteve mnogo brže nego što čovek klikće.

Dve stvari su promenjene da bi ljudi koji rade u Manageru to manje osećali:

- **Zahtevi programa čekaju svoj red.** Kada program pošalje više zahteva nego što server može da obradi odjednom, višak čeka u kratkom redu. Program samo malo kasnije dobija odgovore. Ljudi koji koriste Manager u pregledaču ne čekaju u tom redu.
- **Programi se brže prepoznaju.** Provera lozinke je namerno spora, da bi usporila svakoga ko pokušava da je pogodi. Program je ranije prolazio tu proveru pri svakom pojedinačnom zahtevu. Sada Manager pamti program koji je već pustio, pa se provera obavlja jednom. Pogrešne lozinke se i dalje proveravaju u potpunosti, svaki put.

**Zašto je ovo važno:** noćni uvoz ili zauzeta integracija nikada ne treba da budu razlog što vam ekran deluje sporo.

::: note Za programere
Šaljite po nekoliko zahteva odjednom, a ne stotine. Ako Manager odgovori da je prezauzet (status ``429``), sačekajte sekundu i pošaljite zahtev ponovo. Pogledajte [vodič za API](https://guides.manager.io/admin/api/).
:::
