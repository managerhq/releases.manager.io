---
title: "Veiliger aanmeldings, en besige programme vertraag Manager minder"
description: "Wanneer jy uitteken of jou wagwoord verander, geld dit nou vir elke toestel waarop jy ingeteken is. En wanneer 'n ander program Manager met versoeke oorstroom, wag daardie versoeke nou hul beurt af, sodat die mense wat Manager gebruik minder opgehou word."
strings:
  "A copy of the laptop's login": "'n Kopie van die skootrekenaar se aanmelding"
  "Before": "Voorheen"
  "Change password on the office computer": "Verander wagwoord op die kantoorrekenaar"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Elke toestel moet weer met die nuwe wagwoord inteken. Voorheen is 'n toestel wat reeds ingeteken was, glad nie deur die terugstelling geraak nie."
  "Laptop": "Skootrekenaar"
  "Log out on the laptop": "Teken uit op die skootrekenaar"
  "Logged in": "Ingeteken"
  "Logged out": "Uitgeteken"
  "Now": "Nou"
  "Office computer": "Kantoorrekenaar"
  "Phone": "Foon"
  "Pick one of the three to see what happens to each device.": "Kies een van die drie om te sien wat met elke toestel gebeur."
  "Refused": "Geweier"
  "Reset a forgotten password": "Stel 'n vergete wagwoord terug"
  "Start again": "Begin weer"
  "Still works": "Werk nog"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Die skootrekenaar word in elk geval uitgeteken, en jou ander toestelle word met rus gelaat. Die verskil is agter die skerms: voorheen het die skootrekenaar net sy aanmelding vergeet, en 'n kopie van daardie aanmelding sou steeds aanvaar gewees het. Nou word die aanmelding self gekanselleer."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Die kantoorrekenaar, waar jy die verandering gemaak het, bly ingeteken. Die skootrekenaar en die foon moet weer met die nuwe wagwoord inteken. Voorheen het hulle eenvoudig aangegaan."
  "What do you do?": "Wat doen jy?"
  "You are logged in on three devices": "Jy is op drie toestelle ingeteken"
labels:
  "Logout": "Teken uit"
sourceHash: "3e71089c334a"
---
Drie verbeterings vir besighede wat Manager aanlyn gebruik: die wolk-uitgawe en die bediener-uitgawe. Twee maak jou aanmelding veiliger. Een sorg dat mense minder opgehou word terwyl ander programme druk met Manager besig is.

## As jy jou wagwoord verander, word jou ander toestelle uitgeteken

Die gewone rede om 'n wagwoord te verander, is die vrees dat iemand anders dit ken. Tot nou toe het so 'n verandering niks gedoen aan iemand wat reeds ingeteken was nie. Hulle het eenvoudig ingeteken gebly.

Vanaf hierdie weergawe:

- **Verander jou wagwoord**, en jy word oral elders uitgeteken. Die toestel waarop jy die verandering gemaak het, bly ingeteken.
- **Stel 'n vergete wagwoord terug**, en jy word oral uitgeteken. Jy teken weer in met die nuwe wagwoord.

Probeer dit:

<div data-widget="sessions"></div>

| Jy doen dit | Ander toestelle voorheen | Ander toestelle nou |
|---|---|---|
| Verander jou wagwoord | Bly ingeteken | Uitgeteken |
| Stel 'n vergete wagwoord terug | Bly ingeteken | Uitgeteken |

::: action
Daar is niks om op te stel nie. Verwag net dat jy weer op jou ander toestelle moet inteken nadat jy jou wagwoord verander het.
:::

## Uitteken teken jou werklik uit

`Logout` kanselleer nou jou aanmelding in Manager self, nie net in die blaaier wat jy gebruik nie.

Voorheen het die blaaier vergeet dat jy ingeteken was, maar Manager sou daardie selfde aanmelding steeds aanvaar het as iemand dit reggekry het om dit te kopieer. Dit het moeite en kwade bedoelings gevra, maar op 'n gedeelde of geleende rekenaar is dit presies wat jy wil uitsluit. Nou is dit uitgesluit: sodra jy uitteken, is daardie aanmelding oral verby.

## Besige programme vertraag Manager minder

Baie besighede koppel ander sagteware aan Manager: 'n webwinkel wat fakture skep, 'n skrip wat oornag banktransaksies invoer. Sulke programme kan versoeke baie vinniger stuur as wat 'n mens kan klik.

Twee dinge het verander sodat mense wat in Manager werk dit minder voel:

- **Versoeke van programme wag hul beurt af.** Wanneer 'n program meer stuur as wat die bediener op een slag kan hanteer, wag die ekstra versoeke in 'n kort tou. Die program kry bloot sy antwoorde 'n bietjie later. Mense wat Manager in 'n blaaier gebruik, wag nie in daardie tou nie.
- **Programme word vinniger herken.** Om 'n wagwoord na te gaan is doelbewus stadig, om enigiemand wat dit probeer raai, te vertraag. Voorheen moes 'n program met elke enkele versoek deur daardie kontrole gaan. Nou onthou Manager 'n program wat reeds ingelaat is, sodat die kontrole net een keer gedoen word. Verkeerde wagwoorde word steeds elke keer volledig nagegaan.

**Hoekom dit saak maak:** 'n oornag-invoer of 'n besige integrasie behoort nooit die rede te wees dat jou skerm stadig voel nie.

::: note Vir ontwikkelaars
Stuur 'n handjievol versoeke op 'n slag, nie honderde nie. As Manager antwoord dat dit te besig is (status ``429``), wag 'n sekonde en stuur die versoek weer. Sien [die API-gids](https://guides.manager.io/admin/api/).
:::
