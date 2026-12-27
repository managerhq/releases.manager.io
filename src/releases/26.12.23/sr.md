---
title: "Popravljen poslovni subjekat se odmah otvara"
navTitle: "Popravljen subjekat se odmah otvara"
description: "Pošto bi Manager nadogradio ili popravio datoteku poslovnog subjekta, mogao je i dalje da prikazuje staru grešku dok ga ne pokrenete ponovo. Sada se poslovni subjekat jednostavno otvori."
sourceHash: "209551868144"
labels:
  "Upgrade": "Nadogradnja"
  "Corrupt Database": "Оштетена база података"
---
Mala ispravka za trenutak koji je i bez toga dovoljno stresan.

## Šta se dešavalo ranije

Veoma retko Manager ne može da otvori poslovni subjekat u stanju u kojem jeste, pa ponudi da to reši:

- Datoteka je u starom formatu iz ranije generacije Managera. Vidite dugme `Upgrade`.
- Datoteka je oštećena, na primer posle problema sa diskom. Vidite poruku `Corrupt Database` i, gde je moguće, dugme `Repair`.

Kliknuli biste na dugme, Manager bi obavio posao, a zatim vam ponovo prikazao isti ekran sa greškom. Izgledalo je kao da popravka nije uspela.

A jeste uspela. Vaš poslovni subjekat je bio ispravno nadograđen ili popravljen. Manager je samo nastavljao da prikazuje ono što je video trenutak ranije, i to sve dok ga ne zatvorite i ponovo pokrenete.

## Šta se dešava sada

Kada se nadogradnja ili popravka završi, Manager iznova pogleda datoteku. Poslovni subjekat se odmah otvara.

**Zašto je ovo važno:** kada izgleda da popravka nije uspela, ljudi pokušavaju ponovo ili posežu za starom rezervnom kopijom koja im nije bila potrebna. Sada ono što vidite odgovara onome što se zaista desilo.

Ništa se ne menja za poslovni subjekat koji se otvara normalno, a to su gotovo svi, gotovo uvek. Popravka i dalje treba da bude vaše poslednje sredstvo, a ne vaš plan: vodič za [rezervne kopije](https://guides.manager.io/admin/backup/) pokazuje kako da budete pokriveni.
