---
title: "Popravljena firma otvara se odmah"
navTitle: "Popravljena firma otvara se odmah"
description: "Nakon što bi Manager nadogradio ili popravio datoteku firme, mogao je i dalje prikazivati staru grešku sve dok ga ne biste ponovo pokrenuli. Sada se firma jednostavno otvori."
sourceHash: "209551868144"
labels:
  "Upgrade": "Nadogradnja"
  "Corrupt Database": "Kompromitirana baza podataka"
---
Mala ispravka za trenutak koji je već sam po sebi dovoljno stresan.

## Šta se dešavalo prije

Vrlo rijetko Manager ne može otvoriti firmu u stanju u kojem jeste, pa ponudi da je popravi:

- Datoteka je u starom formatu iz neke ranije generacije Managera. Vidite dugme `Upgrade`.
- Datoteka je oštećena, na primjer nakon problema s diskom. Vidite poruku `Corrupt Database` i, gdje je to moguće, dugme `Repair`.

Kliknuli biste na dugme, Manager bi obavio posao, a zatim vam ponovo prikazao isti ekran s greškom. Izgledalo je kao da popravka nije uspjela.

A jeste. Vaša firma je bila ispravno nadograđena ili popravljena. Manager je samo nastavljao prikazivati ono što je vidio trenutak ranije, i to sve dok ga ne biste zatvorili i ponovo pokrenuli.

## Šta se dešava sada

Kada se nadogradnja ili popravka završi, Manager iznova pogleda datoteku. Firma se otvara odmah.

**Zašto je ovo važno:** kada izgleda da popravka nije uspjela, ljudi pokušavaju ponovo ili posežu za starom sigurnosnom kopijom koja im nije ni trebala. Sada ono što vidite odgovara onome što se zaista desilo.

Ništa se ne mijenja za firmu koja se otvara normalno, a to su gotovo sve, gotovo uvijek. Popravka i dalje treba biti vaš posljednji izlaz, a ne vaš plan: vodič za [sigurnosne kopije](https://guides.manager.io/admin/backup/) pokazuje kako da budete pokriveni.
