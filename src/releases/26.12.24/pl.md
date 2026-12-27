---
title: "Uprawnienia użytkowników są teraz szczelne"
navTitle: "Szczelne uprawnienia użytkowników"
description: "Aktualizacja bezpieczeństwa dla firm, które mają więcej niż jednego użytkownika. Ograniczenia ustawione dla każdego użytkownika są teraz sprawdzane dodatkowo za każdym razem, bez względu na to, jaką drogą żądanie trafia do Managera."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Usuń"
  "Users": "Użytkownicy"
---
Jeśli korzystasz z Managera razem z pracownikami lub księgowym, to Ty decydujesz, co każda osoba może zobaczyć i zrobić. To wydanie gwarantuje, że te ograniczenia obowiązują w każdej sytuacji, a nie tylko na ekranach, z których ludzie zwykle korzystają.

Po aktualizacji nic nie wygląda inaczej i nikt nie traci dostępu, który został mu przyznany.

::: action
Jeśli korzystasz z wersji serwerowej i masz użytkowników z ograniczonym dostępem, zaktualizuj program do tej wersji. Wersja w chmurze jest już aktualna. Wersja na komputer stacjonarny ma jednego użytkownika i ta sprawa jej nie dotyczy.
:::

## Co zostało uszczelnione

Gdy użytkownikowi nie wolno czegoś zrobić, Manager mu tego nie proponuje: brakuje zakładki albo nie ma przycisku `Delete`. To wystarcza wobec każdego, kto korzysta z Managera w zwykły sposób.

Jednak zdeterminowana osoba z pewnymi umiejętnościami technicznymi nie musi używać przycisków. Mogła wysłać do Managera żądanie, którego Manager nigdy jej nie zaproponował. W kilku miejscach Manager polegał na braku przycisku i nie pytał ponownie, czy użytkownik ma do tego prawo.

Teraz pyta zawsze. To tak, jakby sprawdzać bilet nie tylko w kasie, ale i przy wejściu.

## Co jest teraz sprawdzane za każdym razem

- **Usuwanie.** Usuwać mogą tylko użytkownicy, którym na to pozwolono. Dotyczy to pojedynczych rekordów, usuwania kilku naraz oraz usuwania załączników.
- **Tworzenie.** Użytkownik, który może edytować istniejące rekordy, ale nie może tworzyć nowych, nie utworzy rekordu tylnymi drzwiami.
- **Trzymanie się swojego zakresu.** Uprawnienia do jednego rodzaju rekordów nie da się wykorzystać do zmiany innego rodzaju. Użytkownik, który może edytować tylko faktury sprzedaży, nie dostanie się przez ekran faktury do klientów, ustawień ani czegokolwiek innego.
- **Wyświetlanie.** Ekrany, których użytkownik nie może wyświetlać, są odrzucane w każdej postaci, łącznie z tymi częściami strony, które Manager wczytuje osobno.
- **Właściwa firma.** Użytkownik może pracować tylko w tych firmach, które zostały mu przypisane.

Te same zasady dotyczą tokenów dostępu, z których korzystają inne programy.

## Czy trzeba coś zrobić?

Prawie wszystkim wystarczy aktualizacja i to wszystko.

Mimo to jest to dobry moment, żeby otworzyć `Users` i przejrzeć, kto co może robić. Przewodnik o [użytkownikach i uprawnieniach](https://guides.manager.io/admin/users-and-permissions/) omawia dostępne możliwości.

::: note Dla programistów
Program, który łączy się z Managerem za pomocą tokenu dostępu, działa dalej, o ile mieści się w uprawnieniach tego tokenu. Jeśli po tej aktualizacji przestanie działać, to znaczy, że tworzył lub usuwał rekordy, nie mając na to uprawnienia. Nadaj tokenowi uprawnienie, którego potrzebuje. Zobacz [przewodnik po API](https://guides.manager.io/admin/api/).
:::
