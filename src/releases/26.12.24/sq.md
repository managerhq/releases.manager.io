---
title: "Qasjet e përdoruesve tani nuk lënë asnjë të çarë"
navTitle: "Qasje përdoruesish pa të çara"
description: "Një përditësim sigurie për bizneset me më shumë se një përdorues. Kufijtë që vendosni për secilin përdorues tani kontrollohen dy herë, çdo herë, sido që një kërkesë të arrijë te Manager-i."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Fshij"
  "Users": "Përdoruesit"
---
Nëse e ndani Manager-in me stafin ose me një kontabilist, ju vendosni se çfarë mund të shohë dhe të bëjë secili. Ky version siguron që ata kufij të vlejnë në çdo situatë, jo vetëm në ekranet që njerëzit përdorin zakonisht.

Pas përditësimit asgjë nuk duket ndryshe dhe askush nuk e humb qasjen që i është dhënë.

::: action
Nëse përdorni verzionin Server dhe keni përdorues me qasje të kufizuar, përditësojeni në këtë version. Verzioni Cloud është tashmë i përditësuar. Verzioni Desktop ka një përdorues dhe nuk preket.
:::

## Çfarë u shtrëngua

Kur një përdorues nuk lejohet të bëjë diçka, Manager-i nuk ia ofron: skeda mungon ose butoni `Delete` nuk është aty. Kjo funksionon për këdo që e përdor Manager-in normalisht.

Por një person i vendosur, me pak aftësi teknike, nuk është i detyruar të përdorë butonat. Ai mund t'i dërgonte Manager-it një kërkesë që nuk i ishte ofruar kurrë. Në disa vende, Manager-i mbështetej te butoni që mungonte dhe nuk pyeste përsëri nëse përdoruesi lejohej.

Tani pyet gjithmonë. Mendojeni si kontrollin e biletës edhe te dera, jo vetëm te biletaria.

## Çfarë kontrollohet tani çdo herë

- **Fshirja.** Vetëm përdoruesit që i keni lejuar të fshijnë mund të fshijnë. Kjo vlen për regjistrime të veçanta, për fshirjen e disa regjistrimeve njëherësh dhe për heqjen e bashkëngjitjeve.
- **Krijimi.** Një përdorues që mund të ndryshojë regjistrimet ekzistuese, por jo të krijojë të reja, nuk mund të krijojë një regjistrim nga dera e pasme.
- **Secili në fushën e vet.** Qasja për një lloj regjistrimi nuk mund të përdoret për të ndryshuar një lloj tjetër. Një përdorues që mund të ndryshojë vetëm faturat e shitjeve nuk mund të arrijë te klientët, konfigurimet apo çdo gjë tjetër përmes ekranit të faturës.
- **Shikimi.** Ekranet që një përdorues nuk lejohet t'i shikojë refuzohen në çdo formë, përfshirë pjesët e një faqeje që Manager-i i ngarkon veçmas.
- **Biznesi i duhur.** Një përdorues mund të punojë vetëm në bizneset që ia keni caktuar.

Të njëjtat rregulla vlejnë për tokenët e qasjes që përdoren nga programe të tjera.

## A duhet të bëni diçka?

Për pothuajse të gjithë: përditësoni, dhe kaq.

Megjithatë, është një çast i mirë për të hapur `Users` dhe për të parë se kush çfarë mund të bëjë. Udhëzuesi për [përdoruesit dhe qasjet](https://guides.manager.io/admin/users-and-permissions/) ju shpjegon mundësitë një nga një.

::: note Për zhvilluesit
Një program që lidhet me Manager-in përmes një tokeni qasjeje vazhdon të punojë për sa kohë që qëndron brenda qasjeve të atij tokeni. Nëse ndalon pas këtij përditësimi, do të thotë se krijonte ose fshinte regjistrime pa i qenë dhënë ajo qasje. Jepini tokenit qasjen që i nevojitet. Shihni [udhëzuesin e API-së](https://guides.manager.io/admin/api/).
:::
