---
title: "Biztonságosabb bejelentkezés, és a sokat dolgozó programok kevésbé lassítják a Managert"
description: "A kijelentkezés és a jelszócsere mostantól minden eszközre kihat, amelyen be van jelentkezve. Ha pedig egy másik program kérések áradatát küldi a Managernek, ezek a kérések mostantól sorban állnak, így a Managert használókat kevésbé tartják fel."
strings:
  "A copy of the laptop's login": "A laptop bejelentkezésének másolata"
  "Before": "Eddig"
  "Change password on the office computer": "Jelszócsere az irodai számítógépen"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Minden eszközön újra be kell jelentkezni az új jelszóval. Eddig az új jelszó beállítása egyáltalán nem érintette azt az eszközt, amely már be volt jelentkezve."
  "Laptop": "Laptop"
  "Log out on the laptop": "Kijelentkezés a laptopon"
  "Logged in": "Bejelentkezve"
  "Logged out": "Kijelentkezve"
  "Now": "Most"
  "Office computer": "Irodai számítógép"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Válasszon egyet a három közül, és nézze meg, mi történik az egyes eszközökkel."
  "Refused": "Elutasítva"
  "Reset a forgotten password": "Elfelejtett jelszó helyett új beállítása"
  "Start again": "Újrakezdés"
  "Still works": "Még működik"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "A laptop mindkét esetben kijelentkezik, a többi eszközéhez pedig semmi sem nyúl. A különbség a színfalak mögött van: eddig a laptop csak elfelejtette a bejelentkezését, és a bejelentkezés másolatát a Manager továbbra is elfogadta volna. Most maga a bejelentkezés szűnik meg."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Az irodai számítógép, amelyen a változtatást elvégezte, bejelentkezve marad. A laptopon és a telefonon újra be kell jelentkezni az új jelszóval. Eddig ezek egyszerűen működtek tovább."
  "What do you do?": "Mit tesz?"
  "You are logged in on three devices": "Három eszközön van bejelentkezve"
labels:
  "Logout": "Kijelentkezés"
sourceHash: "3e71089c334a"
---
Három fejlesztés azoknak a cégeknek, amelyek online használják a Managert: a felhőalapú és a szerver kiadásban. Kettő biztonságosabbá teszi a bejelentkezést. A harmadiknak köszönhetően az embereknek kevesebbet kell várniuk, amikor más programok is dolgoztatják a Managert.

## A jelszócsere kijelentkezteti a többi eszközét

Jelszót többnyire azért cserélünk, mert attól tartunk, hogy valaki más is ismeri. Eddig a jelszócsere semmit sem tett azokkal, akik már be voltak jelentkezve. Egyszerűen bent maradtak.

Ettől a verziótól kezdve:

- **Megváltoztatja a jelszavát**, és mindenhol máshol kijelentkezik. Az az eszköz, amelyen a változtatást elvégezte, bejelentkezve marad.
- **Új jelszót állít be az elfelejtett helyett**, és mindenhol kijelentkezik. Az új jelszóval jelentkezhet be újra.

Próbálja ki:

<div data-widget="sessions"></div>

| Amit Ön tesz | A többi eszköz eddig | A többi eszköz most |
|---|---|---|
| Megváltoztatja a jelszavát | Bejelentkezve marad | Kijelentkezik |
| Új jelszót állít be az elfelejtett helyett | Bejelentkezve marad | Kijelentkezik |

::: action
Semmit sem kell beállítania. Csak számítson rá, hogy jelszócsere után a többi eszközén újra be kell jelentkeznie.
:::

## A kijelentkezés tényleg kijelentkeztet

A `Logout` mostantól magában a Managerben érvényteleníti a bejelentkezését, nem csak abban a böngészőben, amelyet éppen használ.

Korábban a böngésző elfelejtette, hogy Ön be van jelentkezve, de a Manager ugyanazt a bejelentkezést továbbra is elfogadta volna, ha valakinek sikerül lemásolnia. Ehhez erőfeszítés és rossz szándék kellett, de közös vagy kölcsönkapott számítógépen pontosan ezt szeretné kizárni. Most már ki van zárva: ha kijelentkezik, az a bejelentkezés mindenhol megszűnik.

## A sokat dolgozó programok kevésbé lassítják a Managert

Sok cég más szoftvereket is összekapcsol a Managerrel: webáruházat, amely számlákat hoz létre, vagy egy szkriptet, amely éjszaka banki tranzakciókat importál. Ezek a programok sokkal gyorsabban tudnak kéréseket küldeni, mint ahogy egy ember kattint.

Két dolog változott, hogy a Managerben dolgozó emberek ezt kevésbé érezzék meg:

- **A programok kérései sorban állnak.** Ha egy program többet küld, mint amennyit a szerver egyszerre el tud látni, a többletkérések egy rövid sorban várakoznak. A program egyszerűen egy kicsit később kapja meg a válaszokat. Akik böngészőben használják a Managert, nem várnak ebben a sorban.
- **A programokat gyorsabban ismeri fel.** A jelszó ellenőrzése szándékosan lassú, hogy lelassítsa azt, aki találgatni próbál. Egy programnak eddig minden egyes kérésnél át kellett esnie ezen az ellenőrzésen. A Manager most megjegyzi azt a programot, amelyet egyszer már beengedett, így az ellenőrzés csak egyszer történik meg. A hibás jelszavakat továbbra is teljes egészében ellenőrzi, minden alkalommal.

**Miért fontos ez:** egy éjszakai importálás vagy egy forgalmas integráció soha ne legyen az oka annak, hogy lassúnak érzi a képernyőt.

::: note Fejlesztőknek
Egyszerre csak néhány kérést küldjön, ne több százat. Ha a Manager azt válaszolja, hogy túl elfoglalt (``429`` állapotkód), várjon egy másodpercet, és küldje el újra a kérést. Lásd [az API útmutatóját](https://guides.manager.io/admin/api/).
:::
