---
title: "Saugesnis prisijungimas ir Manager, kuri išlieka sparti net esant apkrovai"
navTitle: "Saugesnis prisijungimas, stabilesnis darbas"
description: "Atsijungimas ir slaptažodžio keitimas dabar pasiekia visus įrenginius, kuriuose esate prisijungę. O kai kita programa užverčia Manager užklausomis, ja besinaudojantiems žmonėms nebereikia laukti."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "Nešiojamojo kompiuterio prisijungimo kopija"
  "Before": "Anksčiau"
  "Change password on the office computer": "Pakeisti slaptažodį biuro kompiuteryje"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Kiekviename įrenginyje reikia prisijungti iš naujo su naujuoju slaptažodžiu. Anksčiau jau prisijungusio įrenginio slaptažodžio atkūrimas visai nepaveikdavo."
  "Laptop": "Nešiojamasis kompiuteris"
  "Log out on the laptop": "Atsijungti nešiojamajame kompiuteryje"
  "Logged in": "Prisijungta"
  "Logged out": "Atsijungta"
  "Now": "Dabar"
  "Office computer": "Biuro kompiuteris"
  "Phone": "Telefonas"
  "Pick one of the three to see what happens to each device.": "Pasirinkite vieną iš trijų ir pamatysite, kas nutinka kiekvienam įrenginiui."
  "Refused": "Atmesta"
  "Reset a forgotten password": "Atkurti pamirštą slaptažodį"
  "Start again": "Pradėti iš naujo"
  "Still works": "Vis dar veikia"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Nešiojamasis kompiuteris atjungiamas abiem atvejais, o kiti jūsų įrenginiai neliečiami. Skirtumas slypi užkulisiuose: anksčiau nešiojamasis kompiuteris tik pamiršdavo savo prisijungimą, o to prisijungimo kopija vis dar būtų buvusi priimta. Dabar atšaukiamas pats prisijungimas."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Biuro kompiuteris, kuriame pakeitėte slaptažodį, lieka prisijungęs. Nešiojamajame kompiuteryje ir telefone reikia prisijungti iš naujo su naujuoju slaptažodžiu. Anksčiau jie tiesiog veikdavo toliau."
  "What do you do?": "Ką darote?"
  "You are logged in on three devices": "Esate prisijungę trijuose įrenginiuose"
labels:
  "Logout": "Atsijungti"
---
Trys patobulinimai įmonėms, kurios Manager naudoja internetu, tai yra debesijos ir serverio leidimams. Du iš jų daro jūsų prisijungimą saugesnį. Trečias pasirūpina, kad Manager išliktų sparti žmonėms, kol su ja intensyviai dirba kitos programos.

## Pakeitus slaptažodį apsaugomi visi įrenginiai

Dažniausia priežastis keisti slaptažodį yra nerimas, kad jį žino dar kažkas. Iki šiol slaptažodžio pakeitimas niekaip nepaveikdavo tų, kurie jau buvo prisijungę. Jie tiesiog likdavo prisijungę.

Nuo šios versijos:

- **Pakeitus slaptažodį**, būsite atjungti visur kitur. Įrenginys, kuriame slaptažodį pakeitėte, lieka prisijungęs.
- **Atkūrus pamirštą slaptažodį**, būsite atjungti visur. Prisijungsite iš naujo su naujuoju slaptažodžiu.

Išbandykite:

<div data-widget="sessions"></div>

| Ką darote | Kiti įrenginiai anksčiau | Kiti įrenginiai dabar |
|---|---|---|
| Pakeičiate slaptažodį | Lieka prisijungę | Atjungiami |
| Atkuriate pamirštą slaptažodį | Lieka prisijungę | Atjungiami |

::: action
Nieko nustatyti nereikia. Tiesiog žinokite, kad pakeitus slaptažodį kituose įrenginiuose reikės prisijungti iš naujo.
:::

## Atsijungę tikrai atsijungiate

Paspaudus `Logout`, jūsų prisijungimas dabar atšaukiamas pačioje Manager programoje, o ne vien jūsų naudojamoje naršyklėje.

Anksčiau naršyklė pamiršdavo, kad buvote prisijungę, tačiau Manager vis dar būtų priėmusi tą patį prisijungimą, jei kam nors būtų pavykę jį nusikopijuoti. Tam reikėjo pastangų ir blogų kėslų, bet bendrame ar pasiskolintame kompiuteryje būtent to ir norisi išvengti. Dabar tai nebeįmanoma: kai atsijungiate, tas prisijungimas nustoja galioti visur.

## Manager išlieka sparti, kai kitos programos daug dirba

Daugelis įmonių prie Manager prijungia kitą programinę įrangą: internetinę parduotuvę, kuri kuria sąskaitas faktūras, arba scenarijų, kuris naktį importuoja banko transakcijas. Tokios programos gali siųsti užklausas daug greičiau, nei žmogus spaudo pelę.

Kad Manager dirbantys žmonės to nepajustų, pasikeitė du dalykai:

- **Programų užklausos laukia savo eilės.** Kai programa atsiunčia daugiau, nei serveris pajėgia apdoroti vienu metu, perteklinės užklausos palaukia trumpoje eilėje. Programa tiesiog gauna atsakymus šiek tiek vėliau. Žmonės, kurie Manager naudoja naršyklėje, toje eilėje niekada nelaukia.
- **Programos atpažįstamos greičiau.** Slaptažodžio tikrinimas tyčia yra lėtas, kad jį spėlioti būtų beviltiška. Anksčiau programai šį patikrinimą tekdavo praeiti su kiekviena užklausa. Dabar Manager prisimena programą, kurią jau įleido, todėl patikrinimas atliekamas vieną kartą. Neteisingi slaptažodžiai ir toliau kiekvieną kartą tikrinami iki galo.

**Kodėl tai svarbu:** naktinis importas ar daug dirbanti integracija niekada neturėtų būti priežastis, dėl kurios jūsų ekranas atrodo lėtas.

::: note Programuotojams
Siųskite po kelias užklausas vienu metu, o ne šimtus. Jei Manager atsako, kad yra per daug užimta (būsena ``429``), palaukite sekundę ir išsiųskite užklausą dar kartą. Žr. [API vedlį](https://guides.manager.io/admin/api/).
:::
