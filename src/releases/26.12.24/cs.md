---
title: "Uživatelská oprávnění jsou teď neprůstřelná"
navTitle: "Neprůstřelná uživatelská oprávnění"
description: "Bezpečnostní aktualizace pro podniky s více než jedním uživatelem. Omezení, která každému uživateli nastavíte, se teď pokaždé kontrolují dvakrát, ať už požadavek dorazí do Manageru jakkoli."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Smazat"
  "Users": "Uživatelé"
---
Pokud Manager sdílíte se zaměstnanci nebo s účetním, rozhodujete o tom, co smí každý z nich vidět a dělat. Toto vydání zajišťuje, že tato omezení platí v každé situaci, nejen na obrazovkách, které lidé běžně používají.

Po aktualizaci nevypadá nic jinak a nikdo nepřijde o přístup, který dostal.

::: action
Pokud provozujete serverovou edici a máte uživatele s omezeným přístupem, aktualizujte na tuto verzi. Cloudová edice je již aktuální. Desktopová edice má jednoho uživatele a netýká se jí to.
:::

## Co se zpřísnilo

Když uživatel něco dělat nesmí, Manager mu to nenabídne: karta chybí nebo tam není tlačítko `Delete`. To funguje u každého, kdo Manager používá běžným způsobem.

Jenže odhodlaný člověk s jistými technickými znalostmi tlačítka používat nemusí. Mohl Manageru poslat požadavek, který mu Manager nikdy nenabídl. Na několika místech Manager spoléhal na to, že tlačítko chybí, a už se znovu neptal, zda to uživatel smí.

Teď se ptá vždy. Představte si to tak, že se vstupenka kontroluje nejen u pokladny, ale i u vchodu.

## Co se teď kontroluje pokaždé

- **Mazání.** Mazat mohou jen uživatelé, kterým jste mazání povolili. Platí to pro jednotlivé záznamy, pro mazání několika záznamů najednou i pro odstraňování příloh.
- **Vytváření.** Uživatel, který smí upravovat existující záznamy, ale ne vytvářet nové, nevytvoří záznam ani zadními vrátky.
- **Každý na svém písečku.** Oprávnění pro jeden druh záznamů nelze použít ke změně jiného druhu. Uživatel, který smí upravovat jen prodejní faktury, se přes obrazovku faktury nedostane k zákazníkům, k nastavení ani k ničemu dalšímu.
- **Zobrazování.** Obrazovky, které uživatel nesmí vidět, jsou odmítnuty v každé podobě, včetně částí stránky, které Manager načítá samostatně.
- **Správný podnik.** Uživatel může pracovat jen v podnicích, které jste mu přiřadili.

Stejná pravidla platí i pro přístupové tokeny, které používají jiné programy.

## Musíte něco udělat?

Téměř pro všechny platí: aktualizujte, a to je vše.

Přesto je to dobrá chvíle otevřít kartu `Users` a projít si, kdo co smí. Průvodce [uživateli a oprávněními](https://guides.manager.io/admin/users-and-permissions/) vás provede jednotlivými možnostmi.

::: note Pro vývojáře
Program, který se k Manageru připojuje pomocí přístupového tokenu, funguje dál, pokud zůstává v mezích oprávnění tohoto tokenu. Jestliže po této aktualizaci přestane fungovat, znamená to, že vytvářel nebo mazal záznamy, aniž k tomu dostal oprávnění. Dejte tokenu oprávnění, které potřebuje. Více najdete v [průvodci k API](https://guides.manager.io/admin/api/).
:::
