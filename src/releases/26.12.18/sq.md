---
title: "Regjistrimet me datë të mëparshme tani shfaqen në çdo datë"
navTitle: "Regjistrimet me datë të mëparshme"
description: "Nëse keni regjistruar një transaksion me datë më të hershme se gjithçka që ishte tashmë në një llogari, gjendjet për datat ndërmjet mund të mos e përfshinin. Tani janë të sakta në çdo datë."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 mars"
  "10 January": "10 janar"
  "15 March": "15 mars"
  "28 February": "28 shkurt"
  "31 December": "31 dhjetor"
  "31 January": "31 janar"
  "31 March": "31 mars"
  "A forgotten payment, entered late": "Një pagesë e harruar, e regjistruar me vonesë"
  "Amount": "Vlera"
  "Before the fix": "Para rregullimit"
  "Date": "Data"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Nga 1 marsi e tutje, qiraja e janarit llogaritej gjithmonë. Prekeshin vetëm datat më të hershme."
  "Money put into the account": "Para të futura në llogari"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Në këtë datë ende nuk kishte ndodhur asgjë, prandaj zeroja është e saktë, më parë dhe tani."
  "Now": "Tani"
  "Rent paid (entered late)": "Qira e paguar (e regjistruar me vonesë)"
  "Sale received": "Arkëtim nga shitja"
  "Show the balance as at": "Shfaq gjendjen më datë"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Kjo datë është para 1 marsit, që më parë ishte dita e parë e llogarisë. Manager-i sillej sikur asgjë nuk mund të kishte ndodhur kaq herët dhe e linte jashtë qiranë e janarit."
  "Transaction": "Transaksion"
---
Një rregullim në këtë version, për një situatë të rrallë ku Manager-i shfaqte një gjendje pa një transaksion që e kishit regjistruar.

## Çfarë mund të keni parë

Le të themi se transaksioni i parë i një llogarie bankare mban datën 1 mars. Më vonë ju kujtohet një pagesë qiraje e 10 janarit dhe e regjistroni.

Po të kërkonit gjendjen në fund të marsit, pagesa e janarit ishte aty. Po të kërkonit gjendjen në fund të janarit, Manager-i shfaqte zero, sikur pagesa të mos ekzistonte.

| Gjendja më datë | Para rregullimit | Tani |
|---|---|---|
| 31 mars | Përfshin pagesën e janarit | Përfshin pagesën e janarit |
| 31 janar | Zero | Përfshin pagesën e janarit |

Zgjidhni një datë dhe krahasoni:

<div data-widget="early-balance"></div>

Një raport për një periudhë mund të dilte i pasaktë në të njëjtën mënyrë, kur periudha fillonte në atë kohë të hershme.

## Kujt mund t'i ndodhte

Vetëm nëse keni regjistruar diçka me datë *para* transaksionit më të hershëm që ishte tashmë në atë llogari dhe pastaj keni parë një datë ndërmjet. Kjo ndodh kryesisht kur jeni të rinj në Manager dhe e regjistroni historikun pa radhë, ose kur korrigjoni diçka nga koha para se të fillonin librat tuaj.

Nuk kufizohej te llogaritë bankare. E njëjta gjë mund të ndodhte me çdo llogari, si dhe me gjendjet e punëtorëve, të aseteve fikse dhe të artikujve të stokut.

## Të dhënat tuaja ishin gjithmonë të sigurta

Asgjë nuk humbi dhe asgjë nuk u ruajt gabim. Transaksioni u ruajt pikërisht ashtu siç e regjistruat. Manager-i mban totale rrjedhëse, që gjendjet të shfaqen menjëherë, dhe njëri nga ato totale e anashkalonte regjistrimin e ri për datat e hershme.

## Çfarë ndryshoi

Manager-i tani e llogarit një regjistrim me datë të mëparshme në çdo datë, duke filluar nga dita që mban, dhe këtë e bën menjëherë. Pas përditësimit nuk keni nevojë të bëni asgjë.
