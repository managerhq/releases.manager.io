---
title: "A visszadátumozott tételek mostantól minden dátumnál megjelennek"
navTitle: "Visszadátumozott tételek minden dátumnál"
description: "Ha olyan tranzakciót rögzített, amelynek dátuma korábbi volt, mint bármi, ami a számlán már szerepelt, a közbeeső dátumok egyenlegeiből kimaradhatott. Az egyenlegek mostantól minden dátumnál helyesek."
sourceHash: "eb3049252941"
strings:
  "1 March": "március 1."
  "10 January": "január 10."
  "15 March": "március 15."
  "28 February": "február 28."
  "31 December": "december 31."
  "31 January": "január 31."
  "31 March": "március 31."
  "A forgotten payment, entered late": "Egy elfelejtett kifizetés, utólag rögzítve"
  "Amount": "Összeg"
  "Before the fix": "A javítás előtt"
  "Date": "Dátum"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Március 1-jétől kezdve a januári bérleti díj mindig be volt számítva. Csak a korábbi dátumok voltak érintettek."
  "Money put into the account": "A számlára befizetett pénz"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Ezen a napon még semmi sem történt, ezért a nulla helyes, eddig is és most is."
  "Now": "Most"
  "Rent paid (entered late)": "Kifizetett bérleti díj (utólag rögzítve)"
  "Sale received": "Beérkezett eladás"
  "Show the balance as at": "Egyenleg megjelenítése ezen a napon:"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Ez a dátum március 1. előtti, az pedig korábban a számla első napja volt. A Manager úgy viselkedett, mintha ilyen korán semmi sem történhetett volna, és kihagyta a januári bérleti díjat."
  "Transaction": "Tranzakció"
---
Ebben a kiadásban egyetlen javítás van, egy ritka helyzetre, amelyben a Manager olyan egyenleget mutatott, amelyből hiányzott egy Ön által rögzített tranzakció.

## Mit láthatott

Tegyük fel, hogy egy bankszámla első tranzakciójának dátuma március 1. Később eszébe jut egy január 10-i bérletidíj-fizetés, és rögzíti.

Ha a március végi egyenleget kérte le, a januári kifizetés benne volt. Ha a január végi egyenleget kérte le, a Manager nullát mutatott, mintha a kifizetés nem is létezne.

| Egyenleg ezen a napon | A javítás előtt | Most |
|---|---|---|
| Március 31. | Tartalmazza a januári kifizetést | Tartalmazza a januári kifizetést |
| Január 31. | Nulla | Tartalmazza a januári kifizetést |

Válasszon egy dátumot, és hasonlítsa össze:

<div data-widget="early-balance"></div>

Egy időszakra szóló beszámoló ugyanígy eltérhetett, ha az időszak ebben a korai szakaszban kezdődött.

## Kit érinthetett

Csak akkor, ha olyasmit rögzített, aminek a dátuma *korábbi* volt, mint az adott számlán már szereplő legkorábbi tranzakció, és utána egy közbeeső dátumot nézett meg. Ez többnyire akkor fordul elő, ha Ön új a Managerben, és nem időrendben viszi fel a korábbi adatait, vagy ha a könyvelése kezdete előtti időből javít ki valamit.

Nem csak a bankszámlákat érintette. Ugyanez bármelyik számlával megtörténhetett, és az alkalmazottak, a befektetett eszközök és a készletcikkek egyenlegeivel is.

## Az adatai mindvégig biztonságban voltak

Semmi sem veszett el, és semmi sem lett hibásan tárolva. A tranzakciót a Manager pontosan úgy mentette el, ahogyan Ön rögzítette. A Manager göngyölített összegeket vezet, hogy az egyenlegek azonnal megjelenjenek, és ezek egyike a korai dátumoknál nem vette észre az új tételt.

## Mi változott

A Manager a visszadátumozott tételt mostantól a dátuma napjától kezdve minden dátumnál beszámítja, azonnal. A frissítés után semmit sem kell tennie.
