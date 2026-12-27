---
title: "Permisiunile utilizatorilor sunt acum aplicate în mai multe locuri"
description: "O actualizare de securitate pentru afacerile cu mai mulți utilizatori. În mai multe locuri, Manager se baza pe faptul că nu îi oferă unui utilizator ceea ce acesta nu are voie să facă. Acum verifică din nou limitele pe care le-ați stabilit, atunci când sosește cererea."
labels:
  "Delete": "Ştergere"
  "Users": "Utilizatori"
sourceHash: "097f54acedef"
---
Dacă folosiți Manager împreună cu angajații sau cu un contabil, dumneavoastră hotărâți ce poate vedea și ce poate face fiecare. Această versiune închide mai multe breșe în care aceste limite erau respectate pe ecranele pe care oamenii le folosesc în mod obișnuit, dar nu și în fața unei cereri trimise direct către Manager.

După actualizare nimic nu arată altfel și nimeni nu pierde accesul care i-a fost acordat.

::: action
Dacă folosiți ediția server și aveți utilizatori cu acces limitat, actualizați la această versiune. Ediția cloud este deja la zi. Ediția desktop are un singur utilizator și nu este afectată.
:::

## Ce a fost întărit

Când un utilizator nu are voie să facă ceva, Manager nu îi oferă acel lucru: fila lipsește sau butonul `Delete` nu este acolo. Asta funcționează pentru toți cei care folosesc Manager în mod normal.

Dar o persoană hotărâtă, cu ceva pricepere tehnică, nu este obligată să folosească butoanele. Putea trimite către Manager o cerere pe care acesta nu i-o oferise niciodată. În mai multe locuri, Manager se baza pe butonul lipsă și nu mai întreba încă o dată dacă utilizatorul are voie.

În acele locuri, acum întreabă. Gândiți-vă că biletul este verificat și la intrarea în sală, nu doar la casa de bilete.

## Ce se verifică acum

- **Ștergerea.** Pot șterge doar utilizatorii cărora le-ați permis să șteargă. Este vorba despre înregistrări individuale, despre ștergerea mai multora deodată și despre eliminarea atașamentelor.
- **Crearea.** Un utilizator care poate edita înregistrările existente, dar nu poate crea unele noi, nu poate crea o înregistrare pe ușa din dos.
- **Fiecare în zona lui.** Permisiunea pentru un tip de înregistrări nu poate fi folosită pentru a modifica un alt tip. Un utilizator care poate edita doar facturi de vânzare nu poate ajunge la clienți, la setări sau la orice altceva prin ecranul facturii.
- **Vizualizarea.** Un ecran pe care un utilizator nu are voie să îl vadă este acum refuzat și atunci când se cere doar o parte din el, cum ar fi părțile unei pagini pe care Manager le încarcă separat.
- **Afacerea potrivită.** Un utilizator poate lucra doar în afacerile pe care i le-ați atribuit.

Aceleași reguli se aplică și token-urilor de acces folosite de alte programe.

## Trebuie să faceți ceva?

Pentru aproape toată lumea: actualizați și atât.

Este totuși un moment bun să deschideți `Users` și să revedeți cine ce poate face. Ghidul despre [utilizatori și permisiuni](https://guides.manager.io/admin/users-and-permissions/) vă prezintă pe rând opțiunile.

::: note Pentru dezvoltatori
Un program care se conectează la Manager cu un token de acces continuă să funcționeze atât timp cât rămâne în limitele permisiunilor acelui token. Dacă se oprește după această actualizare, înseamnă că crea sau ștergea înregistrări fără să fi primit această permisiune. Dați token-ului permisiunea de care are nevoie. Consultați [ghidul API](https://guides.manager.io/admin/api/).
:::
