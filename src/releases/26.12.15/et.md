---
title: "Turvalisem sisselogimine ja usinad programmid aeglustavad Manageri vähem"
description: "Väljalogimine ja salasõna vahetamine jõuavad nüüd iga seadmeni, kuhu olete sisse logitud. Ja kui mõni teine programm saadab Managerile päringute tulva, ootavad need päringud nüüd oma järjekorda, nii et Manageri kasutavad inimesed peavad vähem ootama."
strings:
  "A copy of the laptop's login": "Sülearvuti sisselogimise koopia"
  "Before": "Enne"
  "Change password on the office computer": "Vaheta salasõna kontoriarvutis"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Igas seadmes tuleb uue salasõnaga uuesti sisse logida. Varem ei mõjutanud lähtestamine juba sisse logitud seadet üldse."
  "Laptop": "Sülearvuti"
  "Log out on the laptop": "Logi sülearvutis välja"
  "Logged in": "Sisse logitud"
  "Logged out": "Välja logitud"
  "Now": "Nüüd"
  "Office computer": "Kontoriarvuti"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Valige üks kolmest, et näha, mis iga seadmega juhtub."
  "Refused": "Keeldutud"
  "Reset a forgotten password": "Lähtesta unustatud salasõna"
  "Start again": "Alusta uuesti"
  "Still works": "Töötab endiselt"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Sülearvuti logitakse välja mõlemal juhul ja teie teisi seadmeid ei puudutata. Erinevus on kulisside taga: varem unustas sülearvuti lihtsalt oma sisselogimise ja selle sisselogimise koopia oleks ikka vastu võetud. Nüüd tühistatakse sisselogimine ise."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Kontoriarvuti, kus te muudatuse tegite, jääb sisse logituks. Sülearvutis ja telefonis tuleb uue salasõnaga uuesti sisse logida. Varem töötasid need lihtsalt edasi."
  "What do you do?": "Mida te teete?"
  "You are logged in on three devices": "Olete sisse logitud kolmes seadmes"
labels:
  "Logout": "Logi välja"
sourceHash: "3e71089c334a"
---
Kolm täiustust ettevõtetele, kes kasutavad Manageri võrgus: pilveversioonis ja serveriversioonis. Kaks neist teevad teie sisselogimise turvalisemaks. Kolmas tähendab, et inimesed peavad vähem ootama, kui teised programmid Manageriga usinalt tööd teevad.

## Salasõna vahetamine logib teie teised seadmed välja

Tavaliselt vahetatakse salasõna siis, kui on mure, et keegi teine teab seda. Seni ei mõjutanud vahetamine kuidagi neid, kes olid juba sisse logitud. Nad jäid lihtsalt sisse.

Alates sellest versioonist:

- **Vahetate salasõna** ja teid logitakse kõikjal mujal välja. Seade, millel muudatuse tegite, jääb sisse logituks.
- **Lähtestate unustatud salasõna** ja teid logitakse kõikjal välja. Logite uue salasõnaga uuesti sisse.

Proovige järele:

<div data-widget="sessions"></div>

| Mida teete | Teised seadmed enne | Teised seadmed nüüd |
|---|---|---|
| Vahetate salasõna | Jäävad sisse logituks | Logitakse välja |
| Lähtestate unustatud salasõna | Jäävad sisse logituks | Logitakse välja |

::: action
Midagi pole vaja seadistada. Arvestage lihtsalt sellega, et pärast salasõna vahetamist tuleb teistes seadmetes uuesti sisse logida.
:::

## Väljalogimine logib teid päriselt välja

Nupp `Logout` tühistab nüüd teie sisselogimise Manageris endas, mitte ainult brauseris, mida parasjagu kasutate.

Varem unustas brauser, et olite sisse logitud, kuid Manager oleks sama sisselogimise ikka vastu võtnud, kui kellelgi oleks õnnestunud see kopeerida. See nõudis vaeva ja halbu kavatsusi, aga jagatud või laenatud arvutis tahate just selle välistada. Nüüd on see välistatud: kui olete välja loginud, on see sisselogimine kõikjal lõppenud.

## Usinad programmid aeglustavad Manageri vähem

Paljud ettevõtted ühendavad Manageriga muud tarkvara: veebipoe, mis loob arveid, või skripti, mis impordib öösel pangatehinguid. Sellised programmid suudavad päringuid saata palju kiiremini, kui inimene klõpsab.

Kaks asja muutus, et Manageris töötavad inimesed seda vähem tunneksid:

- **Programmide päringud ootavad oma järjekorda.** Kui programm saadab rohkem päringuid, kui server korraga teenindada jõuab, ootavad ülejäänud lühikeses järjekorras. Programm saab oma vastused lihtsalt veidi hiljem. Inimesed, kes kasutavad Manageri brauseris, selles järjekorras ei oota.
- **Programmid tuntakse kiiremini ära.** Salasõna kontrollimine on meelega aeglane, et aeglustada seda, kes proovib salasõna ära arvata. Varem läbis programm selle kontrolli iga üksiku päringuga. Nüüd jätab Manager meelde programmi, mille ta on juba sisse lasknud, nii et kontroll tehakse ühe korra. Valesid salasõnu kontrollitakse endiselt täies mahus, iga kord.

**Miks see on oluline:** öine import või tiheda liiklusega liidestus ei tohiks kunagi olla põhjus, miks teie ekraan tundub aeglane.

::: note Arendajatele
Saatke korraga käputäis päringuid, mitte sadu. Kui Manager vastab, et ta on liiga hõivatud (olek ``429``), oodake sekund ja saatke päring uuesti. Vaadake [API juhendit](https://guides.manager.io/admin/api/).
:::
