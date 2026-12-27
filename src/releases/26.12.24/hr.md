---
title: "Korisničke dozvole sada se provode na više mjesta"
description: "Sigurnosno ažuriranje za poslovanja s više korisnika. Na nekoliko mjesta Manager se oslanjao na to da korisniku ne nudi ono što ne smije raditi. Sada ograničenja koja ste postavili ponovno provjerava kada zahtjev stigne."
labels:
  "Delete": "Izbriši"
  "Users": "Korisnici"
sourceHash: "097f54acedef"
---
Ako Manager dijelite sa zaposlenicima ili računovođom, vi odlučujete što svaka osoba smije vidjeti i raditi. Ovo izdanje zatvara nekoliko propusta zbog kojih su ta ograničenja vrijedila na zaslonima koje ljudi inače koriste, ali ne i za zahtjev poslan izravno Manageru.

Nakon ažuriranja ništa ne izgleda drukčije i nitko ne gubi pristup koji mu je dan.

::: action
Ako koristite poslužiteljsko izdanje i imate korisnike s ograničenim pristupom, ažurirajte na ovu verziju. Izdanje u oblaku već je ažurirano. Izdanje za stolna računala ima jednog korisnika i ovo se na njega ne odnosi.
:::

## Što je pooštreno

Kada korisnik nešto ne smije raditi, Manager mu to i ne nudi: kartice nema ili nema gumba `Delete`. To je dovoljno za sve koji Manager koriste na uobičajen način.

No uporna osoba s nešto tehničkog znanja ne mora koristiti gumbe. Mogla je Manageru poslati zahtjev koji joj on nikada nije ponudio. Na nekoliko mjesta Manager se oslanjao na to da gumba nema i nije ponovno pitao smije li korisnik to učiniti.

Na tim mjestima sada pita. Zamislite to kao da se karta provjerava i na ulazu u dvoranu, a ne samo na blagajni.

## Što se sada provjerava

- **Brisanje.** Brisati mogu samo korisnici kojima ste dopustili brisanje. To vrijedi za pojedinačne zapise, za brisanje više zapisa odjednom i za uklanjanje priloga.
- **Izrada.** Korisnik koji smije uređivati postojeće zapise, ali ne i izrađivati nove, ne može izraditi zapis na mala vrata.
- **Svatko u svom dvorištu.** Dozvola za jednu vrstu zapisa ne može se iskoristiti za izmjenu druge vrste. Korisnik koji smije uređivati samo izlazne račune ne može preko zaslona računa doći do kupaca, postavki ni bilo čega drugog.
- **Pregled.** Zaslon koji korisnik ne smije pregledavati sada se odbija i kada se zatraži samo njegov dio, primjerice dijelovi stranice koje Manager učitava zasebno.
- **Pravo poslovanje.** Korisnik može raditi samo u poslovanjima koja ste mu dodijelili.

Ista pravila vrijede i za pristupne tokene kojima se služe drugi programi.

## Trebate li što učiniti?

Za gotovo sve: ažurirajte, i to je sve.

Ipak, ovo je dobar trenutak da otvorite karticu `Users` i pregledate tko što smije. Vodič o [korisnicima i dozvolama](https://guides.manager.io/admin/users-and-permissions/) vodi vas kroz mogućnosti.

::: note Za razvojne programere
Program koji se s Managerom povezuje pristupnim tokenom nastavlja raditi sve dok ostaje unutar dozvola tog tokena. Ako nakon ovog ažuriranja prestane raditi, znači da je izrađivao ili brisao zapise iako za to nije dobio dozvolu. Dajte tokenu dozvolu koja mu treba. Pogledajte [vodič za API](https://guides.manager.io/admin/api/).
:::
