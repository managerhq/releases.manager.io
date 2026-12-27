---
title: "Foydalanuvchi ruxsatlari endi ko'proq joyda qo'llanadi"
description: "Bir nechta foydalanuvchisi bor bizneslar uchun xavfsizlik yangilanishi. Bir necha joyda Manager foydalanuvchiga unga ruxsat etilmagan narsani taklif qilmaslikka tayanar edi. Endi u so'rov yetib kelganda siz qo'ygan cheklovlarni qayta tekshiradi."
labels:
  "Delete": "O'chirish"
  "Users": "Foydalanuvchilar"
sourceHash: "097f54acedef"
---
Agar Manager'dan xodimlaringiz yoki buxgalteringiz bilan birga foydalansangiz, har bir kishi nimani ko'rishi va nima qilishi mumkinligini o'zingiz hal qilasiz. Bu reliz o'sha cheklovlar odamlar odatda ishlatadigan ekranlarda amal qilgan, lekin Manager'ga to'g'ridan-to'g'ri yuborilgan so'rovga nisbatan amal qilmagan bir nechta bo'shliqni yopadi.

Yangilaganingizdan keyin hech narsa boshqacha ko'rinmaydi va hech kim o'ziga berilgan ruxsatni yo'qotmaydi.

::: action
Agar server nashrini ishlatsangiz va cheklangan ruxsatli foydalanuvchilaringiz bo'lsa, shu versiyaga yangilang. Bulutli nashr allaqachon yangilangan. Ish stoli nashrida bitta foydalanuvchi bor va bu unga taalluqli emas.
:::

## Nima kuchaytirildi

Foydalanuvchiga biror ishni qilish mumkin bo'lmasa, Manager uni taklif qilmaydi: yorliq yo'q bo'ladi yoki `Delete` tugmasi ko'rinmaydi. Manager'dan odatdagidek foydalanadigan har bir kishi uchun bu yetarli.

Lekin qat'iyatli va texnikadan biroz xabari bor odam tugmalardan foydalanishga majbur emas. U Manager'ga uning o'zi hech qachon taklif qilmagan so'rovni yuborishi mumkin edi. Bir necha joyda Manager tugma yo'qligiga tayanib, foydalanuvchiga ruxsat bor-yo'qligini qayta so'ramas edi.

O'sha joylarda u endi so'raydi. Buni chiptani faqat kassada emas, eshik oldida ham tekshirishga o'xshatish mumkin.

## Endi nima tekshiriladi

- **O'chirish.** Faqat siz o'chirishga ruxsat bergan foydalanuvchilar o'chira oladi. Bu alohida yozuvlarga, bir nechtasini birdaniga o'chirishga va ilovalarni olib tashlashga taalluqli.
- **Yaratish.** Mavjud yozuvlarni tahrirlashi mumkin, lekin yangisini yarata olmaydigan foydalanuvchi aylanma yo'l bilan yozuv yarata olmaydi.
- **Har kim o'z doirasida.** Bir turdagi yozuvga berilgan ruxsatdan boshqa turdagisini o'zgartirish uchun foydalanib bo'lmaydi. Faqat savdo hisob fakturalarini tahrirlashi mumkin bo'lgan foydalanuvchi faktura ekrani orqali mijozlarga, sozlamalarga yoki boshqa biror narsaga yeta olmaydi.
- **Ko'rish.** Foydalanuvchi ko'rishi mumkin bo'lmagan ekran endi uning faqat bir qismi so'ralganda ham rad etiladi, masalan Manager alohida yuklaydigan sahifa qismlari.
- **To'g'ri biznes.** Foydalanuvchi faqat siz unga biriktirgan bizneslarda ishlay oladi.

Xuddi shu qoidalar boshqa dasturlar ishlatadigan kirish tokenlariga ham tegishli.

## Biror narsa qilishingiz kerakmi?

Deyarli hamma uchun: yangilang, bor-yo'g'i shu.

Shunday bo'lsa-da, `Users` bo'limini ochib, kim nima qila olishini ko'zdan kechirish uchun hozir yaxshi fursat. [Foydalanuvchilar va ruxsatlar](https://guides.manager.io/admin/users-and-permissions/) haqidagi qo'llanma imkoniyatlarni birma-bir tushuntiradi.

::: note Dasturchilar uchun
Manager'ga kirish tokeni bilan ulanadigan dastur shu tokenning ruxsatlari doirasida qolar ekan, ishlashda davom etadi. Agar u bu yangilanishdan keyin to'xtab qolsa, demak u yozuvlarni bunga ruxsat berilmagan holda yaratgan yoki o'chirgan. Tokenga kerakli ruxsatni bering. [API qo'llanmasiga](https://guides.manager.io/admin/api/) qarang.
:::
