---
title: "Korisničke dozvole sada se provode na više mjesta"
description: "Sigurnosno ažuriranje za firme s više od jednog korisnika. Na nekoliko mjesta Manager se oslanjao na to da korisniku ne ponudi ono što ne smije raditi. Sada ograničenja koja ste postavili provjerava ponovo kada zahtjev stigne."
labels:
  "Delete": "Izbriši"
  "Users": "Korisnici"
sourceHash: "097f54acedef"
---
Ako Manager dijelite sa zaposlenicima ili računovođom, vi odlučujete šta svaka osoba smije vidjeti i raditi. Ovo izdanje zatvara nekoliko propusta gdje su ta ograničenja vrijedila na ekranima koje ljudi inače koriste, ali ne i za zahtjev poslan direktno Manageru.

Nakon ažuriranja ništa ne izgleda drugačije i niko ne gubi pristup koji mu je dat.

::: action
Ako koristite serversko izdanje i imate korisnike s ograničenim pristupom, ažurirajte na ovu verziju. Cloud izdanje je već ažurirano. Desktop izdanje ima jednog korisnika i ovo se na njega ne odnosi.
:::

## Šta je pooštreno

Kada korisnik nešto ne smije raditi, Manager mu to i ne nudi: kartice nema ili nema dugmeta `Delete`. To funkcioniše za sve koji Manager koriste na uobičajen način.

Ali uporna osoba s nešto tehničkog znanja ne mora koristiti dugmad. Mogla je Manageru poslati zahtjev koji joj on nikada nije ponudio. Na nekoliko mjesta Manager se oslanjao na to što dugmeta nema i nije ponovo pitao smije li korisnik to uraditi.

Na tim mjestima sada pita. Zamislite to kao da se karta provjerava i na ulazu u salu, a ne samo na blagajni.

## Šta se sada provjerava

- **Brisanje.** Brisati mogu samo korisnici kojima ste dozvolili brisanje. To obuhvata pojedinačne zapise, brisanje više njih odjednom i uklanjanje prikvačenih dokumenata.
- **Kreiranje.** Korisnik koji smije uređivati postojeće zapise, ali ne i kreirati nove, ne može kreirati zapis na mala vrata.
- **Svako u svom dvorištu.** Dozvola za jednu vrstu zapisa ne može se iskoristiti za izmjenu druge vrste. Korisnik koji smije uređivati samo prodajne račune ne može preko ekrana računa doći do kupaca, postavki ili bilo čega drugog.
- **Pregledanje.** Ekran koji korisnik ne smije vidjeti sada se odbija i kada se traži samo njegov dio, kao što su dijelovi stranice koje Manager učitava zasebno.
- **Prava firma.** Korisnik može raditi samo u firmama koje ste mu dodijelili.

Ista pravila vrijede i za pristupne tokene koje koriste drugi programi.

## Trebate li išta uraditi?

Za gotovo sve: ažurirajte, i to je sve.

Ipak je ovo dobar trenutak da otvorite karticu `Users` i pregledate ko šta smije. Vodič za [korisnike i dozvole](https://guides.manager.io/admin/users-and-permissions/) provest će vas kroz opcije.

::: note Za programere
Program koji se s Managerom povezuje pomoću pristupnog tokena nastavlja raditi sve dok ostaje unutar dozvola tog tokena. Ako nakon ovog ažuriranja prestane raditi, znači da je kreirao ili brisao zapise iako za to nije dobio dozvolu. Dajte tokenu dozvolu koja mu je potrebna. Pogledajte [vodič za API](https://guides.manager.io/admin/api/).
:::
