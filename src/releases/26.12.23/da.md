---
title: "En repareret virksomhed åbner med det samme"
navTitle: "Repareret virksomhed åbner straks"
description: "Når Manager havde opgraderet eller repareret en virksomhedsfil, kunne den blive ved med at vise den gamle fejl, indtil du genstartede den. Nu åbner virksomheden bare."
sourceHash: "209551868144"
labels:
  "Upgrade": "Opgradere"
  "Corrupt Database": "Ødelagt database"
---
En lille rettelse til et øjeblik, der er stressende nok i forvejen.

## Hvad der skete før

En sjælden gang kan Manager ikke åbne en virksomhed, som den er, og tilbyder at ordne det:

- Filen er i et gammelt format fra en tidligere generation af Manager. Du ser knappen `Upgrade`.
- Filen er beskadiget, for eksempel efter et problem med disken. Du ser `Corrupt Database` og, hvor det er muligt, knappen `Repair`.

Du klikkede på knappen, Manager gjorde arbejdet og viste dig så det samme fejlskærmbillede igen. Det så ud, som om rettelsen var mislykkedes.

Det var den ikke. Din virksomhed var blevet opgraderet eller repareret korrekt. Manager blev bare ved med at vise det, den havde set et øjeblik tidligere, og det fortsatte, indtil du lukkede og genstartede den.

## Hvad der sker nu

Når opgraderingen eller reparationen er færdig, ser Manager på filen med friske øjne. Virksomheden åbner med det samme.

**Hvorfor det betyder noget:** Når en reparation ser ud til at mislykkes, prøver folk igen eller griber til en gammel backup, de slet ikke havde brug for. Nu svarer det, du ser, til det, der faktisk skete.

Intet ændrer sig for en virksomhed, der åbner normalt, og det gør næsten alle, næsten altid. En reparation bør stadig være din sidste udvej og ikke din plan: Guiden til [backup](https://guides.manager.io/admin/backup/) viser, hvordan du sikrer dig.
