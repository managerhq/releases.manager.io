---
title: "Spätne datované záznamy sa teraz zobrazia ku každému dátumu"
navTitle: "Spätne datované záznamy ku každému dátumu"
description: "Ak ste zadali transakciu so skorším dátumom, než malo čokoľvek doteraz zaznamenané na účte, zostatky k dátumom medzi tým ju mohli vynechať. Teraz sú správne ku každému dátumu."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. marca"
  "10 January": "10. januára"
  "15 March": "15. marca"
  "28 February": "28. februára"
  "31 December": "31. decembra"
  "31 January": "31. januára"
  "31 March": "31. marca"
  "A forgotten payment, entered late": "Zabudnutá platba, zadaná dodatočne"
  "Amount": "Suma"
  "Before the fix": "Pred opravou"
  "Date": "Dátum"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Od 1. marca sa januárové nájomné započítavalo vždy. Chyba sa týkala len skorších dátumov."
  "Money put into the account": "Peniaze vložené na účet"
  "Nothing had happened yet on this date, so zero is right, before and now.": "K tomuto dátumu sa ešte nič nestalo, takže nula je správne, predtým aj teraz."
  "Now": "Teraz"
  "Rent paid (entered late)": "Zaplatené nájomné (zadané dodatočne)"
  "Sale received": "Prijatá tržba"
  "Show the balance as at": "Zobraziť zostatok k dátumu"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Tento dátum je pred 1. marcom, ktorý bol pôvodne prvým dňom účtu. Manager sa správal, akoby sa tak skoro nemohlo nič stať, a januárové nájomné vynechal."
  "Transaction": "Transakcia"
---
Toto vydanie prináša jednu opravu. Týka sa zriedkavej situácie, keď Manager ukázal zostatok, v ktorom chýbala transakcia, ktorú ste zadali.

## Čo ste mohli vidieť

Povedzme, že prvá transakcia na bankovom účte má dátum 1. marca. Neskôr si spomeniete na platbu nájomného z 10. januára a zadáte ju.

Keď ste si vyžiadali zostatok ku koncu marca, januárová platba v ňom bola. Keď ste si vyžiadali zostatok ku koncu januára, Manager ukázal nulu, akoby platba neexistovala.

| Zostatok k dátumu | Pred opravou | Teraz |
|---|---|---|
| 31. marca | Zahŕňa januárovú platbu | Zahŕňa januárovú platbu |
| 31. januára | Nula | Zahŕňa januárovú platbu |

Vyberte si dátum a porovnajte:

<div data-widget="early-balance"></div>

Rovnako mohol byť nepresný aj výkaz za určité obdobie, ak sa toto obdobie začínalo v tom skorom úseku.

## Koho sa to mohlo týkať

Iba vás, ak ste zadali niečo s dátumom *pred* najstaršou transakciou, ktorá už na danom účte bola, a potom ste sa pozreli na dátum medzi nimi. Najčastejšie sa to stáva, keď s Managerom začínate a históriu zadávate na preskáčku, alebo keď opravujete niečo z obdobia pred začiatkom vášho účtovníctva.

Netýkalo sa to len bankových účtov. To isté sa mohlo stať pri ktoromkoľvek účte a tiež pri zostatkoch zamestnancov, dlhodobého majetku a skladových položiek.

## Vaše údaje boli po celý čas v bezpečí

Nič sa nestratilo ani neuložilo nesprávne. Transakcia sa uložila presne tak, ako ste ju zadali. Manager si vedie priebežné súčty, aby sa zostatky zobrazili okamžite, a jeden z týchto súčtov pri skorých dátumoch nový záznam prehliadol.

## Čo sa zmenilo

Manager teraz spätne datovaný záznam započíta ku každému dátumu odo dňa, ktorým je datovaný, a to ihneď. Po aktualizácii nemusíte robiť nič.
