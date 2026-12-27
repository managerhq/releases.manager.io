---
title: "Boekingen met een vroegere datum tellen nu op elke datum mee"
navTitle: "Vroegere boekingen tellen altijd mee"
description: "Als je een transactie invoerde met een datum vóór alles wat al op een rekening stond, kon die ontbreken in het saldo op de datums daartussen. Het saldo klopt nu op elke datum."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 maart"
  "10 January": "10 januari"
  "15 March": "15 maart"
  "28 February": "28 februari"
  "31 December": "31 december"
  "31 January": "31 januari"
  "31 March": "31 maart"
  "A forgotten payment, entered late": "Een vergeten betaling, achteraf ingevoerd"
  "Amount": "Bedrag"
  "Before the fix": "Vóór de oplossing"
  "Date": "Datum"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Vanaf 1 maart werd de huur van januari altijd meegeteld. Alleen eerdere datums werden geraakt."
  "Money put into the account": "Geld op de rekening gezet"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Op deze datum was er nog niets gebeurd, dus nul is juist, vroeger en nu."
  "Now": "Nu"
  "Rent paid (entered late)": "Huur betaald (achteraf ingevoerd)"
  "Sale received": "Verkoop ontvangen"
  "Show the balance as at": "Toon het saldo per"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Deze datum ligt vóór 1 maart, wat vroeger de eerste dag van de rekening was. Manager deed alsof er zo vroeg niets gebeurd kon zijn en liet de huur van januari weg."
  "Transaction": "Transactie"
---
Eén oplossing in deze versie, voor een zeldzame situatie waarin Manager een saldo liet zien waarin een transactie ontbrak die je wel had ingevoerd.

## Wat je gezien kunt hebben

Stel dat de eerste transactie op een bankrekening als datum 1 maart heeft. Later schiet je een huurbetaling van 10 januari te binnen en je voert die in.

Vroeg je het saldo van eind maart op, dan zat de betaling van januari erin. Vroeg je het saldo van eind januari op, dan liet Manager nul zien, alsof de betaling niet bestond.

| Saldo per | Vóór de oplossing | Nu |
|---|---|---|
| 31 maart | Inclusief de betaling van januari | Inclusief de betaling van januari |
| 31 januari | Nul | Inclusief de betaling van januari |

Kies een datum en vergelijk:

<div data-widget="early-balance"></div>

Een rapport over een periode kon er op dezelfde manier naast zitten, als de periode in dat vroege stuk begon.

## Wie hiermee te maken kon krijgen

Alleen wie iets invoerde met een datum *vóór* de vroegste transactie die al op die rekening stond, en daarna naar een datum daartussen keek. Dat gebeurt vooral als je net met Manager begint en je historie door elkaar invoert, of als je iets corrigeert van voordat je boekhouding begon.

Het bleef niet beperkt tot bankrekeningen. Hetzelfde kon gebeuren bij elke rekening, en bij de saldi van werknemers, vaste activa en voorraadartikelen.

## Je gegevens waren altijd veilig

Er is niets verloren gegaan of verkeerd opgeslagen. De transactie is precies zo bewaard als je haar had ingevoerd. Manager houdt lopende totalen bij zodat saldi direct verschijnen, en een van die totalen zag de nieuwe boeking over het hoofd voor vroege datums.

## Wat er is veranderd

Manager telt een boeking met een vroegere datum nu meteen mee op elke datum vanaf de dag waarop ze is gedateerd. Na het bijwerken hoef je niets te doen.
