---
title: "Đăng nhập an toàn hơn, và các chương trình bận rộn ít làm chậm Manager hơn"
description: "Đăng xuất và đổi mật khẩu giờ đây có hiệu lực trên mọi thiết bị bạn đang đăng nhập. Và khi một chương trình khác gửi dồn dập yêu cầu đến Manager, các yêu cầu đó giờ phải chờ đến lượt, nên những người đang dùng Manager ít bị chậm trễ hơn."
strings:
  "A copy of the laptop's login": "Một bản sao phiên đăng nhập của laptop"
  "Before": "Trước đây"
  "Change password on the office computer": "Đổi mật khẩu trên máy tính văn phòng"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Mọi thiết bị đều phải đăng nhập lại bằng mật khẩu mới. Trước đây, một thiết bị đã đăng nhập sẵn hoàn toàn không bị ảnh hưởng bởi việc đặt lại mật khẩu."
  "Laptop": "Laptop"
  "Log out on the laptop": "Đăng xuất trên laptop"
  "Logged in": "Đang đăng nhập"
  "Logged out": "Đã đăng xuất"
  "Now": "Bây giờ"
  "Office computer": "Máy tính văn phòng"
  "Phone": "Điện thoại"
  "Pick one of the three to see what happens to each device.": "Hãy chọn một trong ba để xem điều gì xảy ra với từng thiết bị."
  "Refused": "Bị từ chối"
  "Reset a forgotten password": "Đặt lại mật khẩu đã quên"
  "Start again": "Bắt đầu lại"
  "Still works": "Vẫn dùng được"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Dù theo cách nào thì laptop cũng bị đăng xuất, còn các thiết bị khác của bạn vẫn được để yên. Điểm khác biệt nằm ở phía sau hậu trường: trước đây, laptop chỉ quên phiên đăng nhập của nó, và một bản sao của phiên đăng nhập đó vẫn sẽ được chấp nhận. Giờ thì chính phiên đăng nhập ấy bị hủy."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Máy tính văn phòng, nơi bạn thực hiện thay đổi, vẫn giữ trạng thái đăng nhập. Laptop và điện thoại phải đăng nhập lại bằng mật khẩu mới. Trước đây, chúng cứ thế tiếp tục."
  "What do you do?": "Bạn làm gì?"
  "You are logged in on three devices": "Bạn đang đăng nhập trên ba thiết bị"
labels:
  "Logout": "Thoát ra"
sourceHash: "3e71089c334a"
---
Ba cải tiến dành cho các doanh nghiệp dùng Manager trực tuyến: phiên bản đám mây và phiên bản máy chủ. Hai cải tiến giúp việc đăng nhập của bạn an toàn hơn. Một cải tiến giúp con người ít bị chậm trễ hơn trong lúc các chương trình khác đang bận rộn với Manager.

## Đổi mật khẩu sẽ đăng xuất các thiết bị khác của bạn

Lý do thường gặp nhất để đổi mật khẩu là lo rằng có người khác biết nó. Cho đến nay, việc đổi mật khẩu không ảnh hưởng gì đến những ai đã đăng nhập sẵn. Họ cứ thế ở lại.

Từ phiên bản này:

- **Đổi mật khẩu**, và bạn sẽ được đăng xuất ở mọi nơi khác. Thiết bị mà bạn dùng để đổi mật khẩu vẫn giữ trạng thái đăng nhập.
- **Đặt lại mật khẩu đã quên**, và bạn sẽ được đăng xuất ở mọi nơi. Bạn đăng nhập lại bằng mật khẩu mới.

Hãy thử xem:

<div data-widget="sessions"></div>

| Bạn làm việc này | Các thiết bị khác trước đây | Các thiết bị khác bây giờ |
|---|---|---|
| Đổi mật khẩu | Vẫn đăng nhập | Bị đăng xuất |
| Đặt lại mật khẩu đã quên | Vẫn đăng nhập | Bị đăng xuất |

::: action
Không cần thiết lập gì cả. Bạn chỉ cần biết rằng sau khi đổi mật khẩu, bạn sẽ phải đăng nhập lại trên các thiết bị khác của mình.
:::

## Đăng xuất là đăng xuất thật sự

`Logout` giờ đây hủy phiên đăng nhập của bạn ngay trong chính Manager, chứ không chỉ trong trình duyệt bạn đang dùng.

Trước đây, trình duyệt quên rằng bạn đã đăng nhập, nhưng Manager vẫn sẽ chấp nhận chính phiên đăng nhập đó nếu có ai sao chép được nó. Việc ấy đòi hỏi công sức và ý đồ xấu, nhưng trên một máy tính dùng chung hay đi mượn thì đó chính là điều bạn muốn loại trừ. Giờ thì nó đã được loại trừ: một khi bạn đăng xuất, phiên đăng nhập đó chấm dứt ở mọi nơi.

## Các chương trình bận rộn ít làm chậm Manager hơn

Nhiều doanh nghiệp kết nối phần mềm khác với Manager: một cửa hàng trực tuyến tạo hóa đơn, một đoạn mã nhập các giao dịch ngân hàng vào ban đêm. Những chương trình này có thể gửi yêu cầu nhanh hơn nhiều so với tốc độ bấm chuột của con người.

Có hai điều đã thay đổi để những người đang làm việc trong Manager ít cảm thấy điều đó hơn:

- **Yêu cầu từ các chương trình phải lần lượt chờ đến lượt.** Khi một chương trình gửi nhiều hơn mức máy chủ xử lý được cùng lúc, các yêu cầu dư ra sẽ chờ trong một hàng đợi ngắn. Chương trình chỉ nhận được câu trả lời muộn hơn một chút. Những người dùng Manager trong trình duyệt không phải chờ trong hàng đợi đó.
- **Các chương trình được nhận ra nhanh hơn.** Việc kiểm tra mật khẩu được cố ý làm cho chậm, để làm chậm bất kỳ ai đang cố đoán mật khẩu. Trước đây, một chương trình phải qua bước kiểm tra đó ở từng yêu cầu một. Giờ Manager ghi nhớ chương trình mà nó đã cho vào, nên việc kiểm tra chỉ làm một lần. Mật khẩu sai vẫn được kiểm tra đầy đủ, lần nào cũng vậy.

**Vì sao điều này quan trọng:** một lần nhập dữ liệu ban đêm hay một tích hợp bận rộn không bao giờ nên là lý do khiến màn hình của bạn chậm đi.

::: note Dành cho nhà phát triển
Mỗi lần chỉ gửi vài yêu cầu, đừng gửi hàng trăm. Nếu Manager trả lời rằng nó đang quá bận (trạng thái ``429``), hãy chờ một giây rồi gửi lại yêu cầu. Xem [hướng dẫn về API](https://guides.manager.io/admin/api/).
:::
