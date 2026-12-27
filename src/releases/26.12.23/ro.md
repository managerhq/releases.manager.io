---
title: "O afacere reparată se deschide imediat"
navTitle: "Afacerea reparată se deschide imediat"
description: "După ce Manager actualiza sau repara fișierul unei afaceri, putea continua să afișeze vechea eroare până când îl reporneați. Acum afacerea pur și simplu se deschide."
sourceHash: "209551868144"
labels:
  "Upgrade": "Actualizează"
  "Corrupt Database": "Bază de date coruptă"
---
O mică corecție pentru un moment care este oricum destul de stresant.

## Ce se întâmpla înainte

Foarte rar, Manager nu poate deschide o afacere așa cum este și se oferă să o repare:

- Fișierul este într-un format vechi, dintr-o generație anterioară de Manager. Vedeți un buton `Upgrade`.
- Fișierul este deteriorat, de exemplu după o problemă cu discul. Vedeți `Corrupt Database` și, acolo unde se poate, un buton `Repair`.

Apăsați butonul, Manager își făcea treaba, iar apoi vă arăta din nou același ecran de eroare. Părea că reparația nu reușise.

Reușise. Afacerea dumneavoastră fusese actualizată sau reparată corect. Manager doar continua să afișeze ce văzuse cu o clipă mai devreme și făcea asta până când îl închideați și îl reporneați.

## Ce se întâmplă acum

Când actualizarea sau reparația se încheie, Manager se uită din nou, cu ochi proaspeți, la fișier. Afacerea se deschide imediat.

**De ce contează:** când o reparație pare să fi eșuat, oamenii încearcă din nou sau apelează la o copie de siguranță veche, de care nu aveau nevoie. Acum ceea ce vedeți corespunde cu ceea ce s-a întâmplat de fapt.

Nu se schimbă nimic pentru o afacere care se deschide normal, adică pentru aproape toate, aproape tot timpul. O reparație ar trebui să rămână ultima soluție, nu planul dumneavoastră: ghidul despre [copiile de siguranță](https://guides.manager.io/admin/backup/) vă arată cum să fiți acoperit.
