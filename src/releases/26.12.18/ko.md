---
title: "날짜를 소급해 입력한 항목이 이제 모든 날짜에 반영됩니다"
navTitle: "소급 입력 항목이 모든 날짜에 반영"
description: "계정에 이미 있는 어떤 거래보다 이른 날짜로 거래를 입력하면, 그 사이 날짜의 잔액에서 해당 거래가 빠질 수 있었습니다. 이제 모든 날짜의 잔액이 정확합니다."
sourceHash: "eb3049252941"
strings:
  "1 March": "3월 1일"
  "10 January": "1월 10일"
  "15 March": "3월 15일"
  "28 February": "2월 28일"
  "31 December": "12월 31일"
  "31 January": "1월 31일"
  "31 March": "3월 31일"
  "A forgotten payment, entered late": "잊고 있다가 늦게 입력한 지급"
  "Amount": "금액"
  "Before the fix": "수정 전"
  "Date": "날짜"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "3월 1일부터는 1월 임차료가 언제나 반영되었습니다. 그보다 이른 날짜만 영향을 받았습니다."
  "Money put into the account": "계좌에 넣은 돈"
  "Nothing had happened yet on this date, so zero is right, before and now.": "이 날짜에는 아직 아무 일도 없었으므로, 이전에도 지금도 0이 맞습니다."
  "Now": "현재"
  "Rent paid (entered late)": "임차료 지급(늦게 입력)"
  "Sale received": "판매 대금 입금"
  "Show the balance as at": "잔액 기준일"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "이 날짜는 예전에 계좌의 첫날이었던 3월 1일보다 앞섭니다. Manager는 그렇게 이른 때에는 아무 일도 있을 수 없다는 듯이 1월 임차료를 빼놓았습니다."
  "Transaction": "거래"
---
이번 릴리스에는 수정 사항이 하나 있습니다. 드문 경우이지만, 입력한 거래가 빠진 잔액을 Manager가 보여 주던 문제입니다.

## 어떤 현상이 있었나요

어느 은행계좌의 첫 거래 날짜가 3월 1일이라고 해 봅시다. 나중에 1월 10일에 낸 임차료가 생각나서 그것을 입력합니다.

3월 말 잔액을 보면 1월의 지급이 들어 있었습니다. 그런데 1월 말 잔액을 보면 Manager는 그 지급이 없었던 것처럼 0을 보여 주었습니다.

| 잔액 기준일 | 수정 전 | 현재 |
|---|---|---|
| 3월 31일 | 1월 지급 포함 | 1월 지급 포함 |
| 1월 31일 | 0 | 1월 지급 포함 |

날짜를 골라 비교해 보세요.

<div data-widget="early-balance"></div>

기간이 그 이른 구간에서 시작하는 경우에는 기간별 보고서도 같은 식으로 어긋날 수 있었습니다.

## 누가 이 문제를 겪을 수 있었나요

해당 계정에 이미 있는 가장 이른 거래보다 *앞선* 날짜로 무언가를 입력하고, 그 사이의 날짜를 조회한 경우에만 해당합니다. 주로 Manager를 처음 쓰면서 과거 내역을 순서 없이 입력할 때나, 장부를 시작하기 전의 내용을 바로잡을 때 생기는 일입니다.

은행계좌에만 한정된 문제는 아니었습니다. 어떤 계정에서든, 그리고 종업원, 고정자산, 재고항목의 잔액에서도 같은 일이 일어날 수 있었습니다.

## 데이터는 언제나 안전했습니다

사라지거나 잘못 저장된 것은 없습니다. 거래는 입력한 그대로 저장되었습니다. Manager는 잔액을 바로 보여 주기 위해 누계를 계속 관리하는데, 그 누계 가운데 하나가 이른 날짜에 대해 새 항목을 놓쳤던 것입니다.

## 무엇이 바뀌었나요

이제 Manager는 날짜를 소급해 입력한 항목을 그 날짜부터 모든 날짜에 곧바로 반영합니다. 업데이트 후에 따로 해야 할 일은 없습니다.
