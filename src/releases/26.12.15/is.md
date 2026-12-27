---
title: "Öruggari innskráning og Manager sem heldur hraðanum undir álagi"
navTitle: "Öruggari innskráning, stöðugri undir álagi"
description: "Útskráning og breyting á lykilorði ná nú til allra tækja sem þú hefur skráð þig inn á. Og þegar annað forrit dælir beiðnum á Manager þarf fólkið sem er að nota kerfið ekki lengur að bíða."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "Afrit af innskráningu fartölvunnar"
  "Before": "Áður"
  "Change password on the office computer": "Breyta lykilorði á skrifstofutölvunni"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Skrá þarf inn aftur á öllum tækjum með nýja lykilorðinu. Áður hafði endurstillingin alls engin áhrif á tæki sem var þegar innskráð."
  "Laptop": "Fartölva"
  "Log out on the laptop": "Skrá út á fartölvunni"
  "Logged in": "Innskráð"
  "Logged out": "Skráð út"
  "Now": "Núna"
  "Office computer": "Skrifstofutölva"
  "Phone": "Sími"
  "Pick one of the three to see what happens to each device.": "Veldu eitt af þessu þrennu til að sjá hvað gerist á hverju tæki."
  "Refused": "Hafnað"
  "Reset a forgotten password": "Endurstilla gleymt lykilorð"
  "Start again": "Byrja aftur"
  "Still works": "Virkar enn"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Fartölvan skráist út í báðum tilvikum og hin tækin þín eru látin í friði. Munurinn er á bak við tjöldin: áður gleymdi fartölvan bara innskráningunni sinni og afrit af henni hefði samt verið tekið gilt. Nú er sjálf innskráningin ógilt."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Skrifstofutölvan, þar sem þú gerðir breytinguna, helst innskráð. Á fartölvunni og símanum þarf að skrá inn aftur með nýja lykilorðinu. Áður héldu þau einfaldlega áfram eins og ekkert hefði í skorist."
  "What do you do?": "Hvað gerir þú?"
  "You are logged in on three devices": "Innskráning þín er virk á þremur tækjum"
labels:
  "Logout": "Skrá út"
---
Þrjár endurbætur fyrir fyrirtæki sem nota Manager á netinu: skýjaútgáfuna og þjónustuútgáfuna. Tvær gera innskráninguna þína öruggari. Sú þriðja sér til þess að Manager sé áfram snar í snúningum fyrir fólk þótt önnur forrit hafi nóg að gera í kerfinu.

## Að breyta lykilorði ver öll tækin

Algengasta ástæðan fyrir því að breyta lykilorði er óttinn við að einhver annar kunni það. Hingað til hafði breytingin engin áhrif á þá sem voru þegar skráðir inn. Þeir voru einfaldlega áfram inni.

Frá og með þessari útgáfu:

- **Breyttu lykilorðinu þínu** og þú skráist út alls staðar annars staðar. Tækið sem þú gerðir breytinguna á helst innskráð.
- **Endurstilltu gleymt lykilorð** og þú skráist út alls staðar. Þú skráir þig inn aftur með nýja lykilorðinu.

Prófaðu:

<div data-widget="sessions"></div>

| Þú gerir þetta | Önnur tæki áður | Önnur tæki núna |
|---|---|---|
| Breytir lykilorðinu þínu | Áfram innskráð | Skráð út |
| Endurstillir gleymt lykilorð | Áfram innskráð | Skráð út |

::: action
Ekkert þarf að stilla. Gerðu bara ráð fyrir að þurfa að skrá þig inn aftur á hinum tækjunum þínum eftir að þú breytir lykilorðinu.
:::

## Útskráning skráir þig út í raun og veru

`Logout` ógildir nú innskráninguna þína í Manager sjálfum, ekki aðeins í vafranum sem þú ert að nota.

Áður gleymdi vafrinn því að þú hefðir skráð þig inn, en Manager hefði samt tekið við þessari sömu innskráningu ef einhverjum hefði tekist að afrita hana. Til þess þurfti bæði fyrirhöfn og illan ásetning, en á sameiginlegri tölvu eða tölvu sem þú færð lánaða er það einmitt það sem þú vilt útiloka. Nú er það útilokað: þegar þú skráir þig út er sú innskráning úr sögunni alls staðar.

## Manager heldur hraðanum þegar önnur forrit hafa mikið að gera

Mörg fyrirtæki tengja annan hugbúnað við Manager: vefverslun sem býr til reikninga, skriftu sem flytur inn bankafærslur á nóttunni. Slík forrit geta sent beiðnir miklu hraðar en manneskja smellir.

Tvennt breyttist til þess að fólk sem vinnur í Manager finni ekki fyrir því:

- **Beiðnir frá forritum bíða eftir að röðin komi að þeim.** Þegar forrit sendir meira en þjónninn ræður við í einu bíða umframbeiðnirnar í stuttri biðröð. Forritið fær svörin sín bara örlítið seinna. Fólk sem notar Manager í vafra bíður aldrei í þeirri röð.
- **Forrit þekkjast hraðar.** Það er viljandi haft hægvirkt að sannreyna lykilorð, til að gera ágiskanir vonlausar. Áður fór forrit í gegnum þá athugun við hverja einustu beiðni. Nú man Manager eftir forriti sem þegar hefur verið hleypt inn, svo athugunin er gerð einu sinni. Röng lykilorð eru áfram athuguð til fulls, í hvert skipti.

**Af hverju þetta skiptir máli:** innflutningur að næturlagi eða annasöm tenging á aldrei að vera ástæðan fyrir því að skjárinn þinn virðist hægur.

::: note Fyrir forritara
Sendu fáeinar beiðnir í einu, ekki hundruð. Ef Manager svarar að of mikið sé að gera (staða ``429``) skaltu bíða í eina sekúndu og senda beiðnina aftur. Sjá [leiðbeiningarnar um API](https://guides.manager.io/admin/api/).
:::
