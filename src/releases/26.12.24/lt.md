---
title: "Naudotojų teisių dabar paisoma daugiau vietų"
description: "Saugumo atnaujinimas įmonėms, turinčioms daugiau nei vieną naudotoją. Keliose vietose Manager pasikliaudavo tuo, kad nesiūlo naudotojui to, ko jam daryti neleidžiama. Dabar, gavusi užklausą, ji dar kartą patikrina jūsų nustatytus apribojimus."
labels:
  "Delete": "Panaikinti"
  "Users": "Naudotojai"
sourceHash: "097f54acedef"
---
Jei Manager dalijatės su darbuotojais ar buhalteriu, jūs sprendžiate, ką kiekvienas žmogus gali matyti ir daryti. Ši versija užtaiso kelias spragas, kai tie apribojimai galiojo ekranuose, kuriais žmonės naudojasi įprastai, bet ne tada, kai užklausa siunčiama tiesiai į Manager.

Atnaujinus niekas neatrodo kitaip, ir niekas nepraranda jam suteiktos prieigos.

::: action
Jei naudojate serverio leidimą ir turite naudotojų su ribota prieiga, atnaujinkite į šią versiją. Debesijos leidimas jau atnaujintas. Darbalaukio leidimas turi vieną naudotoją, todėl jam tai neaktualu.
:::

## Kas buvo sugriežtinta

Kai naudotojui kažko daryti neleidžiama, Manager to ir nesiūlo: nėra skirtuko arba nėra mygtuko `Delete`. Visiems, kurie Manager naudojasi įprastai, to pakanka.

Tačiau ryžtingai nusiteikusiam žmogui, turinčiam šiek tiek techninių įgūdžių, mygtukų naudoti nebūtina. Jis galėjo nusiųsti Manager užklausą, kurios programa jam niekada nesiūlė. Keliose vietose Manager pasikliaudavo tuo, kad mygtuko nėra, ir dar kartą nepasitikrindavo, ar naudotojui tai leidžiama.

Tose vietose ji dabar pasitikrina. Įsivaizduokite, kad bilietas tikrinamas ne tik kasoje, bet ir prie durų.

## Kas dabar tikrinama

- **Naikinimas.** Naikinti gali tik tie naudotojai, kuriems leidote naikinti. Tai apima pavienius įrašus, kelių įrašų naikinimą vienu metu ir priedų šalinimą.
- **Kūrimas.** Naudotojas, kuris gali redaguoti esamus įrašus, bet negali kurti naujų, nesukurs įrašo ir aplinkiniu keliu.
- **Kiekvienas savo ribose.** Vienos rūšies įrašų teisė negali būti panaudota kitos rūšies įrašams keisti. Naudotojas, kuris gali redaguoti tik pardavimų sąskaitas, per sąskaitos ekraną nepasieks nei klientų, nei nustatymų, nei nieko kito.
- **Peržiūra.** Ekranas, kurio naudotojas negali matyti, dabar neparodomas ir tada, kai prašoma tik jo dalies, pavyzdžiui, puslapio dalių, kurias Manager įkelia atskirai.
- **Tinkama įmonė.** Naudotojas gali dirbti tik tose įmonėse, kurias jam priskyrėte.

Tos pačios taisyklės galioja ir prieigos raktams, kuriuos naudoja kitos programos.

## Ar jums reikia ką nors daryti?

Beveik visiems: atnaujinkite, ir tiek.

Vis dėlto tai gera proga atidaryti `Users` ir peržvelgti, kas ką gali daryti. Vedlyje apie [naudotojus ir teises](https://guides.manager.io/admin/users-and-permissions/) aptariamos visos galimybės.

::: note Programuotojams
Programa, kuri jungiasi prie Manager su prieigos raktu, veiks toliau, kol neperžengs to rakto teisių. Jei po šio atnaujinimo ji nustoja veikti, vadinasi, ji kūrė arba naikino įrašus neturėdama tam teisės. Suteikite raktui teisę, kurios jam reikia. Žr. [API vedlį](https://guides.manager.io/admin/api/).
:::
