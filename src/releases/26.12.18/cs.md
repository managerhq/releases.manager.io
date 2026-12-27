---
title: "Zpětně datované záznamy se teď projeví ke každému datu"
navTitle: "Zpětně datované záznamy ke každému datu"
description: "Pokud jste zadali transakci s dřívějším datem, než mělo cokoli, co už na účtu bylo, mohla v zůstatcích k datům mezi tím chybět. Teď jsou zůstatky správně ke každému datu."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. března"
  "10 January": "10. ledna"
  "15 March": "15. března"
  "28 February": "28. února"
  "31 December": "31. prosince"
  "31 January": "31. ledna"
  "31 March": "31. března"
  "A forgotten payment, entered late": "Zapomenutá platba, zadaná dodatečně"
  "Amount": "Částka"
  "Before the fix": "Před opravou"
  "Date": "Datum"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Od 1. března dál se lednový nájem započítával vždy. Týkalo se to jen dřívějších dat."
  "Money put into the account": "Peníze vložené na účet"
  "Nothing had happened yet on this date, so zero is right, before and now.": "K tomuto datu se ještě nic nestalo, takže nula je správně, dříve i nyní."
  "Now": "Nyní"
  "Rent paid (entered late)": "Zaplacený nájem (zadáno dodatečně)"
  "Sale received": "Přijatá tržba"
  "Show the balance as at": "Zobrazit zůstatek ke dni"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Toto datum je před 1. březnem, který býval prvním dnem účtu. Manager se choval, jako by se tak brzy nemohlo nic stát, a lednový nájem vynechal."
  "Transaction": "Transakce"
---
V tomto vydání je jedna oprava. Týká se vzácné situace, kdy Manager ukázal zůstatek, ve kterém chyběla transakce, kterou jste zadali.

## Co jste mohli vidět

Řekněme, že první transakce na bankovním účtu má datum 1. března. Později si vzpomenete na platbu nájmu z 10. ledna a zadáte ji.

Když jste si nechali zobrazit zůstatek ke konci března, lednová platba v něm byla. Když jste si nechali zobrazit zůstatek ke konci ledna, Manager ukázal nulu, jako by platba neexistovala.

| Zůstatek ke dni | Před opravou | Nyní |
|---|---|---|
| 31. března | Zahrnuje lednovou platbu | Zahrnuje lednovou platbu |
| 31. ledna | Nula | Zahrnuje lednovou platbu |

Vyberte datum a porovnejte:

<div data-widget="early-balance"></div>

Stejně tak mohla být nepřesná zpráva za určité období, pokud toto období začínalo v onom raném úseku.

## Koho se to mohlo týkat

Jen pokud jste zadali něco s datem *před* nejstarší transakcí, která už na daném účtu byla, a pak jste se podívali na datum mezi tím. To se stává hlavně tehdy, když s Managerem začínáte a zadáváte svou historii na přeskáčku, nebo když opravujete něco z doby před začátkem svého účetnictví.

Netýkalo se to jen bankovních účtů. Totéž se mohlo stát u kteréhokoli účtu a také u zůstatků zaměstnanců, dlouhodobého majetku a skladových položek.

## Vaše data byla po celou dobu v bezpečí

Nic se neztratilo ani neuložilo špatně. Transakce byla uložena přesně tak, jak jste ji zadali. Manager si vede průběžné součty, aby se zůstatky zobrazovaly okamžitě, a jeden z těchto součtů nový záznam u raných dat přehlédl.

## Co se změnilo

Manager teď zpětně datovaný záznam započítá ke každému datu ode dne, na který je datován, a to hned. Po aktualizaci nemusíte nic dělat.
