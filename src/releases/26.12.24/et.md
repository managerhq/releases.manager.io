---
title: "Kasutajaõigusi jõustatakse nüüd rohkemates kohtades"
description: "Turvauuendus ettevõtetele, kus on rohkem kui üks kasutaja. Mitmes kohas lootis Manager sellele, et ta ei paku kasutajale seda, mida kasutaja teha ei tohi. Nüüd kontrollib ta teie seatud piire uuesti, kui päring kohale jõuab."
labels:
  "Delete": "Kustuta"
  "Users": "Kasutajad"
sourceHash: "097f54acedef"
---
Kui jagate Manageri töötajate või raamatupidajaga, otsustate teie, mida keegi näha ja teha tohib. See väljalase sulgeb mitu lünka, kus need piirid pidasid nendes vaadetes, mida inimesed tavaliselt kasutavad, kuid mitte otse Managerile saadetud päringu puhul.

Pärast uuendamist ei näe miski teistsugune välja ja keegi ei kaota juurdepääsu, mis talle on antud.

::: action
Kui kasutate serveriversiooni ja teil on piiratud juurdepääsuga kasutajaid, uuendage sellele versioonile. Pilveversioon on juba ajakohane. Töölauaversioonil on üks kasutaja ja seda see ei puuduta.
:::

## Mida karmistati

Kui kasutajal pole lubatud midagi teha, siis Manager seda ei paku: vahekaart puudub või nuppu `Delete` ei ole. See toimib kõigi puhul, kes kasutavad Manageri tavapärasel viisil.

Aga sihikindel ja mõningate tehniliste oskustega inimene ei pea nuppe kasutama. Ta võis saata Managerile päringu, mida talle kunagi ei pakutud. Mitmes kohas lootis Manager puuduvale nupule ega küsinud uuesti, kas kasutajal on selleks luba.

Nendes kohtades küsib ta nüüd. Mõelge sellest nii, et piletit kontrollitakse nii kassas kui ka uksel.

## Mida nüüd kontrollitakse

- **Kustutamine.** Kustutada saavad ainult need kasutajad, kellele olete kustutamise lubanud. See hõlmab üksikuid kirjeid, mitme kirje korraga kustutamist ja manuste eemaldamist.
- **Loomine.** Kasutaja, kes tohib olemasolevaid kirjeid muuta, kuid mitte uusi luua, ei saa kirjet luua tagaukse kaudu.
- **Igaüks püsib oma rajal.** Üht liiki kirjete jaoks antud luba ei saa kasutada teist liiki kirjete muutmiseks. Kasutaja, kes tohib muuta ainult müügiarveid, ei pääse arvevaate kaudu klientide, seadete ega millegi muu juurde.
- **Vaatamine.** Vaade, mida kasutaja näha ei tohi, keelatakse nüüd ka siis, kui küsitakse ainult osa sellest, näiteks neid lehe osi, mille Manager laadib eraldi.
- **Õige ettevõte.** Kasutaja saab töötada ainult nendes ettevõtetes, mille olete talle määranud.

Samad reeglid kehtivad juurdepääsulubadele, mida kasutavad teised programmid.

## Kas peate midagi tegema?

Peaaegu kõigi jaoks: uuendage ja ongi kõik.

Siiski on praegu hea hetk avada `Users` ja vaadata üle, kes mida teha saab. Juhend [kasutajate ja õiguste](https://guides.manager.io/admin/users-and-permissions/) kohta tutvustab võimalusi samm-sammult.

::: note Arendajatele
Programm, mis ühendub Manageriga juurdepääsuloa abil, töötab edasi seni, kuni see püsib selle loa õiguste piires. Kui see pärast uuendust enam ei tööta, siis lõi või kustutas see kirjeid ilma, et talle oleks selleks õigus antud. Andke juurdepääsuloale õigus, mida see vajab. Vaadake [API juhendit](https://guides.manager.io/admin/api/).
:::
