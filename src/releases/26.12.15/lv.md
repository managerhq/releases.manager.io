---
title: "Drošāka pieteikšanās un Manager, kas arī slodzes laikā darbojas raiti"
navTitle: "Drošāka pieteikšanās, stabilāks darbs slodzē"
description: "Iziešana un paroles maiņa tagad attiecas uz visām ierīcēm, kurās esat pieteicies. Un, kad cita programma sūta Manager pieprasījumu straumi, cilvēkiem, kas ar to strādā, vairs nav jāgaida."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "Klēpjdatora pieteikšanās kopija"
  "Before": "Iepriekš"
  "Change password on the office computer": "Nomainīt paroli biroja datorā"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Katrā ierīcē jāpiesakās no jauna ar jauno paroli. Iepriekš ierīci, kurā jau bijāt pieteicies, atiestatīšana neskāra nemaz."
  "Laptop": "Klēpjdators"
  "Log out on the laptop": "Iziet klēpjdatorā"
  "Logged in": "Pieteicies"
  "Logged out": "Izrakstīts"
  "Now": "Tagad"
  "Office computer": "Biroja dators"
  "Phone": "Tālrunis"
  "Pick one of the three to see what happens to each device.": "Izvēlieties vienu no trim, lai redzētu, kas notiek ar katru ierīci."
  "Refused": "Noraidīts"
  "Reset a forgotten password": "Atiestatīt aizmirstu paroli"
  "Start again": "Sākt no jauna"
  "Still works": "Joprojām darbojas"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Klēpjdators tiek izrakstīts abos gadījumos, un jūsu pārējās ierīces netiek skartas. Atšķirība ir aizkulisēs: iepriekš klēpjdators tikai aizmirsa savu pieteikšanos, un šīs pieteikšanās kopija joprojām būtu pieņemta. Tagad tiek atcelta pati pieteikšanās."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Biroja dators, kurā veicāt maiņu, paliek pieteicies. Klēpjdatorā un tālrunī jāpiesakās no jauna ar jauno paroli. Iepriekš tie vienkārši turpināja darboties."
  "What do you do?": "Ko jūs darāt?"
  "You are logged in on three devices": "Jūs esat pieteicies trīs ierīcēs"
labels:
  "Logout": "Iziet"
---
Trīs uzlabojumi uzņēmumiem, kas Manager lieto tiešsaistē: mākoņa versijā un servera versijā. Divi padara jūsu pieteikšanos drošāku. Trešais gādā, lai Manager cilvēkiem darbotos raiti arī tad, kad ar to rosās citas programmas.

## Paroles maiņa aizsargā visas ierīces

Parasti paroli maina tad, kad ir bažas, ka to zina vēl kāds. Līdz šim paroles maiņa nekādi neskāra tos, kas jau bija pieteikušies. Viņi vienkārši palika sistēmā.

Sākot ar šo versiju:

- **Nomainiet paroli**, un jūs tiekat izrakstīts visur citur. Ierīcē, kurā veicāt maiņu, jūs paliekat pieteicies.
- **Atiestatiet aizmirstu paroli**, un jūs tiekat izrakstīts visur. Jūs piesakāties no jauna ar jauno paroli.

Izmēģiniet:

<div data-widget="sessions"></div>

| Ko jūs darāt | Pārējās ierīces iepriekš | Pārējās ierīces tagad |
|---|---|---|
| Nomaināt paroli | Paliek pieteikušās | Izrakstītas |
| Atiestatāt aizmirstu paroli | Paliek pieteikušās | Izrakstītas |

::: action
Nekas nav jāiestata. Vienkārši rēķinieties, ka pēc paroles maiņas pārējās ierīcēs būs jāpiesakās no jauna.
:::

## Iziešana patiešām nozīmē iziešanu

Poga `Logout` tagad atceļ jūsu pieteikšanos pašā Manager, nevis tikai pārlūkprogrammā, kuru lietojat.

Iepriekš pārlūkprogramma aizmirsa, ka esat pieteicies, taču Manager joprojām būtu pieņēmis to pašu pieteikšanos, ja kādam būtu izdevies to nokopēt. Tas prasīja pūles un ļaunu nolūku, taču koplietotā vai aizlienētā datorā tieši to jūs gribat izslēgt. Tagad tas ir izslēgts: kad esat izgājis, šī pieteikšanās ir beigusies visur.

## Manager darbojas raiti arī tad, kad citas programmas ir aizņemtas

Daudzi uzņēmumi savieno Manager ar citu programmatūru: interneta veikalu, kas veido rēķinus, vai skriptu, kas naktī importē bankas transakcijas. Šīs programmas var sūtīt pieprasījumus daudz ātrāk, nekā cilvēks spēj klikšķināt.

Mainījušās divas lietas, lai cilvēki, kas strādā ar Manager, to nejustu:

- **Programmu pieprasījumi gaida savu kārtu.** Ja programma sūta vairāk, nekā serveris spēj apstrādāt vienlaikus, liekie pieprasījumi gaida īsā rindā. Programma atbildes vienkārši saņem mazliet vēlāk. Cilvēki, kas Manager lieto pārlūkprogrammā, šajā rindā nekad negaida.
- **Programmas tiek atpazītas ātrāk.** Paroles pārbaude ir lēna ar nolūku, lai minēšana būtu bezcerīga. Agrāk programmai šī pārbaude bija jāiziet katrā atsevišķā pieprasījumā. Tagad Manager atceras programmu, kuru jau ir ielaidis, tāpēc pārbaude notiek vienreiz. Nepareizas paroles joprojām tiek pārbaudītas pilnībā, katru reizi.

**Kāpēc tas ir svarīgi:** nakts imports vai noslogota integrācija nekad nedrīkst būt iemesls, kāpēc jūsu ekrāns šķiet lēns.

::: note Izstrādātājiem
Sūtiet dažus pieprasījumus vienlaikus, nevis simtiem. Ja Manager atbild, ka ir pārāk aizņemts (statuss ``429``), pagaidiet sekundi un nosūtiet pieprasījumu vēlreiz. Skatiet [API rokasgrāmatu](https://guides.manager.io/admin/api/).
:::
