---
title: "Geçmiş tarihli kayıtlar artık her tarihte görünüyor"
navTitle: "Geçmiş tarihli kayıtlar her tarihte"
description: "Bir hesapta zaten bulunan her şeyden daha eski tarihli bir işlem girdiyseniz, aradaki tarihlerin bakiyeleri bu işlemi içermeyebiliyordu. Artık bakiyeler her tarihte doğru."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 Mart"
  "10 January": "10 Ocak"
  "15 March": "15 Mart"
  "28 February": "28 Şubat"
  "31 December": "31 Aralık"
  "31 January": "31 Ocak"
  "31 March": "31 Mart"
  "A forgotten payment, entered late": "Unutulmuş, geç girilmiş bir ödeme"
  "Amount": "Tutar"
  "Before the fix": "Düzeltmeden önce"
  "Date": "Tarih"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "1 Mart'tan itibaren Ocak kirası her zaman hesaba katılıyordu. Yalnızca daha önceki tarihler etkilenmişti."
  "Money put into the account": "Hesaba yatırılan para"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Bu tarihte henüz hiçbir şey olmamıştı, bu yüzden sıfır önceden de şimdi de doğru."
  "Now": "Şimdi"
  "Rent paid (entered late)": "Ödenen kira (geç girildi)"
  "Sale received": "Satış tahsilatı"
  "Show the balance as at": "Şu tarihteki bakiyeyi göster"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Bu tarih, eskiden hesabın ilk günü olan 1 Mart'tan önce. Manager o kadar erken bir tarihte hiçbir şey olamazmış gibi davranıyor ve Ocak kirasını dışarıda bırakıyordu."
  "Transaction": "İşlem"
---
Bu sürümde tek bir düzeltme var. Manager'ın, girdiğiniz bir işlemi içermeyen bir bakiye gösterdiği nadir bir durumla ilgili.

## Neyle karşılaşmış olabilirsiniz

Diyelim ki bir banka hesabının ilk işlemi 1 Mart tarihli. Sonradan 10 Ocak'ta yapılmış bir kira ödemesini hatırlıyor ve onu giriyorsunuz.

Mart sonundaki bakiyeyi istediğinizde Ocak ödemesi oradaydı. Ocak sonundaki bakiyeyi istediğinizde ise Manager, ödeme hiç yokmuş gibi sıfır gösteriyordu.

| Şu tarihteki bakiye | Düzeltmeden önce | Şimdi |
|---|---|---|
| 31 Mart | Ocak ödemesini içerir | Ocak ödemesini içerir |
| 31 Ocak | Sıfır | Ocak ödemesini içerir |

Bir tarih seçin ve karşılaştırın:

<div data-widget="early-balance"></div>

Bir döneme ait rapor da, dönem o erken aralıkta başlıyorsa aynı şekilde yanlış çıkabiliyordu.

## Kimler karşılaşmış olabilir

Yalnızca, o hesapta zaten bulunan en eski işlemden *daha önceki* bir tarihe kayıt girdiyseniz ve ardından aradaki bir tarihe baktıysanız. Bu çoğunlukla Manager'da yeniyken geçmiş kayıtlarınızı sırasız girdiğinizde ya da defterlerinizin başlangıcından önceki bir şeyi düzelttiğinizde olur.

Sorun banka hesaplarıyla sınırlı değildi. Aynısı her hesapta, ayrıca personellerin, duran varlıkların ve envanter ürünlerinin bakiyelerinde de olabiliyordu.

## Verileriniz her zaman güvendeydi

Hiçbir şey kaybolmadı, hiçbir şey yanlış kaydedilmedi. İşlem tam girdiğiniz gibi kaydedildi. Manager, bakiyeler anında görünsün diye ara toplamlar tutar. Bu toplamlardan biri, erken tarihler için yeni kaydı gözden kaçırıyordu.

## Ne değişti

Manager artık geçmiş tarihli bir kaydı, taşıdığı tarihten itibaren her tarihte ve hemen hesaba katıyor. Güncellemeden sonra yapmanız gereken hiçbir şey yok.
