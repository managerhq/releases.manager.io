---
title: "Kyçje më të sigurta dhe një Manager që mbetet i shpejtë edhe nën ngarkesë"
navTitle: "Kyçje më të sigurta, punë më e qëndrueshme"
description: "Çkyçja dhe ndryshimi i fjalëkalimit tani vlejnë për çdo pajisje ku jeni të kyçur. Dhe kur një program tjetër i dërgon Manager-it një lumë kërkesash, njerëzit që punojnë me të nuk kanë më pse të presin."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "Një kopje e kyçjes së laptopit"
  "Before": "Më parë"
  "Change password on the office computer": "Ndryshoni fjalëkalimin në kompjuterin e zyrës"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Çdo pajisje duhet të kyçet përsëri me fjalëkalimin e ri. Më parë, një pajisje që ishte tashmë e kyçur nuk prekej fare nga rivendosja."
  "Laptop": "Laptopi"
  "Log out on the laptop": "Çkyçuni në laptop"
  "Logged in": "I kyçur"
  "Logged out": "I çkyçur"
  "Now": "Tani"
  "Office computer": "Kompjuteri i zyrës"
  "Phone": "Telefoni"
  "Pick one of the three to see what happens to each device.": "Zgjidhni njërën nga të tria për të parë çfarë ndodh me secilën pajisje."
  "Refused": "Refuzohet"
  "Reset a forgotten password": "Rivendosni një fjalëkalim të harruar"
  "Start again": "Fillo nga e para"
  "Still works": "Ende funksionon"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Laptopi çkyçet në të dyja rastet dhe pajisjet tuaja të tjera nuk preken. Ndryshimi është prapa skenës: më parë, laptopi vetëm e harronte kyçjen e vet dhe një kopje e asaj kyçjeje do të ishte pranuar ende. Tani anulohet vetë kyçja."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Kompjuteri i zyrës, ku bëtë ndryshimin, mbetet i kyçur. Laptopi dhe telefoni duhet të kyçen përsëri me fjalëkalimin e ri. Më parë, ata thjesht vazhdonin si më parë."
  "What do you do?": "Çfarë bëni?"
  "You are logged in on three devices": "Jeni të kyçur në tri pajisje"
labels:
  "Logout": "Çkyçu"
---
Tri përmirësime për bizneset që e përdorin Manager-in online: verzioni Cloud dhe verzioni Server. Dy prej tyre e bëjnë kyçjen tuaj më të sigurt. Njëri e mban Manager-in të shpejtë për njerëzit, ndërkohë që programe të tjera janë të zëna me të.

## Ndryshimi i fjalëkalimit mbron çdo pajisje

Arsyeja e zakonshme për të ndryshuar fjalëkalimin është shqetësimi se e di edhe dikush tjetër. Deri tani, ndryshimi nuk bënte asgjë për këdo që ishte tashmë i kyçur. Ai thjesht mbetej brenda.

Nga ky version:

- **Ndryshoni fjalëkalimin** dhe çkyçeni kudo tjetër. Pajisja në të cilën bëtë ndryshimin mbetet e kyçur.
- **Rivendosni një fjalëkalim të harruar** dhe çkyçeni kudo. Kyçeni përsëri me fjalëkalimin e ri.

Provojeni:

<div data-widget="sessions"></div>

| Ju bëni këtë | Pajisjet e tjera më parë | Pajisjet e tjera tani |
|---|---|---|
| Ndryshoni fjalëkalimin | Mbeten të kyçura | Të çkyçura |
| Rivendosni një fjalëkalim të harruar | Mbeten të kyçura | Të çkyçura |

::: action
Nuk ka asgjë për të konfiguruar. Vetëm prisni që, pasi të ndryshoni fjalëkalimin, të kyçeni përsëri në pajisjet tuaja të tjera.
:::

## Çkyçja ju çkyç vërtet

Butoni `Logout` tani e anulon kyçjen tuaj në vetë Manager-in, jo vetëm në shfletuesin që po përdorni.

Më parë, shfletuesi harronte se ishit të kyçur, por Manager-i do ta kishte pranuar ende po atë kyçje, nëse dikush do të kishte arritur ta kopjonte. Kjo kërkonte mund dhe qëllim të keq, por në një kompjuter të përbashkët ose të huazuar është pikërisht ajo që doni ta përjashtoni. Tani është e përjashtuar: sapo çkyçeni, ajo kyçje ka mbaruar kudo.

## Manager-i mbetet i shpejtë kur programe të tjera janë të zëna

Shumë biznese lidhin programe të tjera me Manager-in: një dyqan online që krijon fatura, një skript që importon transaksionet bankare gjatë natës. Këto programe mund të dërgojnë kërkesa shumë më shpejt sesa klikon një njeri.

Dy gjëra ndryshuan, që njerëzit që punojnë në Manager të mos e ndiejnë:

- **Kërkesat e programeve presin radhën.** Kur një program dërgon më shumë kërkesa sesa serveri mund të përballojë njëherësh, kërkesat e tepërta presin në një radhë të shkurtër. Programi thjesht i merr përgjigjet pak më vonë. Njerëzit që e përdorin Manager-in në shfletues nuk presin kurrë në atë radhë.
- **Programet njihen më shpejt.** Verifikimi i një fjalëkalimi është i ngadaltë me qëllim, që hamendësimi të jetë i pashpresë. Më parë, një program e kalonte atë verifikim në çdo kërkesë. Tani Manager-i e mban mend një program që e ka lejuar tashmë të hyjë, kështu që verifikimi bëhet një herë. Fjalëkalimet e gabuara verifikohen ende plotësisht, çdo herë.

**Pse ka rëndësi kjo:** një importim gjatë natës ose një integrim i ngarkuar nuk duhet të jetë kurrë arsyeja pse ekrani juaj duket i ngadaltë.

::: note Për zhvilluesit
Dërgoni nga një grusht kërkesash njëherësh, jo qindra. Nëse Manager-i përgjigjet se është tepër i zënë (statusi ``429``), prisni një sekondë dhe dërgojeni kërkesën përsëri. Shihni [udhëzuesin e API-së](https://guides.manager.io/admin/api/).
:::
