---
title: "Kullanıcı yetkileri artık daha fazla yerde uygulanıyor"
description: "Birden fazla kullanıcısı olan şirketler için bir güvenlik güncellemesi. Manager birkaç yerde, kullanıcıya yapmasına izin verilmeyen şeyi sunmamaya güveniyordu. Artık istek ulaştığında belirlediğiniz sınırları yeniden kontrol ediyor."
labels:
  "Delete": "Sil"
  "Users": "Kullanıcılar"
sourceHash: "097f54acedef"
---
Manager'ı çalışanlarınızla veya muhasebecinizle paylaşıyorsanız, her kişinin neyi görebileceğine ve neyi yapabileceğine siz karar verirsiniz. Bu sürüm, bu sınırların insanların normalde kullandığı ekranlarda geçerli olduğu, ama doğrudan Manager'a gönderilen bir isteğe karşı geçerli olmadığı birkaç açığı kapatıyor.

Güncellemeden sonra hiçbir şey farklı görünmez ve kimse kendisine verilen erişimi kaybetmez.

::: action
Sunucu sürümünü kullanıyorsanız ve sınırlı erişime sahip kullanıcılarınız varsa bu sürüme güncelleyin. Bulut sürümü zaten güncel. Masaüstü sürümünde tek kullanıcı vardır ve bu sürüm etkilenmez.
:::

## Neler sıkılaştırıldı

Bir kullanıcının bir şeyi yapmasına izin verilmiyorsa Manager bunu ona sunmaz: sekme yoktur ya da `Delete` düğmesi orada değildir. Manager'ı normal şekilde kullanan herkes için bu yeterlidir.

Ama biraz teknik bilgisi olan kararlı biri düğmeleri kullanmak zorunda değildir. Manager'a, kendisine hiç sunulmamış bir istek gönderebilirdi. Manager birkaç yerde düğmenin olmamasına güveniyor ve kullanıcının yetkisi olup olmadığını yeniden sormuyordu.

O yerlerde artık soruyor. Bunu, bileti yalnızca gişede değil, kapıda da kontrol etmek gibi düşünün.

## Artık kontrol edilenler

- **Silme.** Yalnızca silmesine izin verdiğiniz kullanıcılar silebilir. Buna tek tek kayıtlar, birden fazla kaydı aynı anda silmek ve ek dosyaları kaldırmak da dahildir.
- **Oluşturma.** Mevcut kayıtları düzenleyebilen ama yeni kayıt oluşturamayan bir kullanıcı, arka kapıdan kayıt oluşturamaz.
- **Herkes kendi alanında.** Bir kayıt türü için verilen yetki, başka bir türü değiştirmek için kullanılamaz. Yalnızca satış faturalarını düzenleyebilen bir kullanıcı, fatura ekranı üzerinden müşterilere, ayarlara veya başka bir şeye ulaşamaz.
- **Görüntüleme.** Bir kullanıcının görüntülemesine izin verilmeyen bir ekran, artık yalnızca bir bölümü istendiğinde de reddedilir; örneğin Manager'ın ayrı olarak yüklediği sayfa bölümleri.
- **Doğru şirket.** Bir kullanıcı yalnızca kendisine atadığınız şirketlerde çalışabilir.

Aynı kurallar, başka programların kullandığı erişim tokenleri için de geçerlidir.

## Bir şey yapmanız gerekiyor mu?

Neredeyse herkes için: güncelleyin, hepsi bu.

Yine de `Users` sekmesini açıp kimin neyi yapabildiğine göz atmak için iyi bir fırsat. [Kullanıcılar ve yetkiler](https://guides.manager.io/admin/users-and-permissions/) rehberi seçenekleri adım adım anlatıyor.

::: note Geliştiriciler için
Manager'a erişim tokeniyle bağlanan bir program, o tokenin yetkileri içinde kaldığı sürece çalışmaya devam eder. Bu güncellemeden sonra duruyorsa, kendisine o yetki verilmeden kayıt oluşturuyor veya siliyordu demektir. Tokene ihtiyaç duyduğu yetkiyi verin. Bkz. [API rehberi](https://guides.manager.io/admin/api/).
:::
