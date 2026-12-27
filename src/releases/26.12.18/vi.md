---
title: "Bút toán ghi lùi ngày giờ đây hiện đủ ở mọi ngày"
navTitle: "Bút toán lùi ngày ở mọi ngày"
description: "Nếu bạn nhập một giao dịch có ngày sớm hơn mọi thứ đã có trong một tài khoản, số dư của những ngày nằm ở giữa có thể bỏ sót nó. Giờ đây số dư đúng ở mọi ngày."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 tháng 3"
  "10 January": "10 tháng 1"
  "15 March": "15 tháng 3"
  "28 February": "28 tháng 2"
  "31 December": "31 tháng 12"
  "31 January": "31 tháng 1"
  "31 March": "31 tháng 3"
  "A forgotten payment, entered late": "Một khoản thanh toán bị quên, nhập muộn"
  "Amount": "Số tiền"
  "Before the fix": "Trước khi sửa"
  "Date": "Ngày"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Từ ngày 1 tháng 3 trở đi, tiền thuê nhà tháng 1 luôn được tính. Chỉ những ngày sớm hơn mới bị ảnh hưởng."
  "Money put into the account": "Tiền nộp vào tài khoản"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Vào ngày này chưa có gì xảy ra, nên số không là đúng, cả trước đây lẫn bây giờ."
  "Now": "Bây giờ"
  "Rent paid (entered late)": "Tiền thuê nhà đã trả (nhập muộn)"
  "Sale received": "Tiền bán hàng thu được"
  "Show the balance as at": "Hiển thị số dư tại ngày"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Ngày này trước ngày 1 tháng 3, vốn từng là ngày đầu tiên của tài khoản. Manager đã xử sự như thể không gì có thể xảy ra sớm đến thế và bỏ sót tiền thuê nhà tháng 1."
  "Transaction": "Giao dịch"
---
Bản phát hành này có một bản sửa lỗi, cho một tình huống hiếm gặp khi Manager hiển thị số dư thiếu mất một giao dịch bạn đã nhập.

## Điều bạn có thể đã thấy

Giả sử giao dịch đầu tiên của một tài khoản ngân hàng có ngày 1 tháng 3. Sau đó bạn nhớ ra một khoản trả tiền thuê nhà từ ngày 10 tháng 1 và nhập nó vào.

Xem số dư cuối tháng 3 thì khoản thanh toán tháng 1 có ở đó. Xem số dư cuối tháng 1 thì Manager lại hiển thị số không, như thể khoản thanh toán ấy không tồn tại.

| Số dư tại ngày | Trước khi sửa | Bây giờ |
|---|---|---|
| 31 tháng 3 | Có tính khoản thanh toán tháng 1 | Có tính khoản thanh toán tháng 1 |
| 31 tháng 1 | Số không | Có tính khoản thanh toán tháng 1 |

Hãy chọn một ngày và so sánh:

<div data-widget="early-balance"></div>

Một báo cáo cho một kỳ cũng có thể sai lệch theo cùng cách đó, khi kỳ ấy bắt đầu trong khoảng thời gian sớm này.

## Ai có thể gặp phải

Chỉ khi bạn nhập thứ gì đó có ngày *trước* giao dịch sớm nhất đã có trong tài khoản ấy, rồi xem một ngày nằm ở giữa. Chuyện này chủ yếu xảy ra khi bạn mới dùng Manager và nhập lại lịch sử không theo thứ tự, hoặc khi bạn sửa lại điều gì đó từ trước khi sổ sách của mình bắt đầu.

Nó không chỉ giới hạn ở tài khoản ngân hàng. Điều tương tự có thể xảy ra với bất kỳ tài khoản nào, và với số dư của nhân viên, tài sản cố định và các mục hàng tồn kho.

## Dữ liệu của bạn luôn an toàn

Không có gì bị mất hay bị lưu sai. Giao dịch được lưu đúng y như bạn đã nhập. Manager giữ sẵn các số tổng cộng dồn để số dư hiện ra tức thì, và một trong các số tổng đó đã bỏ sót bút toán mới ở những ngày sớm.

## Điều gì đã thay đổi

Giờ đây Manager tính một bút toán ghi lùi ngày vào mọi ngày kể từ ngày ghi trên nó, ngay lập tức. Sau khi cập nhật, bạn không cần làm gì cả.
