---
title: "Naprawiona firma otwiera się od razu"
navTitle: "Naprawiona firma otwiera się od razu"
description: "Po uaktualnieniu lub naprawie pliku firmy Manager mógł dalej pokazywać stary błąd, aż do ponownego uruchomienia. Teraz firma po prostu się otwiera."
sourceHash: "209551868144"
labels:
  "Upgrade": "Aktualizować"
  "Corrupt Database": "Uszkodzona baza danych"
---
Mała poprawka na chwilę, która i bez tego jest wystarczająco stresująca.

## Jak było wcześniej

Bardzo rzadko zdarza się, że Manager nie może otworzyć firmy w jej obecnym stanie i proponuje, że to naprawi:

- Plik jest w starym formacie z wcześniejszej generacji Managera. Widzisz przycisk `Upgrade`.
- Plik jest uszkodzony, na przykład po awarii dysku. Widzisz komunikat `Corrupt Database` i, o ile to możliwe, przycisk `Repair`.

Po kliknięciu przycisku Manager wykonywał swoją pracę, po czym znów pokazywał ten sam ekran błędu. Wyglądało to tak, jakby naprawa się nie udała.

A jednak się udawała. Firma była poprawnie uaktualniona lub naprawiona. Manager po prostu dalej pokazywał to, co zobaczył chwilę wcześniej, i robił tak, dopóki nie został zamknięty i uruchomiony ponownie.

## Jak jest teraz

Gdy uaktualnienie lub naprawa dobiegnie końca, Manager sprawdza plik na nowo. Firma otwiera się od razu.

**Dlaczego to ważne:** gdy naprawa wygląda na nieudaną, ludzie próbują jeszcze raz albo sięgają po starą kopię zapasową, której wcale nie potrzebowali. Teraz to, co widzisz, zgadza się z tym, co faktycznie się stało.

Nic się nie zmienia dla firmy, która otwiera się normalnie, czyli dla prawie wszystkich firm przez prawie cały czas. Naprawa nadal powinna być ostatecznością, a nie planem: przewodnik o [kopiach zapasowych](https://guides.manager.io/admin/backup/) pokazuje, jak się zabezpieczyć.
