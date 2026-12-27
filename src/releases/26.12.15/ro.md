---
title: "Autentificări mai sigure, iar programele ocupate încetinesc mai puțin Manager"
description: "Deconectarea și schimbarea parolei ajung acum la fiecare dispozitiv pe care sunteți conectat. Iar când un alt program trimite către Manager un val de cereri, acele cereri își așteaptă acum rândul, astfel încât oamenii care folosesc Manager sunt ținuți mai puțin pe loc."
strings:
  "A copy of the laptop's login": "O copie a autentificării de pe laptop"
  "Before": "Înainte"
  "Change password on the office computer": "Schimbați parola pe calculatorul de la birou"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Fiecare dispozitiv trebuie să se conecteze din nou cu parola nouă. Înainte, un dispozitiv deja conectat nu era afectat deloc de resetare."
  "Laptop": "Laptop"
  "Log out on the laptop": "Vă deconectați de pe laptop"
  "Logged in": "Conectat"
  "Logged out": "Deconectat"
  "Now": "Acum"
  "Office computer": "Calculatorul de la birou"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Alegeți una dintre cele trei ca să vedeți ce se întâmplă cu fiecare dispozitiv."
  "Refused": "Refuzată"
  "Reset a forgotten password": "Resetați o parolă uitată"
  "Start again": "De la capăt"
  "Still works": "Încă funcționează"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Laptopul este deconectat în ambele cazuri, iar celelalte dispozitive rămân neatinse. Diferența este în culise: înainte, laptopul doar își uita autentificarea, iar o copie a acelei autentificări ar fi fost încă acceptată. Acum este anulată autentificarea însăși."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Calculatorul de la birou, pe care ați făcut schimbarea, rămâne conectat. Laptopul și telefonul trebuie să se conecteze din nou cu parola nouă. Înainte, mergeau pur și simplu mai departe."
  "What do you do?": "Ce faceți?"
  "You are logged in on three devices": "Sunteți conectat pe trei dispozitive"
sourceHash: "3e71089c334a"
---
Trei îmbunătățiri pentru afacerile care folosesc Manager online: ediția cloud și ediția server. Două vă fac autentificarea mai sigură. Una face ca oamenii să fie ținuți mai puțin pe loc în timp ce alte programe lucrează intens cu Manager.

## Schimbarea parolei vă deconectează de pe celelalte dispozitive

Motivul obișnuit pentru care schimbați o parolă este teama că o mai știe cineva. Până acum, schimbarea ei nu făcea nimic în privința celor care erau deja conectați. Rămâneau pur și simplu conectați.

Începând cu această versiune:

- **Vă schimbați parola** și sunteți deconectat peste tot în altă parte. Dispozitivul de pe care ați făcut schimbarea rămâne conectat.
- **Resetați o parolă uitată** și sunteți deconectat peste tot. Vă conectați din nou cu parola nouă.

Încercați:

<div data-widget="sessions"></div>

| Ce faceți | Celelalte dispozitive, înainte | Celelalte dispozitive, acum |
|---|---|---|
| Vă schimbați parola | Rămân conectate | Deconectate |
| Resetați o parolă uitată | Rămân conectate | Deconectate |

::: action
Nu aveți nimic de configurat. Doar așteptați-vă să vă conectați din nou pe celelalte dispozitive după ce vă schimbați parola.
:::

## Deconectarea vă deconectează cu adevărat

`Logout` vă anulează acum autentificarea chiar în Manager, nu doar în browserul pe care îl folosiți.

Înainte, browserul uita că sunteți conectat, dar Manager ar fi acceptat în continuare aceeași autentificare dacă cineva ar fi reușit să o copieze. Pentru asta era nevoie de efort și de rea-intenție, dar pe un calculator comun sau împrumutat este exact lucrul pe care vreți să îl excludeți. Acum este exclus: odată ce v-ați deconectat, acea autentificare este încheiată peste tot.

## Programele ocupate încetinesc mai puțin Manager

Multe afaceri conectează alte programe la Manager: un magazin online care creează facturi, un script care importă peste noapte tranzacțiile bancare. Aceste programe pot trimite cereri mult mai repede decât dă clic un om.

S-au schimbat două lucruri, pentru ca oamenii care lucrează în Manager să simtă asta mai puțin:

- **Cererile venite de la programe își așteaptă rândul.** Când un program trimite mai mult decât poate duce serverul deodată, cererile în plus așteaptă într-o coadă scurtă. Programul își primește pur și simplu răspunsurile puțin mai târziu. Oamenii care folosesc Manager în browser nu așteaptă în acea coadă.
- **Programele sunt recunoscute mai repede.** Verificarea unei parole este lentă în mod intenționat, pentru a-l încetini pe oricine încearcă să o ghicească. Până acum, un program trecea prin această verificare la fiecare cerere în parte. Acum Manager ține minte un program pe care l-a lăsat deja să intre, așa că verificarea se face o singură dată. Parolele greșite sunt în continuare verificate complet, de fiecare dată.

**De ce contează:** un import de peste noapte sau o integrare aglomerată nu ar trebui să fie niciodată motivul pentru care ecranul dumneavoastră pare lent.

::: note Pentru dezvoltatori
Trimiteți câteva cereri o dată, nu sute. Dacă Manager răspunde că este prea ocupat (starea ``429``), așteptați o secundă și trimiteți cererea din nou. Consultați [ghidul API](https://guides.manager.io/admin/api/).
:::
