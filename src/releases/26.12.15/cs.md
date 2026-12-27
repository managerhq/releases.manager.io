---
title: "Bezpečnější přihlášení a vytížené programy zpomalují Manager méně"
description: "Odhlášení a změna hesla se teď projeví na každém zařízení, na kterém jste přihlášeni. A když jiný program zahltí Manager požadavky, čekají teď tyto požadavky, až na ně přijde řada, takže lidé, kteří Manager používají, jsou zdržováni méně."
strings:
  "A copy of the laptop's login": "Kopie přihlášení z notebooku"
  "Before": "Dříve"
  "Change password on the office computer": "Změnit heslo na počítači v kanceláři"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Každé zařízení se musí znovu přihlásit novým heslem. Dříve se obnovení hesla zařízení, které už bylo přihlášené, vůbec nedotklo."
  "Laptop": "Notebook"
  "Log out on the laptop": "Odhlásit se na notebooku"
  "Logged in": "Přihlášen"
  "Logged out": "Odhlášen"
  "Now": "Nyní"
  "Office computer": "Počítač v kanceláři"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Vyberte jednu ze tří možností a uvidíte, co se stane s každým zařízením."
  "Refused": "Odmítnuta"
  "Reset a forgotten password": "Obnovit zapomenuté heslo"
  "Start again": "Začít znovu"
  "Still works": "Stále funguje"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Notebook je odhlášen tak jako tak a vašich ostatních zařízení se to nedotkne. Rozdíl je v zákulisí: dříve notebook své přihlášení jen zapomněl a kopie tohoto přihlášení by byla stále přijata. Teď se ruší přihlášení samotné."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Počítač v kanceláři, na kterém jste změnu provedli, zůstane přihlášený. Notebook a telefon se musí znovu přihlásit novým heslem. Dříve prostě pokračovaly dál."
  "What do you do?": "Co uděláte?"
  "You are logged in on three devices": "Jste přihlášeni na třech zařízeních"
labels:
  "Logout": "Odhlásit se"
sourceHash: "3e71089c334a"
---
Tři vylepšení pro podniky, které používají Manager online: v cloudové edici a v serverové edici. Dvě zvyšují bezpečnost vašeho přihlášení. Třetí znamená, že lidé jsou zdržováni méně, když Manager zrovna zaměstnávají jiné programy.

## Změna hesla vás odhlásí na ostatních zařízeních

Heslo si obvykle měníme proto, že máme obavu, že ho zná ještě někdo jiný. Až dosud ale změna hesla nic neudělala s tím, kdo už byl přihlášený. Prostě přihlášený zůstal.

Od této verze:

- **Změníte heslo** a všude jinde budete odhlášeni. Zařízení, na kterém jste změnu provedli, zůstane přihlášené.
- **Obnovíte zapomenuté heslo** a budete odhlášeni všude. Znovu se přihlásíte novým heslem.

Vyzkoušejte si to:

<div data-widget="sessions"></div>

| Co uděláte | Ostatní zařízení dříve | Ostatní zařízení nyní |
|---|---|---|
| Změníte heslo | Zůstanou přihlášená | Odhlášená |
| Obnovíte zapomenuté heslo | Zůstanou přihlášená | Odhlášená |

::: action
Není třeba nic nastavovat. Jen počítejte s tím, že se po změně hesla budete muset na ostatních zařízeních přihlásit znovu.
:::

## Odhlášení vás opravdu odhlásí

Volba `Logout` teď zruší vaše přihlášení přímo v Manageru, nejen v prohlížeči, který právě používáte.

Dříve prohlížeč zapomněl, že jste přihlášeni, ale Manager by totéž přihlášení stále přijal, kdyby se ho někomu podařilo zkopírovat. Chtělo to úsilí a zlý úmysl, ale na sdíleném nebo půjčeném počítači je to přesně to, co chcete vyloučit. Teď je to vyloučeno: jakmile se odhlásíte, toto přihlášení všude končí.

## Vytížené programy zpomalují Manager méně

Mnoho podniků propojuje Manager s dalším softwarem: e-shop, který vytváří faktury, skript, který přes noc importuje bankovní transakce. Tyto programy dokážou posílat požadavky mnohem rychleji, než člověk kliká.

Změnily se dvě věci, aby to lidé pracující v Manageru pocítili méně:

- **Požadavky programů čekají, až na ně přijde řada.** Když program pošle víc, než server zvládne najednou, požadavky navíc počkají v krátké frontě. Program jen dostane odpovědi o chvilku později. Lidé, kteří používají Manager v prohlížeči, v této frontě nečekají.
- **Programy jsou rozpoznány rychleji.** Kontrola hesla je záměrně pomalá, aby zpomalila toho, kdo se ho snaží uhodnout. Program dříve touto kontrolou procházel při každém jednotlivém požadavku. Teď si Manager pamatuje program, který už jednou pustil dál, takže kontrola proběhne jen jednou. Chybná hesla se dál kontrolují celá, pokaždé.

**Proč je to důležité:** noční import nebo vytížená integrace by nikdy neměly být důvodem, proč vám obrazovka připadá pomalá.

::: note Pro vývojáře
Posílejte několik požadavků najednou, ne stovky. Pokud Manager odpoví, že je příliš vytížený (stav ``429``), počkejte vteřinu a pošlete požadavek znovu. Více najdete v [průvodci k API](https://guides.manager.io/admin/api/).
:::
