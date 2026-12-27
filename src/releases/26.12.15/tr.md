---
title: "Daha güvenli oturumlar, meşgul programlar da Manager'ı daha az yavaşlatıyor"
description: "Çıkış yapmak ve parolanızı değiştirmek artık oturum açtığınız tüm cihazlarda geçerli oluyor. Başka bir program Manager'a istek yağdırdığında da bu istekler artık sıraya giriyor, böylece Manager'ı kullanan kişiler daha az bekliyor."
strings:
  "A copy of the laptop's login": "Dizüstü bilgisayardaki oturumun bir kopyası"
  "Before": "Önceden"
  "Change password on the office computer": "Ofis bilgisayarında parolayı değiştir"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Her cihazda yeni parolayla yeniden oturum açılması gerekir. Önceden, zaten oturumu açık olan bir cihaz sıfırlamadan hiç etkilenmiyordu."
  "Laptop": "Dizüstü bilgisayar"
  "Log out on the laptop": "Dizüstü bilgisayarda çıkış yap"
  "Logged in": "Oturum açık"
  "Logged out": "Oturum kapalı"
  "Now": "Şimdi"
  "Office computer": "Ofis bilgisayarı"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Her cihaza ne olduğunu görmek için üçünden birini seçin."
  "Refused": "Reddedildi"
  "Reset a forgotten password": "Unutulan parolayı sıfırla"
  "Start again": "Baştan başla"
  "Still works": "Hâlâ çalışıyor"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Dizüstü bilgisayarın oturumu her iki durumda da kapanır, diğer cihazlarınıza dokunulmaz. Fark perde arkasında: önceden dizüstü bilgisayar yalnızca oturumunu unutuyordu ve o oturumun bir kopyası yine kabul edilirdi. Artık oturumun kendisi iptal ediliyor."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Değişikliği yaptığınız ofis bilgisayarında oturum açık kalır. Dizüstü bilgisayarda ve telefonda yeni parolayla yeniden oturum açılması gerekir. Önceden hiçbir şey olmamış gibi devam ediyorlardı."
  "What do you do?": "Ne yapıyorsunuz?"
  "You are logged in on three devices": "Üç cihazda oturumunuz açık"
labels:
  "Logout": "Çıkış"
sourceHash: "3e71089c334a"
---
Manager'ı çevrimiçi kullanan şirketler için üç iyileştirme: bulut sürümü ve sunucu sürümü. İkisi oturumunuzu daha güvenli hale getiriyor. Biri de, başka programlar Manager'la meşgulken insanların daha az beklemesini sağlıyor.

## Parolanızı değiştirmek diğer cihazlarınızdaki oturumları kapatır

Parola değiştirmenin en yaygın nedeni, onu başka birinin bildiğinden endişe etmektir. Şimdiye kadar parolayı değiştirmek, zaten oturum açmış olan birine hiçbir şey yapmıyordu. O kişi içeride kalmaya devam ediyordu.

Bu sürümden itibaren:

- **Parolanızı değiştirirsiniz** ve diğer her yerde oturumunuz kapatılır. Değişikliği yaptığınız cihazda oturumunuz açık kalır.
- **Unuttuğunuz parolayı sıfırlarsınız** ve her yerde oturumunuz kapatılır. Yeni parolayla yeniden oturum açarsınız.

Deneyin:

<div data-widget="sessions"></div>

| Siz bunu yaparsınız | Diğer cihazlar, önceden | Diğer cihazlar, şimdi |
|---|---|---|
| Parolanızı değiştirirsiniz | Oturum açık kalır | Oturum kapatılır |
| Unuttuğunuz parolayı sıfırlarsınız | Oturum açık kalır | Oturum kapatılır |

::: action
Ayarlamanız gereken bir şey yok. Yalnızca, parolanızı değiştirdikten sonra diğer cihazlarınızda yeniden oturum açmanız gerekeceğini bilin.
:::

## Çıkış yapmak gerçekten çıkış yapar

`Logout` artık oturumunuzu yalnızca kullandığınız tarayıcıda değil, Manager'ın kendisinde de sonlandırıyor.

Önceden tarayıcı oturum açtığınızı unutuyordu, ama biri o oturumu kopyalamayı başarmış olsaydı Manager aynı oturumu yine kabul ederdi. Bunun için emek ve kötü niyet gerekiyordu, ama paylaşılan veya ödünç alınan bir bilgisayarda tam da ihtimal dışı bırakmak isteyeceğiniz şey budur. Artık ihtimal dışı: çıkış yaptığınız anda o oturum her yerde sona erer.

## Meşgul programlar Manager'ı daha az yavaşlatır

Pek çok şirket Manager'a başka yazılımlar bağlar: fatura oluşturan bir internet mağazası, gece boyunca banka işlemlerini içe aktaran bir betik. Bu programlar, bir insanın tıklayabileceğinden çok daha hızlı istek gönderebilir.

Manager'da çalışan kişiler bunu daha az hissetsin diye iki şey değişti:

- **Programlardan gelen istekler sıraya girer.** Bir program sunucunun aynı anda kaldırabileceğinden fazlasını gönderdiğinde, fazla istekler kısa bir kuyrukta bekler. Program yanıtlarını yalnızca biraz daha geç alır. Manager'ı tarayıcıda kullanan kişiler o kuyrukta beklemez.
- **Programlar daha hızlı tanınır.** Parola kontrolü, parolayı tahmin etmeye çalışanları yavaşlatmak için bilerek yavaştır. Eskiden bir program her bir istekte bu kontrolden geçerdi. Artık Manager daha önce içeri aldığı programı hatırlıyor, böylece kontrol bir kez yapılıyor. Yanlış parolalar yine her seferinde eksiksiz kontrol edilir.

**Bu neden önemli:** gece yapılan bir içe aktarma veya yoğun çalışan bir entegrasyon, ekranınızın yavaşlamasının nedeni asla olmamalı.

::: note Geliştiriciler için
Bir seferde yüzlerce değil, birkaç istek gönderin. Manager çok meşgul olduğunu bildirirse (durum kodu ``429``), bir saniye bekleyip isteği yeniden gönderin. Bkz. [API rehberi](https://guides.manager.io/admin/api/).
:::
