---
title: "Uprawnienia użytkowników są teraz egzekwowane w większej liczbie miejsc"
description: "Aktualizacja bezpieczeństwa dla firm, które mają więcej niż jednego użytkownika. W kilku miejscach Manager polegał na tym, że nie proponuje użytkownikowi tego, czego nie wolno mu robić. Teraz ponownie sprawdza ustawione przez Ciebie ograniczenia, gdy żądanie do niego dociera."
labels:
  "Delete": "Usuń"
  "Users": "Użytkownicy"
sourceHash: "097f54acedef"
---
Jeśli korzystasz z Managera razem z pracownikami lub księgowym, to Ty decydujesz, co każda osoba może zobaczyć i zrobić. To wydanie usuwa kilka luk, w których te ograniczenia działały na ekranach, z których ludzie zwykle korzystają, ale nie wobec żądania wysłanego bezpośrednio do Managera.

Po aktualizacji nic nie wygląda inaczej i nikt nie traci dostępu, który został mu przyznany.

::: action
Jeśli korzystasz z wersji serwerowej i masz użytkowników z ograniczonym dostępem, zaktualizuj program do tej wersji. Wersja w chmurze jest już aktualna. Wersja na komputer stacjonarny ma jednego użytkownika i ta sprawa jej nie dotyczy.
:::

## Co zostało uszczelnione

Gdy użytkownikowi nie wolno czegoś zrobić, Manager mu tego nie proponuje: brakuje zakładki albo nie ma przycisku `Delete`. To wystarcza wobec każdego, kto korzysta z Managera w zwykły sposób.

Jednak zdeterminowana osoba z pewnymi umiejętnościami technicznymi nie musi używać przycisków. Mogła wysłać do Managera żądanie, którego Manager nigdy jej nie zaproponował. W kilku miejscach Manager polegał na braku przycisku i nie pytał ponownie, czy użytkownik ma do tego prawo.

W tych miejscach teraz pyta. To tak, jakby sprawdzać bilet nie tylko w kasie, ale i przy wejściu.

## Co jest teraz sprawdzane

- **Usuwanie.** Usuwać mogą tylko użytkownicy, którym na to pozwolono. Dotyczy to pojedynczych rekordów, usuwania kilku naraz oraz usuwania załączników.
- **Tworzenie.** Użytkownik, który może edytować istniejące rekordy, ale nie może tworzyć nowych, nie utworzy rekordu tylnymi drzwiami.
- **Trzymanie się swojego zakresu.** Uprawnienia do jednego rodzaju rekordów nie da się wykorzystać do zmiany innego rodzaju. Użytkownik, który może edytować tylko faktury sprzedaży, nie dostanie się przez ekran faktury do klientów, ustawień ani czegokolwiek innego.
- **Wyświetlanie.** Ekran, którego użytkownik nie może wyświetlać, jest teraz odrzucany także wtedy, gdy żądanie dotyczy tylko jego części, na przykład tych części strony, które Manager wczytuje osobno.
- **Właściwa firma.** Użytkownik może pracować tylko w tych firmach, które zostały mu przypisane.

Te same zasady dotyczą tokenów dostępu, z których korzystają inne programy.

## Czy trzeba coś zrobić?

Prawie wszystkim wystarczy aktualizacja i to wszystko.

Mimo to jest to dobry moment, żeby otworzyć `Users` i przejrzeć, kto co może robić. Przewodnik o [użytkownikach i uprawnieniach](https://guides.manager.io/admin/users-and-permissions/) omawia dostępne możliwości.

::: note Dla programistów
Program, który łączy się z Managerem za pomocą tokenu dostępu, działa dalej, o ile mieści się w uprawnieniach tego tokenu. Jeśli po tej aktualizacji przestanie działać, to znaczy, że tworzył lub usuwał rekordy, nie mając na to uprawnienia. Nadaj tokenowi uprawnienie, którego potrzebuje. Zobacz [przewodnik po API](https://guides.manager.io/admin/api/).
:::
