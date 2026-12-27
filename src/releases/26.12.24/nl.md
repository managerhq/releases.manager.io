---
title: "Gebruikersrechten zijn nu waterdicht"
navTitle: "Waterdichte gebruikersrechten"
description: "Een beveiligingsupdate voor bedrijven met meer dan één gebruiker. De grenzen die je voor elke gebruiker instelt, worden nu elke keer dubbel gecontroleerd, hoe een verzoek Manager ook bereikt."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Verwijderen"
  "Users": "Gebruikers"
---
Als je Manager deelt met medewerkers of een boekhouder, bepaal jij wat ieder mag zien en doen. Deze versie zorgt ervoor dat die grenzen in elke situatie standhouden, en niet alleen op de schermen die mensen normaal gebruiken.

Na het bijwerken ziet er niets anders uit, en niemand verliest toegang die hij of zij had gekregen.

::: action
Gebruik je de servereditie en heb je gebruikers met beperkte toegang, werk dan bij naar deze versie. De cloudeditie is al bijgewerkt. De desktopeditie heeft één gebruiker en heeft hier geen last van.
:::

## Wat er is aangescherpt

Als een gebruiker iets niet mag, biedt Manager het niet aan: het tabblad ontbreekt, of de knop `Delete` is er niet. Dat werkt voor iedereen die Manager op de gewone manier gebruikt.

Maar een vastberaden persoon met wat technische kennis hoeft de knoppen niet te gebruiken. Zo iemand kon Manager een verzoek sturen dat nooit was aangeboden. Op een aantal plaatsen vertrouwde Manager op de ontbrekende knop en vroeg het niet nog eens na of de gebruiker het wel mocht.

Nu vraagt het dat altijd na. Zie het als het controleren van het kaartje bij de ingang én aan de kassa.

## Wat nu elke keer wordt gecontroleerd

- **Verwijderen.** Alleen gebruikers die van jou mogen verwijderen, kunnen verwijderen. Dat geldt voor losse records, voor het verwijderen van meerdere tegelijk en voor het weghalen van bijlagen.
- **Aanmaken.** Een gebruiker die bestaande records mag bewerken, maar geen nieuwe mag aanmaken, kan niet via een achterdeur toch een record aanmaken.
- **Binnen de lijntjes blijven.** Een recht voor één soort record kan niet worden gebruikt om een andere soort te wijzigen. Een gebruiker die alleen verkoopfacturen mag bewerken, komt via het factuurscherm niet bij klanten, instellingen of iets anders.
- **Bekijken.** Schermen die een gebruiker niet mag bekijken, worden in elke vorm geweigerd, ook de onderdelen van een pagina die Manager apart laadt.
- **Het juiste bedrijf.** Een gebruiker kan alleen werken in de bedrijven die je aan hem of haar hebt toegewezen.

Dezelfde regels gelden voor toegangstokens die door andere programma's worden gebruikt.

## Moet je iets doen?

Voor bijna iedereen: bijwerken, en dat is alles.

Het is wel een goed moment om `Users` te openen en na te lopen wie wat mag. De handleiding over [gebruikers en rechten](https://guides.manager.io/admin/users-and-permissions/) neemt de mogelijkheden met je door.

::: note Voor ontwikkelaars
Een programma dat met een toegangstoken verbinding maakt met Manager, blijft werken zolang het binnen de rechten van dat token blijft. Stopt het na deze update, dan maakte of verwijderde het records zonder dat het daar het recht voor had gekregen. Geef het token het recht dat het nodig heeft. Zie [de API-handleiding](https://guides.manager.io/admin/api/).
:::
