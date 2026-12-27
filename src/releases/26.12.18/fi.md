---
title: "Takautuvasti kirjatut tapahtumat näkyvät nyt joka päivämäärällä"
navTitle: "Takautuvat kirjaukset joka päivämäärällä"
description: "Jos kirjasit tapahtuman, jonka päivämäärä oli aikaisempi kuin mikään tilillä jo oleva, se saattoi puuttua väliin jäävien päivämäärien saldoista. Nyt saldot ovat oikein joka päivämäärällä."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. maaliskuuta"
  "10 January": "10. tammikuuta"
  "15 March": "15. maaliskuuta"
  "28 February": "28. helmikuuta"
  "31 December": "31. joulukuuta"
  "31 January": "31. tammikuuta"
  "31 March": "31. maaliskuuta"
  "A forgotten payment, entered late": "Unohtunut maksu, kirjattu myöhässä"
  "Amount": "Summa"
  "Before the fix": "Ennen korjausta"
  "Date": "Päivämäärä"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Maaliskuun 1. päivästä alkaen tammikuun vuokra laskettiin aina mukaan. Vika koski vain aikaisempia päivämääriä."
  "Money put into the account": "Tilille pantu raha"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Tänä päivänä mitään ei ollut vielä tapahtunut, joten nolla on oikein sekä ennen että nyt."
  "Now": "Nyt"
  "Rent paid (entered late)": "Maksettu vuokra (kirjattu myöhässä)"
  "Sale received": "Saatu myyntitulo"
  "Show the balance as at": "Näytä saldo päivämäärällä"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Tämä päivämäärä on ennen 1. maaliskuuta, joka oli aiemmin tilin ensimmäinen päivä. Manager toimi ikään kuin mitään ei olisi voinut tapahtua niin aikaisin ja jätti tammikuun vuokran pois."
  "Transaction": "Tapahtuma"
---
Tässä julkaisussa on yksi korjaus. Se koskee harvinaista tilannetta, jossa Manager näytti saldon, josta puuttui kirjaamasi tapahtuma.

## Mitä olet ehkä nähnyt

Oletetaan, että pankkitilin ensimmäinen tapahtuma on päivätty 1. maaliskuuta. Myöhemmin muistat 10. tammikuuta maksetun vuokran ja kirjaat sen.

Kun kysyit saldoa maaliskuun lopussa, tammikuun maksu oli mukana. Kun kysyit saldoa tammikuun lopussa, Manager näytti nollaa, ikään kuin maksua ei olisi ollut olemassakaan.

| Saldo päivämäärällä | Ennen korjausta | Nyt |
|---|---|---|
| 31. maaliskuuta | Sisältää tammikuun maksun | Sisältää tammikuun maksun |
| 31. tammikuuta | Nolla | Sisältää tammikuun maksun |

Valitse päivämäärä ja vertaa:

<div data-widget="early-balance"></div>

Jakson raportti saattoi olla samalla tavalla pielessä, kun jakso alkoi tuolla varhaisella aikavälillä.

## Ketä tämä saattoi koskea

Vain sinua, jos kirjasit jotakin, jonka päivämäärä oli *ennen* tilin siihen asti varhaisinta tapahtumaa, ja katsoit sitten jotakin väliin jäävää päivämäärää. Näin käy useimmiten silloin, kun olet uusi Managerin käyttäjä ja kirjaat historiaasi sekalaisessa järjestyksessä, tai kun korjaat jotakin ajalta ennen kirjanpitosi alkua.

Ongelma ei rajoittunut pankkitileihin. Sama saattoi tapahtua millä tahansa tilillä sekä työntekijöiden, käyttöomaisuuden ja varastonimikkeiden saldoissa.

## Tietosi olivat koko ajan turvassa

Mitään ei kadonnut eikä tallentunut väärin. Tapahtuma tallennettiin täsmälleen sellaisena kuin sen kirjasit. Manager pitää yllä juoksevia summia, jotta saldot näkyvät heti, ja yksi näistä summista jätti uuden kirjauksen huomiotta varhaisilla päivämäärillä.

## Mikä muuttui

Manager laskee takautuvasti kirjatun tapahtuman nyt heti mukaan jokaisella päivämäärällä sen omasta päivämäärästä alkaen. Sinun ei tarvitse tehdä mitään päivityksen jälkeen.
