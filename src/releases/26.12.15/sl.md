---
title: "Varnejša prijava, programi z veliko dela pa Manager manj upočasnijo"
description: "Odjava in sprememba gesla zdaj veljata za vsako napravo, na kateri ste prijavljeni. In ko drug program Manager zasuje z zahtevami, te zahteve zdaj počakajo, da pridejo na vrsto, zato so ljudje, ki Manager uporabljajo, manj ovirani."
strings:
  "A copy of the laptop's login": "Kopija prijave s prenosnika"
  "Before": "Prej"
  "Change password on the office computer": "Spremeni geslo na pisarniškem računalniku"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Vsaka naprava se mora znova prijaviti z novim geslom. Prej ponastavitev na napravo, ki je bila že prijavljena, sploh ni vplivala."
  "Laptop": "Prenosnik"
  "Log out on the laptop": "Odjava na prenosniku"
  "Logged in": "Prijavljeno"
  "Logged out": "Odjavljeno"
  "Now": "Zdaj"
  "Office computer": "Pisarniški računalnik"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Izberite eno od treh možnosti in poglejte, kaj se zgodi z vsako napravo."
  "Refused": "Zavrnjeno"
  "Reset a forgotten password": "Ponastavi pozabljeno geslo"
  "Start again": "Začni znova"
  "Still works": "Še deluje"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Prenosnik je odjavljen v obeh primerih, vaše druge naprave pa ostanejo pri miru. Razlika je v ozadju: prej je prenosnik svojo prijavo le pozabil in kopija te prijave bi bila še vedno sprejeta. Zdaj je preklicana sama prijava."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Pisarniški računalnik, na katerem ste opravili spremembo, ostane prijavljen. Prenosnik in telefon se morata znova prijaviti z novim geslom. Prej sta preprosto delala naprej."
  "What do you do?": "Kaj storite?"
  "You are logged in on three devices": "Prijavljeni ste na treh napravah"
labels:
  "Logout": "Odjava"
sourceHash: "3e71089c334a"
---
Tri izboljšave za podjeme, ki Manager uporabljajo prek spleta, torej v oblačni ali strežniški različici. Dve poskrbita za varnejšo prijavo. Tretja pomeni, da so ljudje manj ovirani, medtem ko imajo z Managerjem delo drugi programi.

## Sprememba gesla vas odjavi z drugih naprav

Geslo običajno spremenimo, ker nas skrbi, da ga pozna še kdo. Doslej sprememba gesla ni storila ničesar glede tistih, ki so bili že prijavljeni. Preprosto so ostali prijavljeni.

Od te različice naprej:

- **Spremenite geslo** in povsod drugod ste odjavljeni. Naprava, na kateri ste geslo spremenili, ostane prijavljena.
- **Ponastavite pozabljeno geslo** in odjavljeni ste povsod. Znova se prijavite z novim geslom.

Preizkusite:

<div data-widget="sessions"></div>

| Kaj storite | Druge naprave prej | Druge naprave zdaj |
|---|---|---|
| Spremenite geslo | Ostanejo prijavljene | Odjavljene |
| Ponastavite pozabljeno geslo | Ostanejo prijavljene | Odjavljene |

::: action
Ničesar ni treba nastaviti. Le računajte s tem, da se boste po spremembi gesla na drugih napravah morali prijaviti znova.
:::

## Odjava vas zares odjavi

Ukaz `Logout` zdaj prekliče vašo prijavo v samem Managerju, ne le v brskalniku, ki ga uporabljate.

Prej je brskalnik pozabil, da ste prijavljeni, Manager pa bi isto prijavo še vedno sprejel, če bi jo komu uspelo kopirati. Za to sta bila potrebna trud in slab namen, a na skupnem ali izposojenem računalniku želite izključiti prav to. Zdaj je izključeno: ko se odjavite, je ta prijava končana povsod.

## Programi z veliko dela Manager manj upočasnijo

Številni podjemi z Managerjem povežejo drugo programsko opremo: spletno trgovino, ki ustvarja račune, ali skript, ki ponoči uvaža bančne knjižbe. Takšni programi lahko zahteve pošiljajo veliko hitreje, kot človek klika.

Spremenili smo dve stvari, da ljudje, ki delajo v Managerju, to manj občutijo:

- **Zahteve programov počakajo, da pridejo na vrsto.** Ko program pošlje več zahtev, kot jih strežnik zmore hkrati, odvečne zahteve počakajo v kratki vrsti. Program odgovore le dobi malo pozneje. Ljudje, ki Manager uporabljajo v brskalniku, v tej vrsti ne čakajo.
- **Programi so hitreje prepoznani.** Preverjanje gesla je namenoma počasno, da upočasni vsakogar, ki bi ga poskušal uganiti. Program je moral prej skozi to preverjanje pri vsaki posamezni zahtevi. Zdaj si Manager zapomni program, ki ga je že spustil naprej, zato se preverjanje opravi enkrat. Napačna gesla se še vedno preverijo v celoti, vsakič.

**Zakaj je to pomembno:** nočni uvoz ali zelo dejavna povezava ne sme biti nikoli razlog, da se vam zaslon zdi počasen.

::: note Za razvijalce
Pošiljajte po nekaj zahtev hkrati, ne po več sto. Če Manager odgovori, da je preveč zaseden (stanje ``429``), počakajte sekundo in zahtevo pošljite znova. Oglejte si [navodila za API](https://guides.manager.io/admin/api/).
:::
