---
title: "Koneksyon ki pi an sekirite, ak yon Manager ki rete rapid menm lè gen anpil chay"
navTitle: "Koneksyon pi an sekirite, pi estab anba chay"
description: "Lè ou dekonekte oswa ou chanje modpas ou, sa rive kounye a sou tout aparèy kote ou konekte. Epi lè yon lòt pwogram voye yon pakèt demann bay Manager, moun k ap sèvi avè l yo pa bezwen tann ankò."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "Yon kopi koneksyon laptop la"
  "Before": "Anvan"
  "Change password on the office computer": "Chanje modpas sou òdinatè biwo a"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Chak aparèy dwe konekte ankò ak nouvo modpas la. Anvan, reyinisyalizasyon an pa t touche ditou yon aparèy ki te deja konekte."
  "Laptop": "Laptop"
  "Log out on the laptop": "Dekonekte sou laptop la"
  "Logged in": "Konekte"
  "Logged out": "Dekonekte"
  "Now": "Kounye a"
  "Office computer": "Òdinatè biwo"
  "Phone": "Telefòn"
  "Pick one of the three to see what happens to each device.": "Chwazi youn nan twa yo pou wè sa ki rive chak aparèy."
  "Refused": "Refize"
  "Reset a forgotten password": "Reyinisyalize yon modpas ou bliye"
  "Start again": "Rekòmanse"
  "Still works": "Toujou mache"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Laptop la dekonekte nan toude ka yo, epi lòt aparèy ou yo rete jan yo ye a. Diferans lan se dèyè rido a: anvan, laptop la te sèlman bliye koneksyon li, epi yon kopi koneksyon sa a t ap toujou aksepte. Kounye a se koneksyon an menm ki anile."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Òdinatè biwo a, kote ou fè chanjman an, rete konekte. Laptop la ak telefòn nan dwe konekte ankò ak nouvo modpas la. Anvan, yo te tou senpleman kontinye."
  "What do you do?": "Kisa ou fè?"
  "You are logged in on three devices": "Ou konekte sou twa aparèy"
labels:
  "Logout": "Soti sou kont ou"
---
Twa amelyorasyon pou komès ki sèvi ak Manager sou entènèt: edisyon cloud la ak edisyon sèvè a. De ladan yo fè koneksyon ou pi an sekirite. Youn kenbe Manager rapid pou moun pandan lòt pwogram ap okipe l.

## Chanje modpas ou pwoteje tout aparèy

Rezon ki pi souvan fè yon moun chanje modpas, se lè li pè pou yon lòt moun pa konnen l. Jiska kounye a, chanje modpas la pa t fè anyen kont yon moun ki te deja konekte. Li te tou senpleman rete konekte.

Apati vèsyon sa a:

- **Chanje modpas ou**, epi ou dekonekte tout lòt kote. Aparèy kote ou fè chanjman an rete konekte.
- **Reyinisyalize yon modpas ou bliye**, epi ou dekonekte tout kote. Ou konekte ankò ak nouvo modpas la.

Eseye l:

<div data-widget="sessions"></div>

| Sa ou fè | Lòt aparèy yo anvan | Lòt aparèy yo kounye a |
|---|---|---|
| Chanje modpas ou | Rete konekte | Dekonekte |
| Reyinisyalize yon modpas ou bliye | Rete konekte | Dekonekte |

::: action
Pa gen anyen pou ou konfigire. Sèlman, atann ou pou konekte ankò sou lòt aparèy ou yo apre ou fin chanje modpas ou.
:::

## Lè ou dekonekte, ou dekonekte tout bon

`Logout` kounye a anile koneksyon ou nan Manager li menm, pa sèlman nan navigatè w ap itilize a.

Anvan, navigatè a te bliye ou te konekte, men Manager t ap toujou aksepte menm koneksyon sa a si yon moun te rive kopye l. Sa te mande efò ak move entansyon, men sou yon òdinatè plizyè moun pataje oswa yon òdinatè ou prete, se egzakteman sa ou vle anpeche. Kounye a sa pa posib ankò: depi ou dekonekte, koneksyon sa a fini tout kote.

## Manager rete rapid lè lòt pwogram ap okipe l

Anpil komès konekte lòt lojisyèl ak Manager: yon boutik sou entènèt ki kreye fakti, yon eskrip ki enpòte tranzaksyon labank pandan lannuit. Pwogram sa yo ka voye demann pi vit anpil pase jan yon moun klike.

De bagay chanje pou moun k ap travay nan Manager pa santi sa:

- **Demann pwogram yo tann tou pa yo.** Lè yon pwogram voye plis pase sa sèvè a ka trete yon sèl kou, demann anplis yo tann nan yon ti liy kout. Pwogram nan jis resevwa repons li yo yon ti kras pita. Moun k ap sèvi ak Manager nan yon navigatè pa janm tann nan liy sa a.
- **Manager rekonèt pwogram yo pi vit.** Verifye yon modpas fèt pou l lan, yon fason pou moun k ap eseye devine l pa gen okenn chans. Anvan, yon pwogram te pase nan verifikasyon sa a nan chak demann. Kounye a Manager sonje yon pwogram li te deja kite antre, kidonk verifikasyon an fèt yon sèl fwa. Move modpas yo toujou verifye nèt, chak fwa.

**Poukisa sa enpòtan:** yon enpòtasyon lannuit oswa yon entegrasyon ki okipe pa ta dwe janm lakòz ekran ou parèt lan.

::: note Pou devlopè
Voye kèk demann alafwa, pa plizyè santèn. Si Manager reponn li twò okipe (estati ``429``), tann yon segonn epi voye demann nan ankò. Gade [gid API a](https://guides.manager.io/admin/api/).
:::
