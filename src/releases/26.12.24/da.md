---
title: "Brugerrettigheder håndhæves nu flere steder"
description: "En sikkerhedsopdatering til virksomheder med mere end én bruger. Flere steder stolede Manager på, at den ikke tilbød en bruger det, brugeren ikke må. Nu kontrollerer den de grænser, du har sat, igen, når forespørgslen ankommer."
labels:
  "Delete": "Slet"
  "Users": "Brugere"
sourceHash: "097f54acedef"
---
Hvis du deler Manager med medarbejdere eller en revisor, bestemmer du, hvad hver person må se og gøre. Denne version lukker flere huller, hvor de grænser holdt på de skærmbilleder, folk normalt bruger, men ikke over for en forespørgsel sendt direkte til Manager.

Intet ser anderledes ud, når du har opdateret, og ingen mister en adgang, de har fået.

::: action
Hvis du kører serverudgaven og har brugere med begrænset adgang, så opdater til denne version. Cloud-udgaven er allerede opdateret. Desktopudgaven har én bruger og er ikke berørt.
:::

## Hvad der er strammet op

Når en bruger ikke må gøre noget, tilbyder Manager det ikke: Fanen mangler, eller knappen `Delete` er der ikke. Det virker for alle, der bruger Manager på normal vis.

Men en beslutsom person med lidt teknisk snilde behøver ikke bruge knapperne. Vedkommende kunne sende Manager en forespørgsel, som aldrig var blevet tilbudt. Flere steder stolede Manager på den manglende knap og spurgte ikke igen, om brugeren havde lov.

De steder spørger den nu. Tænk på det som at tjekke billetten ved indgangen og ikke kun i billetlugen.

## Hvad der nu kontrolleres

- **Sletning.** Kun brugere, du har givet lov til at slette, kan slette. Det gælder enkelte poster, sletning af flere på én gang og fjernelse af vedhæftninger.
- **Oprettelse.** En bruger, der må redigere eksisterende poster, men ikke oprette nye, kan ikke oprette en post ad en bagdør.
- **At blive på egen banehalvdel.** Tilladelse til én slags poster kan ikke bruges til at ændre en anden slags. En bruger, der kun må redigere salgsfakturaer, kan ikke nå kunder, indstillinger eller noget andet gennem fakturaskærmbilledet.
- **Visning.** Et skærmbillede, som en bruger ikke må se, afvises nu også, når der kun bedes om en del af det, for eksempel de dele af en side, som Manager indlæser separat.
- **Den rigtige virksomhed.** En bruger kan kun arbejde i de virksomheder, du har tildelt vedkommende.

De samme regler gælder for adgangstokens, der bruges af andre programmer.

## Skal du gøre noget?

For næsten alle: Opdater, og så er det klaret.

Det er alligevel et godt tidspunkt at åbne `Users` og se efter, hvem der kan hvad. Guiden til [brugere og rettigheder](https://guides.manager.io/admin/users-and-permissions/) gennemgår mulighederne.

::: note Til udviklere
Et program, der forbinder til Manager med et adgangstoken, bliver ved med at virke, så længe det holder sig inden for det tokens rettigheder. Hvis det holder op med at virke efter denne opdatering, har det oprettet eller slettet poster uden at have fået den rettighed. Giv tokenet den rettighed, det har brug for. Se [API-guiden](https://guides.manager.io/admin/api/).
:::
