---
title: "Ett reparerat företag öppnas direkt"
navTitle: "Reparerat företag öppnas direkt"
description: "När Manager hade uppgraderat eller reparerat en företagsfil kunde det fortsätta visa det gamla felet tills du startade om programmet. Nu öppnas företaget helt enkelt."
sourceHash: "209551868144"
labels:
  "Upgrade": "Uppgradera"
  "Corrupt Database": "Korrupt databas"
---
En liten rättelse för en stund som är stressig nog ändå.

## Vad som hände förut

Någon enstaka gång kan Manager inte öppna ett företag som det är, och erbjuder sig att åtgärda det:

- Filen har ett gammalt format från en tidigare generation av Manager. Du ser knappen `Upgrade`.
- Filen är skadad, till exempel efter ett diskproblem. Du ser `Corrupt Database` och, när det är möjligt, knappen `Repair`.

Du klickade på knappen, Manager gjorde jobbet och visade sedan samma felskärm igen. Det såg ut som om åtgärden hade misslyckats.

Det hade den inte. Ditt företag hade uppgraderats eller reparerats på rätt sätt. Manager fortsatte bara att visa det som det hade sett en stund tidigare, och gjorde så tills du stängde programmet och startade om det.

## Vad som händer nu

När uppgraderingen eller reparationen är klar tittar Manager på filen på nytt. Företaget öppnas direkt.

**Varför det spelar roll:** när en reparation ser ut att misslyckas försöker man igen, eller tar fram en gammal säkerhetskopia som man inte behövde. Nu stämmer det du ser med det som faktiskt hände.

Ingenting ändras för ett företag som öppnas normalt, och det gör nästan alla, nästan jämt. En reparation ska fortfarande vara din sista utväg och inte din plan: guiden om [säkerhetskopior](https://guides.manager.io/admin/backup/) visar hur du håller ryggen fri.
