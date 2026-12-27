---
title: "En reparert virksomhet åpnes med en gang"
navTitle: "Reparert virksomhet åpnes med en gang"
description: "Etter at Manager hadde oppgradert eller reparert en virksomhetsfil, kunne den fortsette å vise den gamle feilen helt til du startet Manager på nytt. Nå åpnes virksomheten uten videre."
sourceHash: "209551868144"
labels:
  "Upgrade": "Oppgradere"
  "Corrupt Database": "Korrupt database"
---
En liten rettelse for et øyeblikk som er stressende nok fra før.

## Hva som skjedde før

En sjelden gang kan ikke Manager åpne en virksomhet slik den er, og tilbyr seg å ordne opp:

- Filen har et gammelt format fra en tidligere generasjon av Manager. Du ser knappen `Upgrade`.
- Filen er skadet, for eksempel etter et diskproblem. Du ser `Corrupt Database` og, der det er mulig, knappen `Repair`.

Du klikket på knappen, Manager gjorde jobben, og så fikk du se det samme feilbildet en gang til. Det så ut som om rettingen hadde mislyktes.

Det hadde den ikke. Virksomheten din var oppgradert eller reparert helt riktig. Manager fortsatte bare å vise det den hadde sett et øyeblikk tidligere, og holdt på med det helt til du lukket programmet og startet det på nytt.

## Hva som skjer nå

Når oppgraderingen eller reparasjonen er ferdig, ser Manager på filen med friske øyne. Virksomheten åpnes med en gang.

**Hvorfor dette er viktig:** Når en reparasjon ser ut til å mislykkes, prøver folk en gang til, eller henter fram en gammel sikkerhetskopi de ikke trengte. Nå stemmer det du ser, med det som faktisk skjedde.

Ingenting endres for en virksomhet som åpnes normalt, og det gjør nesten alle, nesten alltid. En reparasjon bør fortsatt være siste utvei og ikke planen din: Veiledningen om [sikkerhetskopier](https://guides.manager.io/admin/backup/) viser hvordan du sikrer deg.
