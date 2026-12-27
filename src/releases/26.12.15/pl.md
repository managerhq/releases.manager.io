---
title: "Bezpieczniejsze logowanie, a zapracowane programy mniej spowalniają Managera"
description: "Wylogowanie i zmiana hasła obejmują teraz każde urządzenie, na którym trwa Twoja sesja. A gdy inny program zasypuje Managera żądaniami, te żądania czekają teraz na swoją kolej, dzięki czemu mniej spowalniają pracę osób korzystających z Managera."
strings:
  "A copy of the laptop's login": "Kopia logowania z laptopa"
  "Before": "Wcześniej"
  "Change password on the office computer": "Zmień hasło na komputerze w biurze"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Na każdym urządzeniu trzeba zalogować się ponownie nowym hasłem. Wcześniej reset w ogóle nie wpływał na urządzenie, które było już zalogowane."
  "Laptop": "Laptop"
  "Log out on the laptop": "Wyloguj się na laptopie"
  "Logged in": "Zalogowano"
  "Logged out": "Wylogowano"
  "Now": "Teraz"
  "Office computer": "Komputer w biurze"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Wybierz jedną z trzech możliwości, żeby zobaczyć, co dzieje się z każdym urządzeniem."
  "Refused": "Odrzucono"
  "Reset a forgotten password": "Zresetuj zapomniane hasło"
  "Start again": "Zacznij od nowa"
  "Still works": "Nadal działa"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Laptop jest wylogowany w obu przypadkach, a pozostałe urządzenia zostają bez zmian. Różnica kryje się za kulisami: wcześniej laptop tylko zapominał swoje logowanie, a kopia tego logowania nadal zostałaby przyjęta. Teraz unieważniane jest samo logowanie."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Komputer w biurze, na którym zmieniasz hasło, pozostaje zalogowany. Na laptopie i telefonie trzeba zalogować się ponownie nowym hasłem. Wcześniej po prostu działały dalej."
  "What do you do?": "Co robisz?"
  "You are logged in on three devices": "Trwa Twoja sesja na trzech urządzeniach"
labels:
  "Logout": "Wyloguj"
sourceHash: "3e71089c334a"
---
Trzy usprawnienia dla firm, które korzystają z Managera online, czyli z wersji w chmurze i wersji serwerowej. Dwa z nich zwiększają bezpieczeństwo logowania. Trzecie sprawia, że praca ludzi jest mniej spowalniana, gdy z Managera intensywnie korzystają inne programy.

## Zmiana hasła wylogowuje pozostałe urządzenia

Hasło zmienia się zwykle wtedy, gdy pojawia się obawa, że zna je ktoś jeszcze. Do tej pory zmiana hasła nic nie robiła z osobami, które były już zalogowane. Po prostu pozostawały zalogowane.

Od tej wersji:

- **Zmieniasz hasło** i następuje wylogowanie na wszystkich pozostałych urządzeniach. Urządzenie, na którym zmieniasz hasło, pozostaje zalogowane.
- **Resetujesz zapomniane hasło** i następuje wylogowanie wszędzie. Logujesz się ponownie nowym hasłem.

Wypróbuj:

<div data-widget="sessions"></div>

| Co robisz | Pozostałe urządzenia wcześniej | Pozostałe urządzenia teraz |
|---|---|---|
| Zmieniasz hasło | Pozostają zalogowane | Wylogowane |
| Resetujesz zapomniane hasło | Pozostają zalogowane | Wylogowane |

::: action
Niczego nie trzeba ustawiać. Pamiętaj tylko, że po zmianie hasła trzeba będzie zalogować się ponownie na pozostałych urządzeniach.
:::

## Wylogowanie naprawdę wylogowuje

Przycisk `Logout` unieważnia teraz Twoje logowanie w samym Managerze, a nie tylko w przeglądarce, z której korzystasz.

Wcześniej przeglądarka zapominała, że trwa Twoja sesja, ale Manager nadal przyjąłby to samo logowanie, gdyby komuś udało się je skopiować. Wymagało to wysiłku i złych zamiarów, ale na współdzielonym lub pożyczonym komputerze właśnie taką możliwość chcesz wykluczyć. Teraz jest wykluczona: po wylogowaniu to logowanie przestaje działać wszędzie.

## Zapracowane programy mniej spowalniają Managera

Wiele firm łączy z Managerem inne oprogramowanie: sklep internetowy, który wystawia faktury, albo skrypt, który nocą importuje transakcje bankowe. Takie programy potrafią wysyłać żądania znacznie szybciej, niż klika człowiek.

Zmieniły się dwie rzeczy, dzięki którym osoby pracujące w Managerze odczuwają to w mniejszym stopniu:

- **Żądania od programów czekają na swoją kolej.** Gdy program wysyła więcej żądań, niż serwer jest w stanie obsłużyć naraz, nadmiarowe żądania czekają w krótkiej kolejce. Program po prostu dostaje odpowiedzi odrobinę później. Osoby korzystające z Managera w przeglądarce w tej kolejce nie czekają.
- **Programy są szybciej rozpoznawane.** Sprawdzanie hasła jest celowo powolne, żeby spowolnić każdego, kto próbuje je odgadnąć. Dotąd program przechodził tę kontrolę przy każdym pojedynczym żądaniu. Teraz Manager pamięta program, który już wpuścił, więc kontrola odbywa się raz. Błędne hasła są nadal sprawdzane w całości, za każdym razem.

**Dlaczego to ważne:** nocny import ani intensywnie pracująca integracja nigdy nie powinny być powodem, dla którego ekran reaguje wolno.

::: note Dla programistów
Wysyłaj po kilka żądań naraz, a nie setki. Jeśli Manager odpowie, że jest zbyt zajęty (status ``429``), odczekaj sekundę i wyślij żądanie ponownie. Zobacz [przewodnik po API](https://guides.manager.io/admin/api/).
:::
