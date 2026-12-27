---
title: "Opravený podnik se otevře hned"
navTitle: "Opravený podnik se otevře hned"
description: "Poté, co Manager upgradoval nebo opravil soubor podniku, mohl dál zobrazovat starou chybu, dokud jste ho nerestartovali. Teď se podnik jednoduše otevře."
sourceHash: "209551868144"
labels:
  "Upgrade": "Upgradovat"
  "Corrupt Database": "Neporušená databáze"
---
Drobná oprava pro chvíli, která je už tak dost stresující.

## Co se dělo dříve

Velmi zřídka se stane, že Manager nedokáže podnik otevřít v tom stavu, v jakém je, a nabídne, že ho dá do pořádku:

- Soubor je ve starém formátu z některé dřívější generace Manageru. Uvidíte tlačítko `Upgrade`.
- Soubor je poškozený, například po potížích s diskem. Uvidíte hlášení `Corrupt Database` a tam, kde je to možné, tlačítko `Repair`.

Klikli jste na tlačítko, Manager odvedl svou práci a pak vám znovu ukázal stejnou obrazovku s chybou. Vypadalo to, jako by se oprava nepovedla.

Povedla se. Váš podnik byl správně upgradován nebo opraven. Manager jen dál zobrazoval to, co viděl o chvíli dřív, a dělal to tak dlouho, dokud jste ho nezavřeli a nespustili znovu.

## Co se děje teď

Když upgrade nebo oprava skončí, Manager se na soubor podívá znovu. Podnik se otevře hned.

**Proč je to důležité:** když to vypadá, že se oprava nepovedla, lidé to zkoušejí znovu nebo sáhnou po staré záloze, kterou vůbec nepotřebovali. Teď to, co vidíte, odpovídá tomu, co se skutečně stalo.

Pro podnik, který se otevírá normálně, se nic nemění, a to jsou skoro všechny a skoro vždy. Oprava by pořád měla být vaší poslední záchranou, ne vaším plánem: průvodce [zálohami](https://guides.manager.io/admin/backup/) ukazuje, jak být krytý.
