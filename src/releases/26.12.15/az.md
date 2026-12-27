---
title: "Daha təhlükəsiz giriş və məşğul proqramlar Manager-i daha az ləngidir"
description: "Hesabdan çıxmaq və şifrəni dəyişmək indi daxil olduğunuz bütün cihazlara təsir edir. Başqa bir proqram Manager-ə sorğu axını göndərəndə isə həmin sorğular indi növbə ilə icra olunur, beləliklə Manager-dən istifadə edən insanlar daha az ləngiyir."
strings:
  "A copy of the laptop's login": "Noutbukdakı girişin surəti"
  "Before": "Əvvəl"
  "Change password on the office computer": "Ofis kompüterində şifrəni dəyişin"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Hər cihaz yeni şifrə ilə yenidən daxil olmalıdır. Əvvəllər sıfırlama artıq daxil olmuş cihaza ümumiyyətlə təsir etmirdi."
  "Laptop": "Noutbuk"
  "Log out on the laptop": "Noutbukda hesabdan çıxın"
  "Logged in": "Daxil olub"
  "Logged out": "Çıxıb"
  "Now": "İndi"
  "Office computer": "Ofis kompüteri"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Hər cihaza nə baş verdiyini görmək üçün üçündən birini seçin."
  "Refused": "Rədd edilir"
  "Reset a forgotten password": "Unudulmuş şifrəni sıfırlayın"
  "Start again": "Yenidən başla"
  "Still works": "Hələ işləyir"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Noutbuk hər iki halda hesabdan çıxır, digər cihazlarınıza isə toxunulmur. Fərq pərdə arxasındadır: əvvəllər noutbuk sadəcə girişini unudurdu və həmin girişin surəti yenə də qəbul edilərdi. İndi girişin özü ləğv edilir."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Dəyişikliyi etdiyiniz ofis kompüteri daxil olmuş qalır. Noutbuk və telefon yeni şifrə ilə yenidən daxil olmalıdır. Əvvəllər onlar sadəcə işləməyə davam edirdi."
  "What do you do?": "Nə edirsiniz?"
  "You are logged in on three devices": "Üç cihazda daxil olmusunuz"
labels:
  "Logout": "Çıxış"
sourceHash: "3e71089c334a"
---
Manager-dən onlayn istifadə edən təşkilatlar üçün üç təkmilləşdirmə: bulud nəşri və server nəşri. İkisi girişinizi daha təhlükəsiz edir. Biri isə başqa proqramlar Manager ilə məşğul olanda insanların daha az ləngiməsini təmin edir.

## Şifrəni dəyişmək sizi digər cihazlarınızda hesabdan çıxarır

Şifrəni dəyişməyin adi səbəbi onu başqa birinin bildiyindən narahat olmaqdır. İndiyədək şifrəni dəyişmək artıq daxil olmuş şəxsə heç bir təsir göstərmirdi. O, sadəcə içəridə qalırdı.

Bu versiyadan etibarən:

- **Şifrənizi dəyişin** və bütün başqa yerlərdə hesabdan çıxarılırsınız. Dəyişikliyi etdiyiniz cihaz daxil olmuş qalır.
- **Unudulmuş şifrəni sıfırlayın** və hər yerdə hesabdan çıxarılırsınız. Yeni şifrə ilə yenidən daxil olursunuz.

Sınayın:

<div data-widget="sessions"></div>

| Siz bunu edirsiniz | Digər cihazlar əvvəl | Digər cihazlar indi |
|---|---|---|
| Şifrənizi dəyişirsiniz | Daxil olmuş qalır | Hesabdan çıxarılır |
| Unudulmuş şifrəni sıfırlayırsınız | Daxil olmuş qalır | Hesabdan çıxarılır |

::: action
Heç nəyi sazlamaq lazım deyil. Sadəcə şifrənizi dəyişdikdən sonra digər cihazlarınızda yenidən daxil olmalı olacağınızı nəzərə alın.
:::

## Çıxış sizi həqiqətən hesabdan çıxarır

`Logout` indi girişinizi yalnız istifadə etdiyiniz brauzerdə deyil, Manager-in özündə ləğv edir.

Əvvəllər brauzer sizin daxil olduğunuzu unudurdu, amma kimsə həmin girişi kopyalaya bilsəydi, Manager onu yenə də qəbul edərdi. Bunun üçün zəhmət və pis niyyət lazım idi, lakin ortaq və ya başqasından götürülmüş kompüterdə məhz bunun qarşısını almaq istəyirsiniz. İndi bunun qarşısı alınıb: hesabdan çıxan kimi həmin giriş hər yerdə bitir.

## Məşğul proqramlar Manager-i daha az ləngidir

Bir çox təşkilat Manager-ə başqa proqramlar qoşur: fakturalar yaradan internet mağaza, gecə ərzində bank əməliyyatlarını idxal edən skript. Bu proqramlar sorğuları insanın kliklədiyindən qat-qat sürətli göndərə bilir.

Manager-də işləyən insanların bunu daha az hiss etməsi üçün iki şey dəyişdi:

- **Proqramların sorğuları növbə ilə icra olunur.** Proqram serverin bir anda öhdəsindən gələ biləcəyindən çox sorğu göndərəndə artıq sorğular qısa növbədə gözləyir. Proqram cavablarını sadəcə bir az gec alır. Manager-dən brauzerdə istifadə edən insanlar isə həmin növbədə gözləmir.
- **Proqramlar daha tez tanınır.** Şifrənin yoxlanması qəsdən ləng edilib ki, onu təxmin etməyə çalışan hər kəsi ləngitsin. Əvvəllər proqram hər bir sorğuda bu yoxlamadan keçirdi. İndi Manager artıq içəri buraxdığı proqramı yadda saxlayır və yoxlama bir dəfə aparılır. Yanlış şifrələr isə yenə də hər dəfə tam yoxlanılır.

**Bu nə üçün vacibdir:** gecə idxalı və ya yüklü inteqrasiya heç vaxt ekranınızın ləng işləməsinin səbəbi olmamalıdır.

::: note Proqramçılar üçün
Bir dəfəyə yüzlərlə deyil, bir neçə sorğu göndərin. Manager çox məşğul olduğunu bildirsə (status ``429``), bir saniyə gözləyin və sorğunu yenidən göndərin. Bax: [API təlimatı](https://guides.manager.io/admin/api/).
:::
