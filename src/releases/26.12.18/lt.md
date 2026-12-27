---
title: "Atgaline data įvesti įrašai dabar matomi kiekvieną datą"
navTitle: "Atgaline data įvesti įrašai visomis datomis"
description: "Jei įvesdavote transakciją, kurios data ankstesnė už viską, kas jau buvo sąskaitoje, tarpinių datų balansuose jos galėjo trūkti. Dabar balansai teisingi kiekvieną datą."
sourceHash: "eb3049252941"
strings:
  "1 March": "Kovo 1 d."
  "10 January": "Sausio 10 d."
  "15 March": "Kovo 15 d."
  "28 February": "Vasario 28 d."
  "31 December": "Gruodžio 31 d."
  "31 January": "Sausio 31 d."
  "31 March": "Kovo 31 d."
  "A forgotten payment, entered late": "Pamirštas mokėjimas, įvestas pavėluotai"
  "Amount": "Suma"
  "Before the fix": "Prieš pataisymą"
  "Date": "Data"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Nuo kovo 1 d. sausio nuoma visada buvo įskaitoma. Klaida lietė tik ankstesnes datas."
  "Money put into the account": "Į sąskaitą įnešti pinigai"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Šią datą dar nieko nebuvo įvykę, todėl nulis yra teisingas ir anksčiau, ir dabar."
  "Now": "Dabar"
  "Rent paid (entered late)": "Sumokėta nuoma (įvesta pavėluotai)"
  "Sale received": "Gauta už pardavimą"
  "Show the balance as at": "Rodyti balansą šiai datai"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Ši data yra ankstesnė už kovo 1 d., kuri anksčiau buvo pirmoji sąskaitos diena. Manager elgėsi taip, lyg taip anksti nieko negalėjo įvykti, ir sausio nuomos neįskaitė."
  "Transaction": "Transakcija"
---
Šioje versijoje yra vienas pataisymas, skirtas retai situacijai, kai Manager rodydavo balansą, kuriame trūko jūsų įvestos transakcijos.

## Ką galėjote pastebėti

Tarkime, pirmoji banko sąskaitos transakcija yra kovo 1 d. Vėliau prisimenate nuomos mokėjimą, atliktą sausio 10 d., ir jį įvedate.

Paprašius balanso kovo pabaigoje, sausio mokėjimas jame buvo. Paprašius balanso sausio pabaigoje, Manager rodydavo nulį, lyg mokėjimo iš viso nebūtų.

| Balansas šiai datai | Prieš pataisymą | Dabar |
|---|---|---|
| Kovo 31 d. | Sausio mokėjimas įtrauktas | Sausio mokėjimas įtrauktas |
| Sausio 31 d. | Nulis | Sausio mokėjimas įtrauktas |

Pasirinkite datą ir palyginkite:

<div data-widget="early-balance"></div>

Lygiai taip pat galėjo būti netiksli ir laikotarpio ataskaita, jei laikotarpis prasidėdavo tame ankstyvame tarpsnyje.

## Kam tai galėjo nutikti

Tik tuo atveju, jei įvedėte ką nors, kieno data yra *ankstesnė* už anksčiausią toje sąskaitoje jau esančią transakciją, o paskui žiūrėjote į tarpinę datą. Dažniausiai taip nutinka, kai tik pradedate naudotis Manager ir savo istoriją vedate ne iš eilės arba kai taisote ką nors iš laikų, kai apskaitos dar nevedėte.

Tai nebuvo susiję vien su banko sąskaitomis. Tas pats galėjo nutikti bet kurioje sąskaitoje, taip pat darbuotojų, ilgalaikio turto ir inventoriaus elementų balansuose.

## Jūsų duomenys visada buvo saugūs

Niekas nedingo ir nebuvo išsaugota neteisingai. Transakcija buvo išsaugota lygiai tokia, kokią ją įvedėte. Kad balansai atsirastų akimirksniu, Manager nuolat saugo tarpines sumas, ir viena iš tų sumų ankstyvoms datoms neįskaitė naujo įrašo.

## Kas pasikeitė

Dabar Manager atgaline data įvestą įrašą iš karto įskaito kiekvieną datą, pradedant nuo jo datos. Atnaujinus programą nieko daryti nereikia.
