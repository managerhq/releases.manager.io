---
title: "Kullanıcı yetkileri artık açık kapı bırakmıyor"
navTitle: "Açık kapı bırakmayan kullanıcı yetkileri"
description: "Birden fazla kullanıcısı olan şirketler için bir güvenlik güncellemesi. Her kullanıcı için belirlediğiniz sınırlar, istek Manager'a hangi yoldan ulaşırsa ulaşsın artık her seferinde yeniden kontrol ediliyor."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Sil"
  "Users": "Kullanıcılar"
---
Manager'ı çalışanlarınızla veya muhasebecinizle paylaşıyorsanız, her kişinin neyi görebileceğine ve neyi yapabileceğine siz karar verirsiniz. Bu sürüm, bu sınırların yalnızca insanların normalde kullandığı ekranlarda değil, her durumda geçerli olmasını sağlıyor.

Güncellemeden sonra hiçbir şey farklı görünmez ve kimse kendisine verilen erişimi kaybetmez.

::: action
Sunucu sürümünü kullanıyorsanız ve sınırlı erişime sahip kullanıcılarınız varsa bu sürüme güncelleyin. Bulut sürümü zaten güncel. Masaüstü sürümünde tek kullanıcı vardır ve bu sürüm etkilenmez.
:::

## Neler sıkılaştırıldı

Bir kullanıcının bir şeyi yapmasına izin verilmiyorsa Manager bunu ona sunmaz: sekme yoktur ya da `Delete` düğmesi orada değildir. Manager'ı normal şekilde kullanan herkes için bu yeterlidir.

Ama biraz teknik bilgisi olan kararlı biri düğmeleri kullanmak zorunda değildir. Manager'a, kendisine hiç sunulmamış bir istek gönderebilirdi. Manager birkaç yerde düğmenin olmamasına güveniyor ve kullanıcının yetkisi olup olmadığını yeniden sormuyordu.

Artık her zaman soruyor. Bunu, bileti yalnızca gişede değil, kapıda da kontrol etmek gibi düşünün.

## Artık her seferinde kontrol edilenler

- **Silme.** Yalnızca silmesine izin verdiğiniz kullanıcılar silebilir. Buna tek tek kayıtlar, birden fazla kaydı aynı anda silmek ve ek dosyaları kaldırmak da dahildir.
- **Oluşturma.** Mevcut kayıtları düzenleyebilen ama yeni kayıt oluşturamayan bir kullanıcı, arka kapıdan kayıt oluşturamaz.
- **Herkes kendi alanında.** Bir kayıt türü için verilen yetki, başka bir türü değiştirmek için kullanılamaz. Yalnızca satış faturalarını düzenleyebilen bir kullanıcı, fatura ekranı üzerinden müşterilere, ayarlara veya başka bir şeye ulaşamaz.
- **Görüntüleme.** Bir kullanıcının görüntülemesine izin verilmeyen ekranlar, Manager'ın ayrı olarak yüklediği sayfa bölümleri de dahil, her biçimde reddedilir.
- **Doğru şirket.** Bir kullanıcı yalnızca kendisine atadığınız şirketlerde çalışabilir.

Aynı kurallar, başka programların kullandığı erişim tokenleri için de geçerlidir.

## Bir şey yapmanız gerekiyor mu?

Neredeyse herkes için: güncelleyin, hepsi bu.

Yine de `Users` sekmesini açıp kimin neyi yapabildiğine göz atmak için iyi bir fırsat. [Kullanıcılar ve yetkiler](https://guides.manager.io/admin/users-and-permissions/) rehberi seçenekleri adım adım anlatıyor.

::: note Geliştiriciler için
Manager'a erişim tokeniyle bağlanan bir program, o tokenin yetkileri içinde kaldığı sürece çalışmaya devam eder. Bu güncellemeden sonra duruyorsa, kendisine o yetki verilmeden kayıt oluşturuyor veya siliyordu demektir. Tokene ihtiyaç duyduğu yetkiyi verin. Bkz. [API rehberi](https://guides.manager.io/admin/api/).
:::
