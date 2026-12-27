---
title: "Quyền của người sử dụng giờ đây kín kẽ"
navTitle: "Quyền người sử dụng kín kẽ"
description: "Một bản cập nhật bảo mật cho các doanh nghiệp có nhiều hơn một người sử dụng. Những giới hạn bạn đặt cho từng người giờ đây được kiểm tra lại mỗi lần, bất kể yêu cầu đến Manager bằng cách nào."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Xóa"
  "Users": "Người sử dụng"
---
Nếu bạn dùng chung Manager với nhân viên hoặc kế toán, bạn là người quyết định mỗi người được xem gì và làm gì. Bản phát hành này bảo đảm những giới hạn đó đứng vững trong mọi tình huống, chứ không chỉ trên các màn hình mà mọi người thường dùng.

Sau khi cập nhật, không có gì trông khác đi, và không ai mất quyền truy cập đã được cấp.

::: action
Nếu bạn chạy phiên bản máy chủ và có người sử dụng bị giới hạn quyền truy cập, hãy cập nhật lên phiên bản này. Phiên bản đám mây đã được cập nhật sẵn. Phiên bản máy tính để bàn chỉ có một người sử dụng và không bị ảnh hưởng.
:::

## Điều gì đã được siết chặt

Khi một người sử dụng không được phép làm điều gì đó, Manager không đưa ra lựa chọn ấy: thẻ đó không có, hoặc nút `Delete` không xuất hiện. Cách này ổn với tất cả những ai dùng Manager một cách bình thường.

Nhưng một người quyết tâm và có chút hiểu biết kỹ thuật thì không nhất thiết phải dùng các nút bấm. Họ có thể gửi đến Manager một yêu cầu mà nó chưa từng đưa ra cho họ. Ở một số chỗ, Manager đã dựa vào việc nút bấm không có mặt mà không hỏi lại xem người sử dụng có được phép hay không.

Giờ thì nó luôn hỏi. Hãy hình dung như việc soát vé cả ở cửa vào lẫn ở quầy bán vé.

## Những gì giờ đây được kiểm tra mỗi lần

- **Xóa.** Chỉ những người sử dụng được bạn cho phép xóa mới xóa được. Điều này bao gồm từng bản ghi riêng lẻ, việc xóa nhiều bản ghi cùng lúc, và việc gỡ bỏ tệp đính kèm.
- **Tạo mới.** Một người sử dụng được sửa các bản ghi đã có nhưng không được tạo bản ghi mới thì không thể tạo bản ghi bằng cửa sau.
- **Ai ở phần việc nấy.** Quyền đối với một loại bản ghi không thể dùng để thay đổi một loại khác. Một người sử dụng chỉ được sửa hóa đơn bán hàng thì không thể chạm tới khách hàng, cài đặt hay bất cứ thứ gì khác thông qua màn hình hóa đơn.
- **Xem.** Những màn hình mà người sử dụng không được xem sẽ bị từ chối dưới mọi hình thức, kể cả những phần của trang mà Manager tải riêng.
- **Đúng doanh nghiệp.** Một người sử dụng chỉ làm việc được trong những doanh nghiệp bạn đã giao cho họ.

Các quy tắc tương tự cũng áp dụng cho token truy cập mà các chương trình khác sử dụng.

## Bạn có cần làm gì không?

Với hầu hết mọi người: cập nhật, thế là xong.

Dù vậy, đây vẫn là lúc thích hợp để mở `Users` và xem lại ai được làm gì. Hướng dẫn về [người sử dụng và quyền](https://guides.manager.io/admin/users-and-permissions/) sẽ dẫn bạn qua từng lựa chọn.

::: note Dành cho nhà phát triển
Một chương trình kết nối với Manager bằng token truy cập sẽ tiếp tục hoạt động miễn là nó nằm trong phạm vi quyền của token đó. Nếu nó ngừng hoạt động sau bản cập nhật này, thì trước đây nó đã tạo hoặc xóa bản ghi mà không được cấp quyền đó. Hãy cấp cho token quyền mà nó cần. Xem [hướng dẫn về API](https://guides.manager.io/admin/api/).
:::
