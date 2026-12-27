---
title: "Brukertillatelsene håndheves nå flere steder"
description: "En sikkerhetsoppdatering for virksomheter med mer enn én bruker. Flere steder stolte Manager på at en bruker ikke fikk tilbud om det vedkommende ikke har lov til. Nå sjekker den grensene du har satt, på nytt når forespørselen kommer inn."
labels:
  "Delete": "Slett"
  "Users": "Brukere"
sourceHash: "097f54acedef"
---
Hvis du deler Manager med ansatte eller en regnskapsfører, bestemmer du hva hver enkelt får se og gjøre. Denne versjonen tetter flere hull der disse grensene holdt på de skjermbildene folk vanligvis bruker, men ikke mot en forespørsel sendt direkte til Manager.

Ingenting ser annerledes ut etter oppdateringen, og ingen mister tilgang de har fått.

::: action
Hvis du kjører serverutgaven og har brukere med begrenset tilgang, bør du oppdatere til denne versjonen. Skyutgaven er allerede oppdatert. Skrivebordsutgaven har én bruker og er ikke berørt.
:::

## Hva som er strammet inn

Når en bruker ikke har lov til å gjøre noe, tilbyr ikke Manager det: Fanen mangler, eller knappen `Delete` er ikke der. Det fungerer for alle som bruker Manager på vanlig måte.

Men en målbevisst person med litt teknisk innsikt trenger ikke å bruke knappene. Vedkommende kunne sende Manager en forespørsel som aldri var blitt tilbudt. Flere steder stolte Manager på at knappen manglet, og spurte ikke på nytt om brukeren hadde lov.

På disse stedene spør den nå. Tenk på det som å sjekke billetten både i billettluken og ved inngangen.

## Hva som nå sjekkes

- **Sletting.** Bare brukere du har gitt lov til å slette, kan slette. Det gjelder enkeltposter, sletting av flere på én gang og fjerning av vedlegg.
- **Oppretting.** En bruker som får redigere eksisterende poster, men ikke opprette nye, kan ikke opprette en post via en bakdør.
- **Å holde seg til sitt.** Tillatelse for én type post kan ikke brukes til å endre en annen type. En bruker som bare får redigere fakturaer, kommer ikke til kunder, innstillinger eller noe annet gjennom fakturaskjermbildet.
- **Visning.** Et skjermbilde en bruker ikke får se, blir nå også avvist når det bare bes om en del av det, for eksempel de delene av en side som Manager laster inn for seg.
- **Riktig virksomhet.** En bruker kan bare arbeide i de virksomhetene du har tildelt vedkommende.

De samme reglene gjelder for tilgangstoken som brukes av andre programmer.

## Trenger du å gjøre noe?

For nesten alle: Oppdater, og det er alt.

Det er likevel et godt tidspunkt for å åpne `Users` og se over hvem som kan gjøre hva. Veiledningen om [brukere og tillatelser](https://guides.manager.io/admin/users-and-permissions/) går gjennom mulighetene.

::: note For utviklere
Et program som kobler seg til Manager med et tilgangstoken, fortsetter å virke så lenge det holder seg innenfor tillatelsene til dette tokenet. Hvis det stopper etter denne oppdateringen, opprettet eller slettet det poster uten å ha fått den tillatelsen. Gi tokenet den tillatelsen det trenger. Se [API-veiledningen](https://guides.manager.io/admin/api/).
:::
