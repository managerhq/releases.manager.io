---
title: "Lietotāju atļaujas tagad tiek ievērotas vairāk vietās"
description: "Drošības atjauninājums uzņēmumiem, kuros ir vairāk nekā viens lietotājs. Vairākās vietās Manager paļāvās uz to, ka nepiedāvā lietotājam to, ko viņš nedrīkst darīt. Tagad tas jūsu noteiktos ierobežojumus pārbauda vēlreiz, kad pieprasījums pienāk."
labels:
  "Delete": "Dzēst"
  "Users": "Lietotāji"
sourceHash: "097f54acedef"
---
Ja Manager lietojat kopā ar darbiniekiem vai grāmatvedi, jūs izlemjat, ko katrs drīkst redzēt un darīt. Šis laidiens aizver vairākus robus, kur šie ierobežojumi bija spēkā ekrānos, kurus cilvēki parasti lieto, bet ne pret pieprasījumu, kas nosūtīts tieši uz Manager.

Pēc atjaunināšanas nekas neizskatās citādi, un neviens nezaudē piekļuvi, kas viņam bija piešķirta.

::: action
Ja lietojat servera versiju un jums ir lietotāji ar ierobežotu piekļuvi, atjauniniet uz šo versiju. Mākoņa versija jau ir atjaunināta. Darbvirsmas versijā ir viens lietotājs, un to tas neskar.
:::

## Kas tika pastiprināts

Ja lietotājs kaut ko nedrīkst darīt, Manager to nepiedāvā: cilnes nav vai nav pogas `Delete`. Tas darbojas visiem, kas Manager lieto ierastajā veidā.

Taču apņēmīgam cilvēkam ar zināmām tehniskām prasmēm pogas nav obligāti jāizmanto. Viņš varēja nosūtīt Manager pieprasījumu, kuru tas viņam nekad nebija piedāvājis. Vairākās vietās Manager paļāvās uz to, ka pogas nav, un nepārjautāja, vai lietotājam tas ir atļauts.

Šajās vietās tas tagad pārjautā. Iztēlojieties, ka biļeti pārbauda ne tikai kasē, bet arī pie ieejas.

## Kas tagad tiek pārbaudīts

- **Dzēšana.** Dzēst var tikai lietotāji, kuriem to esat atļāvis. Tas attiecas uz atsevišķiem ierakstiem, vairāku ierakstu dzēšanu vienlaikus un pielikumu noņemšanu.
- **Izveide.** Lietotājs, kurš drīkst rediģēt esošos ierakstus, bet ne veidot jaunus, nevar izveidot ierakstu pa sētas durvīm.
- **Katrs savā lauciņā.** Atļauju vienam ierakstu veidam nevar izmantot, lai mainītu citu veidu. Lietotājs, kurš drīkst rediģēt tikai pārdošanas rēķinus, caur rēķina ekrānu nevar piekļūt klientiem, iestatījumiem vai kam citam.
- **Skatīšana.** Ekrāns, kuru lietotājs nedrīkst skatīt, tagad tiek atteikts arī tad, ja tiek pieprasīta tikai tā daļa, piemēram, lapas daļas, kuras Manager ielādē atsevišķi.
- **Pareizais uzņēmums.** Lietotājs var strādāt tikai tajos uzņēmumos, kurus esat viņam piešķīris.

Tie paši noteikumi attiecas uz piekļuves marķieriem, kurus izmanto citas programmas.

## Vai jums kaut kas jādara?

Gandrīz visiem: atjauniniet, un tas ir viss.

Tomēr šis ir labs brīdis atvērt cilni `Users` un pārskatīt, kurš ko drīkst darīt. Rokasgrāmata par [lietotājiem un atļaujām](https://guides.manager.io/admin/users-and-permissions/) izved cauri visām iespējām.

::: note Izstrādātājiem
Programma, kas pieslēdzas Manager ar piekļuves marķieri, turpina darboties, kamēr tā paliek šī marķiera atļauju robežās. Ja pēc šī atjauninājuma tā pārstāj darboties, tā veidoja vai dzēsa ierakstus, lai gan šāda atļauja tai nebija piešķirta. Piešķiriet marķierim nepieciešamo atļauju. Skatiet [API rokasgrāmatu](https://guides.manager.io/admin/api/).
:::
