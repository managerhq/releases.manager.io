---
title: "A felhasználói jogosultságok mostantól több helyen érvényesülnek"
description: "Biztonsági frissítés a több felhasználóval dolgozó cégeknek. A Manager több helyen arra hagyatkozott, hogy nem kínálja fel a felhasználónak azt, amit nem tehet meg. Mostantól a kérés beérkezésekor újra ellenőrzi az Ön által beállított korlátokat."
labels:
  "Delete": "Törlés"
  "Users": "Felhasználók"
sourceHash: "097f54acedef"
---
Ha a Managert a munkatársaival vagy a könyvelőjével közösen használja, Ön dönti el, hogy ki mit láthat és mit tehet. Ez a kiadás több olyan rést zár be, ahol ezek a korlátok érvényesek voltak azokon a képernyőkön, amelyeket az emberek általában használnak, de a Managernek közvetlenül küldött kéréssel szemben nem.

A frissítés után semmi sem néz ki másképp, és senki sem veszíti el a hozzáférést, amelyet megkapott.

::: action
Ha a szerver kiadást használja, és vannak korlátozott hozzáférésű felhasználói, frissítsen erre a verzióra. A felhőalapú kiadás már naprakész. Az asztali kiadásnak egyetlen felhasználója van, így azt ez nem érinti.
:::

## Mit szigorítottunk

Ha egy felhasználó valamit nem tehet meg, a Manager fel sem kínálja neki: hiányzik a fül, vagy nincs ott a `Delete` gomb. Ez mindenkinél működik, aki a szokásos módon használja a Managert.

Egy elszánt és műszakilag valamennyire jártas embernek azonban nem muszáj a gombokat használnia. Küldhetett a Managernek olyan kérést is, amelyet az soha nem kínált fel neki. A Manager több helyen a hiányzó gombra hagyatkozott, és nem kérdezett rá újra, hogy a felhasználónak van-e rá engedélye.

Ezeken a helyeken most már rákérdez. Olyan ez, mint amikor a jegyet nemcsak a pénztárnál, hanem a bejáratnál is ellenőrzik.

## Amit a Manager mostantól ellenőriz

- **Törlés.** Csak azok a felhasználók törölhetnek, akiknek Ön ezt engedélyezte. Ez vonatkozik az egyes tételekre, a több tétel egyszerre történő törlésére és a mellékletek eltávolítására is.
- **Létrehozás.** Az a felhasználó, aki meglévő tételeket szerkeszthet, de újakat nem hozhat létre, kiskapun keresztül sem tud tételt létrehozni.
- **Mindenki a saját területén marad.** Az egyik tételfajtára szóló jogosultság nem használható egy másik fajta módosítására. Az a felhasználó, aki csak értékesítési számlákat szerkeszthet, a számla képernyőjén keresztül nem érheti el az ügyfeleket, a beállításokat vagy bármi mást.
- **Megtekintés.** Azt a képernyőt, amelyet egy felhasználó nem tekinthet meg, a Manager mostantól akkor is megtagadja, ha csak egy részét kérik le, például az oldal azon részeit, amelyeket külön tölt be.
- **A megfelelő cég.** A felhasználó csak azokban a cégekben dolgozhat, amelyeket Ön hozzárendelt.

Ugyanezek a szabályok érvényesek a más programok által használt hozzáférési tokenekre is.

## Kell-e bármit tennie?

Szinte mindenkinek ennyi a teendője: frissítsen, és kész.

Ettől függetlenül ez jó alkalom arra, hogy megnyissa a `Users` fület, és átnézze, ki mit tehet. A [felhasználókról és jogosultságokról](https://guides.manager.io/admin/users-and-permissions/) szóló útmutató végigvezeti a lehetőségeken.

::: note Fejlesztőknek
Az a program, amely hozzáférési tokennel kapcsolódik a Managerhez, továbbra is működik, amíg a token jogosultságain belül marad. Ha a frissítés után leáll, akkor úgy hozott létre vagy törölt tételeket, hogy erre nem kapott jogosultságot. Adja meg a tokennek azt a jogosultságot, amelyre szüksége van. Lásd [az API útmutatóját](https://guides.manager.io/admin/api/).
:::
