---
title: "더 안전해진 로그인, 그리고 부하가 걸려도 빠른 Manager"
navTitle: "더 안전한 로그인, 부하에도 안정적"
description: "로그아웃과 암호 변경이 이제 로그인되어 있는 모든 기기에 적용됩니다. 그리고 다른 프로그램이 Manager에 요청을 한꺼번에 쏟아 보내도, Manager를 사용하는 사람들은 더 이상 기다리지 않아도 됩니다."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "노트북 로그인의 복사본"
  "Before": "이전"
  "Change password on the office computer": "사무실 컴퓨터에서 암호 변경"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "모든 기기에서 새 암호로 다시 로그인해야 합니다. 이전에는 이미 로그인되어 있던 기기는 재설정의 영향을 전혀 받지 않았습니다."
  "Laptop": "노트북"
  "Log out on the laptop": "노트북에서 로그아웃"
  "Logged in": "로그인됨"
  "Logged out": "로그아웃됨"
  "Now": "현재"
  "Office computer": "사무실 컴퓨터"
  "Phone": "휴대폰"
  "Pick one of the three to see what happens to each device.": "셋 중 하나를 골라 각 기기에 어떤 일이 일어나는지 보세요."
  "Refused": "거부됨"
  "Reset a forgotten password": "잊어버린 암호 재설정"
  "Start again": "다시 시작"
  "Still works": "여전히 작동"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "어느 쪽이든 노트북은 로그아웃되고, 다른 기기는 그대로입니다. 차이는 보이지 않는 곳에 있습니다. 이전에는 노트북이 자기 로그인을 잊을 뿐이어서, 그 로그인의 복사본은 여전히 받아들여졌을 것입니다. 이제는 로그인 자체가 취소됩니다."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "암호를 변경한 사무실 컴퓨터는 로그인된 상태로 유지됩니다. 노트북과 휴대폰은 새 암호로 다시 로그인해야 합니다. 이전에는 그냥 그대로 계속 사용되었습니다."
  "What do you do?": "무엇을 하시겠어요?"
  "You are logged in on three devices": "세 대의 기기에 로그인되어 있습니다"
labels:
  "Logout": "로그아웃"
---
Manager를 온라인으로 사용하는 비즈니스, 즉 클라우드 에디션과 서버 에디션을 위한 세 가지 개선 사항입니다. 두 가지는 로그인을 더 안전하게 해 줍니다. 나머지 하나는 다른 프로그램이 Manager를 바쁘게 사용하는 동안에도 사람들이 Manager를 빠르게 쓸 수 있게 해 줍니다.

## 암호를 변경하면 모든 기기가 보호됩니다

암호를 변경하는 가장 흔한 이유는 다른 누군가가 암호를 알고 있을지도 모른다는 걱정입니다. 지금까지는 암호를 변경해도 이미 로그인해 있는 사람에게는 아무 영향이 없었습니다. 그 사람은 그대로 로그인된 상태로 남아 있었습니다.

이번 버전부터는 다음과 같습니다.

- **암호를 변경하면** 다른 모든 곳에서 로그아웃됩니다. 암호를 변경한 기기는 로그인된 상태로 유지됩니다.
- **잊어버린 암호를 재설정하면** 모든 곳에서 로그아웃됩니다. 새 암호로 다시 로그인하면 됩니다.

직접 해 보세요.

<div data-widget="sessions"></div>

| 이렇게 하면 | 다른 기기(이전) | 다른 기기(현재) |
|---|---|---|
| 암호 변경 | 로그인 유지 | 로그아웃됨 |
| 잊어버린 암호 재설정 | 로그인 유지 | 로그아웃됨 |

::: action
따로 설정할 것은 없습니다. 암호를 변경한 뒤 다른 기기에서 다시 로그인해야 한다는 점만 알아 두세요.
:::

## 로그아웃하면 정말로 로그아웃됩니다

이제 `Logout` 기능은 사용 중인 브라우저에서뿐만 아니라 Manager 자체에서도 로그인을 취소합니다.

이전에는 브라우저가 로그인했다는 사실을 잊을 뿐이었고, 누군가 그 로그인 정보를 복사해 두는 데 성공했다면 Manager는 그 로그인을 여전히 받아들였을 것입니다. 그러려면 수고와 나쁜 의도가 필요했지만, 여럿이 함께 쓰거나 빌려 쓰는 컴퓨터에서는 바로 그런 일을 막고 싶기 마련입니다. 이제 그럴 가능성은 없습니다. 로그아웃하면 그 로그인은 어디에서나 끝납니다.

## 다른 프로그램이 바쁠 때도 Manager는 빠릅니다

많은 비즈니스가 Manager에 다른 소프트웨어를 연결해 사용합니다. 송장을 만드는 온라인 쇼핑몰이나, 밤사이 은행 거래를 가져오는 스크립트가 그런 예입니다. 이런 프로그램은 사람이 클릭하는 것보다 훨씬 빠르게 요청을 보낼 수 있습니다.

Manager에서 일하는 사람들이 이를 느끼지 않도록 두 가지가 바뀌었습니다.

- **프로그램의 요청은 차례를 기다립니다.** 프로그램이 서버가 한 번에 처리할 수 있는 것보다 많은 요청을 보내면, 넘치는 요청은 짧은 대기열에서 기다립니다. 프로그램은 답을 조금 늦게 받을 뿐입니다. 브라우저에서 Manager를 사용하는 사람은 그 대기열에서 기다리는 일이 없습니다.
- **프로그램을 더 빨리 알아봅니다.** 암호 확인은 추측으로 맞히는 것이 불가능하도록 일부러 느리게 만들어져 있습니다. 예전에는 프로그램이 요청을 보낼 때마다 매번 그 확인을 거쳤습니다. 이제 Manager는 이미 들여보낸 프로그램을 기억하므로 확인은 한 번만 합니다. 틀린 암호는 여전히 매번 빠짐없이 확인합니다.

**이것이 중요한 이유:** 밤사이의 가져오기 작업이나 바쁜 연동 프로그램 때문에 화면이 느리게 느껴지는 일은 없어야 합니다.

::: note 개발자를 위한 안내
요청은 수백 개가 아니라 몇 개씩 나누어 보내세요. Manager가 너무 바쁘다고 응답하면(상태 ``429``), 1초 기다렸다가 요청을 다시 보내세요. [API 가이드](https://guides.manager.io/admin/api/)를 참고하세요.
:::
