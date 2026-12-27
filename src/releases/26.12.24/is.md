---
title: "Aðgangsheimildum notenda er nú framfylgt á fleiri stöðum"
description: "Öryggisuppfærsla fyrir fyrirtæki með fleiri en einn notanda. Á nokkrum stöðum treysti Manager á að bjóða notanda ekki það sem hann má ekki gera. Nú athugar Manager mörkin sem þú settir aftur þegar beiðnin berst."
labels:
  "Delete": "Eyða"
  "Users": "Notendur"
sourceHash: "097f54acedef"
---
Ef þú deilir Manager með starfsfólki eða bókara ákveður þú hvað hver og einn má sjá og gera. Þessi útgáfa lokar nokkrum glufum þar sem þau mörk héldu á þeim skjám sem fólk notar venjulega, en ekki gagnvart beiðni sem send var beint til Manager.

Ekkert lítur öðruvísi út eftir uppfærsluna og enginn missir aðgang sem honum var veittur.

::: action
Ef þú keyrir þjónustuútgáfuna og ert með notendur með takmarkaðan aðgang skaltu uppfæra í þessa útgáfu. Skýjaútgáfan er þegar uppfærð. Skrifborðsútgáfan er með einn notanda og þetta snertir hana ekki.
:::

## Hvað var hert

Þegar notandi má ekki gera eitthvað býður Manager ekki upp á það: flipann vantar eða hnappurinn `Delete` er ekki til staðar. Það dugar fyrir alla sem nota Manager á venjulegan hátt.

En einbeitt manneskja með einhverja tækniþekkingu þarf ekki að nota hnappana. Hún gat sent Manager beiðni sem henni var aldrei boðið upp á. Á nokkrum stöðum treysti Manager á að hnappinn vantaði og spurði ekki aftur hvort notandinn hefði leyfi.

Á þeim stöðum er nú spurt. Hugsaðu þér að miðinn sé skoðaður við dyrnar líka, ekki bara í miðasölunni.

## Hvað er nú athugað

- **Eyðing.** Aðeins notendur sem þú hefur leyft að eyða geta eytt. Þetta nær til stakra skráninga, eyðingar á mörgum í einu og þess að fjarlægja viðhengi.
- **Stofnun.** Notandi sem má breyta skráningum sem fyrir eru, en ekki stofna nýjar, getur ekki stofnað skráningu bakdyramegin.
- **Hver á sínu sviði.** Heimild fyrir eina tegund skráninga er ekki hægt að nota til að breyta annarri tegund. Notandi sem má aðeins breyta sölureikningum kemst ekki í viðskiptamenn, stillingar eða neitt annað í gegnum reikningsskjáinn.
- **Skoðun.** Skjá sem notandi má ekki skoða er nú einnig hafnað þegar aðeins er beðið um hluta hans, til dæmis þá hluta síðu sem Manager sækir sérstaklega.
- **Rétta fyrirtækið.** Notandi getur aðeins unnið í þeim fyrirtækjum sem þú hefur úthlutað honum.

Sömu reglur gilda um aðgangslykla sem önnur forrit nota.

## Þarftu að gera eitthvað?

Fyrir nær alla: uppfærðu, og þá er það komið.

Þetta er samt gott tilefni til að opna `Users` og fara yfir hver má gera hvað. Leiðbeiningarnar um [notendur og aðgangsheimildir](https://guides.manager.io/admin/users-and-permissions/) leiða þig í gegnum valkostina.

::: note Fyrir forritara
Forrit sem tengist Manager með aðgangslykli virkar áfram svo lengi sem það heldur sig innan heimilda lykilsins. Ef það hættir að virka eftir þessa uppfærslu var það að stofna eða eyða skráningum án þess að hafa fengið heimild til þess. Veittu lyklinum þá heimild sem hann þarf. Sjá [leiðbeiningarnar um API](https://guides.manager.io/admin/api/).
:::
