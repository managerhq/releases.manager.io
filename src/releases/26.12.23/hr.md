---
title: "Popravljeno poslovanje otvara se odmah"
navTitle: "Popravljeno poslovanje otvara se odmah"
description: "Nakon što bi Manager nadogradio ili popravio datoteku poslovanja, mogao je i dalje prikazivati staru pogrešku sve dok ga ne biste ponovno pokrenuli. Sada se poslovanje jednostavno otvori."
sourceHash: "209551868144"
labels:
  "Upgrade": "Nadogradnja"
  "Corrupt Database": "Oštećena baza podataka"
---
Mali ispravak za trenutak koji je već sam po sebi dovoljno stresan.

## Što se događalo prije

Vrlo rijetko Manager ne može otvoriti poslovanje u stanju u kojem jest pa ponudi da ga popravi:

- Datoteka je u starom formatu iz ranije generacije Managera. Vidite gumb `Upgrade`.
- Datoteka je oštećena, na primjer nakon problema s diskom. Vidite poruku `Corrupt Database` i, gdje je to moguće, gumb `Repair`.

Kliknuli ste gumb, Manager je obavio posao, a zatim vam ponovno prikazao isti zaslon s pogreškom. Izgledalo je kao da popravak nije uspio.

A uspio je. Vaše je poslovanje bilo ispravno nadograđeno ili popravljeno. Manager je samo i dalje prikazivao ono što je vidio trenutak ranije, i tako sve dok ga ne biste zatvorili i ponovno pokrenuli.

## Što se događa sada

Kada nadogradnja ili popravak završi, Manager iznova pogleda datoteku. Poslovanje se otvara odmah.

**Zašto je to važno:** kada se čini da popravak nije uspio, ljudi pokušavaju ponovno ili posežu za starom sigurnosnom kopijom koja im nije trebala. Sada ono što vidite odgovara onome što se doista dogodilo.

Ništa se ne mijenja za poslovanje koje se otvara normalno, a to su gotovo sva, gotovo uvijek. Popravak bi i dalje trebao biti vaš zadnji izlaz, a ne vaš plan: vodič o [sigurnosnim kopijama](https://guides.manager.io/admin/backup/) pokazuje kako se osigurati.
