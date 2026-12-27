---
title: "Gebruikerstoestemmings word nou op meer plekke afgedwing"
description: "'n Sekuriteitsopdatering vir besighede met meer as een gebruiker. Op verskeie plekke het Manager daarop staatgemaak dat dit nie aan 'n gebruiker aanbied wat hulle nie mag doen nie. Dit gaan nou die perke wat jy gestel het weer na wanneer die versoek aankom."
labels:
  "Delete": "Skrap"
  "Users": "Gebruikers"
sourceHash: "097f54acedef"
---
As jy Manager met personeel of 'n rekenmeester deel, besluit jy wat elke persoon mag sien en doen. Hierdie vrystelling sluit verskeie gapings waar daardie perke gehou het op die skerms wat mense gewoonlik gebruik, maar nie teen 'n versoek wat direk na Manager gestuur is nie.

Niks lyk anders nadat jy opdateer nie, en niemand verloor toegang wat aan hulle gegee is nie.

::: action
As jy die bediener-uitgawe gebruik en gebruikers met beperkte toegang het, dateer op na hierdie weergawe. Die wolk-uitgawe is reeds op datum. Die desktop-uitgawe het een gebruiker en word nie geraak nie.
:::

## Wat verskerp is

Wanneer 'n gebruiker iets nie mag doen nie, bied Manager dit nie aan nie: die oortjie ontbreek, of die `Delete`-knoppie is nie daar nie. Dit werk vir almal wat Manager op die gewone manier gebruik.

Maar 'n vasberade persoon met 'n bietjie tegniese vaardigheid hoef nie die knoppies te gebruik nie. Hulle kon vir Manager 'n versoek stuur wat nooit aan hulle aangebied is nie. Op verskeie plekke het Manager op die ontbrekende knoppie staatgemaak en nie weer gevra of die gebruiker dit mag doen nie.

Op daardie plekke vra dit nou. Dink daaraan as die kaartjie wat by die deur sowel as by die kaartjieskantoor nagegaan word.

## Wat nou nagegaan word

- **Skrap.** Slegs gebruikers wat jy toegelaat het om te skrap, kan skrap. Dit dek enkele rekords, die skrap van verskeie tegelyk, en die verwydering van aanhangsels.
- **Skep.** 'n Gebruiker wat bestaande rekords mag wysig, maar nie nuwes mag skep nie, kan nie deur 'n agterdeur 'n rekord skep nie.
- **Elkeen by sy eie werk.** Toestemming vir een soort rekord kan nie gebruik word om 'n ander soort te verander nie. 'n Gebruiker wat net fakture mag wysig, kan nie deur die faktuurskerm by kliënte, verstellings of enigiets anders uitkom nie.
- **Bekyk.** 'n Skerm wat 'n gebruiker nie mag bekyk nie, word nou ook geweier wanneer net 'n deel daarvan aangevra word, soos die dele van 'n bladsy wat Manager afsonderlik laai.
- **Die regte besigheid.** 'n Gebruiker kan net werk in die besighede wat jy aan hulle toegewys het.

Dieselfde reëls geld vir toegangstekens wat deur ander programme gebruik word.

## Moet jy iets doen?

Vir byna almal: dateer op, en dit is al.

Dit is nietemin 'n goeie oomblik om `Users` oop te maak en na te gaan wie wat kan doen. Die gids oor [gebruikers en toestemmings](https://guides.manager.io/admin/users-and-permissions/) lei jou deur die opsies.

::: note Vir ontwikkelaars
'n Program wat met 'n toegangsteken aan Manager koppel, bly werk solank dit binne die toestemmings van daardie teken bly. As dit ná hierdie opdatering ophou werk, het dit rekords geskep of geskrap sonder dat daardie toestemming daaraan gegee is. Gee die teken die toestemming wat dit nodig het. Sien [die API-gids](https://guides.manager.io/admin/api/).
:::
