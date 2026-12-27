---
title: "Xavfsizroq kirish, band dasturlar esa Manager'ni kamroq sekinlashtiradi"
description: "Tizimdan chiqish va parolni o'zgartirish endi siz kirgan har bir qurilmaga ta'sir qiladi. Boshqa dastur Manager'ga so'rovlarni yog'dirib yuborganda esa bu so'rovlar endi navbat bilan bajariladi, shuning uchun Manager'dan foydalanayotgan odamlar kamroq kutib qoladi."
strings:
  "A copy of the laptop's login": "Noutbukdagi kirishning nusxasi"
  "Before": "Avval"
  "Change password on the office computer": "Ofis kompyuterida parolni o'zgartirish"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Har bir qurilma yangi parol bilan qaytadan kirishi kerak. Avval tizimga allaqachon kirgan qurilmaga parolni tiklash umuman ta'sir qilmas edi."
  "Laptop": "Noutbuk"
  "Log out on the laptop": "Noutbukda tizimdan chiqish"
  "Logged in": "Tizimda"
  "Logged out": "Tizimdan chiqqan"
  "Now": "Endi"
  "Office computer": "Ofis kompyuteri"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Har bir qurilma bilan nima bo'lishini ko'rish uchun uchtasidan birini tanlang."
  "Refused": "Rad etildi"
  "Reset a forgotten password": "Unutilgan parolni tiklash"
  "Start again": "Qaytadan boshlash"
  "Still works": "Hali ham ishlaydi"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Noutbuk har ikki holatda ham tizimdan chiqadi, boshqa qurilmalaringizga esa tegilmaydi. Farq parda ortida: avval noutbuk o'z kirishini shunchaki unutardi va o'sha kirishning nusxasi baribir qabul qilingan bo'lardi. Endi kirishning o'zi bekor qilinadi."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "O'zgartirishni amalga oshirgan ofis kompyuteringiz tizimda qoladi. Noutbuk va telefon yangi parol bilan qaytadan kirishi kerak. Avval ular shunchaki ishlashda davom etaverardi."
  "What do you do?": "Nima qilasiz?"
  "You are logged in on three devices": "Siz uchta qurilmada tizimga kirgansiz"
labels:
  "Logout": "Chiqish"
sourceHash: "3e71089c334a"
---
Manager'dan onlayn foydalanadigan bizneslar uchun uchta yaxshilanish: bulutli nashr va server nashri. Ikkitasi tizimga kirishingizni xavfsizroq qiladi. Bittasi tufayli boshqa dasturlar Manager bilan band bo'lgan paytda odamlar kamroq kutib qoladi.

## Parolni o'zgartirish boshqa qurilmalaringizni tizimdan chiqaradi

Parolni o'zgartirishning odatiy sababi uni boshqa birov bilib qolgan bo'lishi mumkinligidan xavotirdir. Shu paytgacha parolni o'zgartirish allaqachon tizimga kirib olgan odamga hech qanday ta'sir qilmas edi. U shunchaki tizimda qolaverardi.

Shu versiyadan boshlab:

- **Parolingizni o'zgartirsangiz**, boshqa hamma joyda tizimdan chiqarilasiz. O'zgartirishni amalga oshirgan qurilmangiz tizimda qoladi.
- **Unutilgan parolni tiklasangiz**, hamma joyda tizimdan chiqarilasiz. Yangi parol bilan qaytadan kirasiz.

Sinab ko'ring:

<div data-widget="sessions"></div>

| Siz nima qilasiz | Boshqa qurilmalar avval | Boshqa qurilmalar endi |
|---|---|---|
| Parolingizni o'zgartirasiz | Tizimda qoladi | Tizimdan chiqariladi |
| Unutilgan parolni tiklaysiz | Tizimda qoladi | Tizimdan chiqariladi |

::: action
Hech narsani sozlash shart emas. Faqat parolni o'zgartirganingizdan keyin boshqa qurilmalaringizda qaytadan kirish kerak bo'lishini bilib qo'ying.
:::

## Tizimdan chiqish endi chinakam chiqish

`Logout` endi kirishingizni faqat siz ishlatayotgan brauzerda emas, balki Manager'ning o'zida bekor qiladi.

Avval brauzer sizning tizimga kirganingizni unutardi, lekin kimdir o'sha kirishni nusxalab olishga ulgurgan bo'lsa, Manager uni baribir qabul qilgan bo'lardi. Buning uchun harakat va yomon niyat kerak edi, ammo umumiy yoki vaqtincha olingan kompyuterda aynan shuning oldini olishni xohlaysiz. Endi buning oldi olindi: tizimdan chiqdingizmi, o'sha kirish hamma joyda tugaydi.

## Band dasturlar Manager'ni kamroq sekinlashtiradi

Ko'p bizneslar Manager'ga boshqa dasturlarni ulaydi: fakturalar yaratadigan internet-do'kon, tunda bank operatsiyalarini import qiladigan skript. Bunday dasturlar so'rovlarni odam sichqonchani bosganidan ancha tez yubora oladi.

Manager'da ishlayotgan odamlar buni kamroq sezishi uchun ikki narsa o'zgardi:

- **Dasturlarning so'rovlari navbat bilan bajariladi.** Dastur server bir vaqtda uddalay oladiganidan ko'proq so'rov yuborsa, ortiqcha so'rovlar qisqa navbatda kutadi. Dastur javoblarini shunchaki biroz kechroq oladi. Manager'dan brauzerda foydalanayotgan odamlar bu navbatda kutmaydi.
- **Dasturlar tezroq taniladi.** Parolni tekshirish ataylab sekin qilingan, shunda uni taxmin qilib topishga urinayotgan odamning ishi sekinlashadi. Ilgari dastur har bir so'rovda shu tekshiruvdan o'tar edi. Endi Manager bir marta ichkariga kiritgan dasturini eslab qoladi, shuning uchun tekshiruv bir marta bajariladi. Noto'g'ri parollar esa hali ham har safar to'liq tekshiriladi.

**Bu nega muhim:** tungi import yoki band integratsiya hech qachon ekraningiz sekin ishlashiga sabab bo'lmasligi kerak.

::: note Dasturchilar uchun
So'rovlarni yuzlab emas, bir nechtadan yuboring. Agar Manager juda band ekanini bildirsa (holat ``429``), bir soniya kuting va so'rovni qayta yuboring. [API qo'llanmasiga](https://guides.manager.io/admin/api/) qarang.
:::
