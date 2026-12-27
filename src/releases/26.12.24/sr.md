---
title: "Korisnička prava su sada bez ijedne pukotine"
navTitle: "Korisnička prava bez pukotina"
description: "Bezbednosno ažuriranje za poslovne subjekte sa više korisnika. Ograničenja koja postavite svakom korisniku sada se svaki put dodatno proveravaju, kojim god putem zahtev stigao do Managera."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Izbrisati"
  "Users": "Korisnici"
---
Ako Manager delite sa zaposlenima ili knjigovođom, vi odlučujete šta svako od njih sme da vidi i radi. Ova verzija se stara da ta ograničenja važe u svakoj situaciji, a ne samo na ekranima koje ljudi obično koriste.

Posle ažuriranja ništa ne izgleda drugačije i niko ne gubi pristup koji mu je dat.

::: action
Ako koristite serversko izdanje i imate korisnike sa ograničenim pristupom, ažurirajte na ovu verziju. Cloud izdanje je već ažurirano. Desktop izdanje ima jednog korisnika i nije pogođeno.
:::

## Šta je pooštreno

Kada korisnik nešto ne sme da uradi, Manager mu to i ne nudi: kartice nema ili nema dugmeta `Delete`. To je dovoljno za sve koji Manager koriste na uobičajen način.

Ali uporna osoba sa nešto tehničkog znanja ne mora da koristi dugmad. Mogla je da pošalje Manageru zahtev koji joj on nikada nije ponudio. Na nekoliko mesta Manager se oslanjao na to što dugmeta nema i nije ponovo pitao da li korisnik to sme.

Sada uvek pita. Zamislite to kao proveru karte i na blagajni i na ulazu.

## Šta se sada proverava svaki put

- **Brisanje.** Brisati mogu samo korisnici kojima ste brisanje dozvolili. To važi za pojedinačne zapise, za brisanje više zapisa odjednom i za uklanjanje priloga.
- **Kreiranje.** Korisnik koji sme da uređuje postojeće zapise, ali ne i da kreira nove, ne može da kreira zapis na mala vrata.
- **Svako u svom dvorištu.** Pravo za jednu vrstu zapisa ne može da se iskoristi za izmenu druge vrste. Korisnik koji sme da uređuje samo izlazne fakture ne može preko ekrana fakture da stigne do kupaca, podešavanja ili bilo čega drugog.
- **Pregled.** Ekrani koje korisnik ne sme da pregleda odbijaju se u svakom obliku, uključujući delove stranice koje Manager učitava zasebno.
- **Pravi poslovni subjekat.** Korisnik može da radi samo u poslovnim subjektima koje ste mu dodelili.

Ista pravila važe i za pristupne tokene koje koriste drugi programi.

## Treba li nešto da uradite?

Za gotovo sve: ažurirajte, i to je sve.

Ipak, ovo je dobar trenutak da otvorite karticu `Users` i pregledate ko šta može da radi. Vodič za [korisnike i prava](https://guides.manager.io/admin/users-and-permissions/) vodi vas kroz opcije.

::: note Za programere
Program koji se povezuje sa Managerom pomoću pristupnog tokena nastavlja da radi sve dok ostaje u okviru prava tog tokena. Ako posle ovog ažuriranja prestane da radi, znači da je kreirao ili brisao zapise iako mu to pravo nije bilo dato. Dajte tokenu pravo koje mu je potrebno. Pogledajte [vodič za API](https://guides.manager.io/admin/api/).
:::
