## Máy bạn có cần lên CaramOS 2 không?

Không cần vội. CaramOS 1.7 vẫn được cập nhật bảo mật như trước, vì Linux Mint 22.3 và Ubuntu 24.04 mà nó dựa vào được hỗ trợ tới tháng 4/2029. Máy đang chạy tốt thì bạn cứ dùng tiếp.

Việc nâng cấp không bao giờ tự chạy. Khi máy bạn đến lượt và không có gì cản, Trung tâm cập nhật hiện lời mời. Bạn bấm thì máy mới nâng, không bấm thì máy vẫn là CaramOS 1.7.

| Bạn thấy trong Trung tâm cập nhật | Bạn làm |
|---|---|
| Không có lời mời nào | Bạn chưa cần làm gì. Lời mời được gửi tới từng nhóm máy một, máy của bạn sẽ đến lượt sau. |
| Lời mời **Lên CaramOS 2** | Đọc [mục 1](#muc-1) trước, rồi bấm khi bạn có thời gian để máy làm việc này. |
| Máy chưa nâng được, kèm lý do | Tìm lý do đó ở [mục 2](#muc-2). |
| Máy vừa lên CaramOS 2 mà bạn muốn quay lại | Xem [mục 3](#muc-3). |
| Máy đã lên Linux Mint 27 bằng công cụ của Linux Mint | Xem [mục 4](#muc-4). |

## 1. Trước khi nâng cấp

Máy làm theo thứ tự này, và chỉ đổi thật ở bước cuối:

1. **Xem máy.** Máy kiểm tra xem có gì cản việc nâng cấp, cần tải bao nhiêu, cần bao nhiêu chỗ trống. Chưa có gì thay đổi.
2. **Hỏi bạn.** Cửa sổ ghi rõ phần mềm nào sẽ được thay, phần mềm nào phải gỡ, và nguồn phần mềm nào sẽ tạm tắt. Bạn đồng ý thì máy mới làm tiếp.
3. **Tải về.** Mạng chậm hay bị ngắt thì lần sau máy tải tiếp, không phải tải lại từ đầu. Máy dùng mạng tính theo dung lượng thì máy hỏi bạn trước khi tải.
4. **Chạy thử trên một bản sao.** Máy làm thử toàn bộ việc nâng cấp trên một bản sao của hệ thống rồi so lại cài đặt, tài khoản và phần mềm. Thấy điều gì sai là máy dừng ở đây và báo cho bạn, máy thật vẫn nguyên như cũ.
5. **Tạo đường quay về.** Máy chụp lại hệ thống bằng Timeshift nếu bạn đã bật Timeshift, không thì máy tự giữ một bản sao. Không đủ chỗ cho bản sao này thì máy không nâng.
6. **Khởi động lại và nâng cấp.** Việc nâng cấp chạy ngay khi máy bật lên, trước màn hình đăng nhập. Lúc đó bạn không dùng máy được.

Trước khi bấm, bạn nên:

- **Chép những file quan trọng ra một ổ khác.** Việc nâng cấp không đụng tới tài liệu, ảnh và các file khác trong thư mục cá nhân của bạn, nhưng một bản chép riêng thì không bao giờ thừa.
- **Cắm sạc** nếu là laptop.
- **Để dành thời gian.** Trên máy nhanh, bước nâng cấp thật mất khoảng nửa tiếng. Máy chậm, nhất là máy dùng ổ cứng cũ, có thể mất vài tiếng. Bước chạy thử cũng mất chừng ấy thời gian nhưng bạn vẫn dùng máy bình thường được.
- **Xem chỗ trống.** Cửa sổ ghi máy cần bao nhiêu chỗ trống. Thiếu chỗ thì xem [mục 2](#muc-2).

Trong lúc máy nâng cấp, đừng tắt máy. Nếu mất điện, lần bật sau máy tự làm tiếp. Ba lần bật mà chưa xong thì máy hỏi bạn muốn làm tiếp hay quay về CaramOS 1.7.

Sau khi lên CaramOS 2, lần đăng nhập đầu tiên máy cho biết đã xong và có gì mới. Tài khoản, mật khẩu, cài đặt và phần mềm bạn đã cài vẫn còn. Máy trong phòng máy thì cả phòng lên cùng lúc, máy học sinh không nhận lời mời riêng.

## 2. Những điều làm máy chưa nâng được

Máy luôn báo lý do bằng một câu. Có lý do bạn tự sửa được, có lý do thì máy cần ở lại CaramOS 1.7.

| Máy báo | Nghĩa là gì, bạn làm gì |
|---|---|
| Máy chưa lên đủ CaramOS 1.7 | Mở Trung tâm cập nhật, cài hết các bản cập nhật, khởi động lại rồi thử lại. Không được thì xem [trang Khi máy chưa nhận được CaramOS mới](/huong-dan/cap-nhat/). |
| Thiếu chỗ trống trên ổ đĩa | Xóa bớt file không cần hoặc chép ra ổ khác, dọn thùng rác, rồi thử lại. Bật Timeshift với một ổ đĩa khác cũng giúp máy đỡ tốn chỗ. |
| Phân vùng /boot thiếu chỗ | Phân vùng này giữ nhân Linux, phần lõi của hệ thống. Máy thường đã tự gỡ các nhân cũ; nếu vẫn thiếu, bạn bấm **Nhờ giúp đỡ** để bọn mình hướng dẫn. |
| Card NVIDIA cần driver 470 trở về trước | Đây là các card đời cũ như GT 710, GT 730. CaramOS 2 không còn driver cho chúng, nên máy ở lại CaramOS 1.7. Máy vẫn được cập nhật bảo mật tới tháng 4/2029. |
| Có driver được cài riêng mà CaramOS 2 chưa có | Ví dụ driver Wi-Fi hay card màn hình tự cài. Máy nêu tên driver. Bạn gỡ driver đó nếu không còn cần, hoặc chờ có bản mới. |
| Các gói đang bị giữ ở bản cũ | Máy nêu tên gói và dòng lệnh để bỏ giữ. Bạn bỏ giữ rồi thử lại. |
| Kho phần mềm ngoài chưa có bản cho CaramOS 2 | Kho đó sẽ tạm tắt trong lúc nâng, bạn bật lại khi kho có bản mới. Nếu có phần mềm từ kho đó mà CaramOS 2 không giữ được, máy nêu tên để bạn chọn gỡ đi hoặc chờ. |
| Máy thuộc một phòng máy dùng Veyon | Máy giáo viên và máy học sinh phải lên cùng nhau. Người quản lý phòng máy làm việc này cho cả phòng. |
| Máy khởi động theo kiểu cũ (cgroup v1) | CaramOS 2 không chạy được kiểu này. Bạn bấm **Nhờ giúp đỡ** để bọn mình hướng dẫn bỏ cài đặt đó. |
| Có thư mục cá nhân được mã hóa mà chủ tài khoản chưa đăng nhập | Không cản việc nâng cấp, nhưng máy không xem trước được thư mục đó. Chủ tài khoản đăng nhập một lần trước khi nâng là tốt nhất. |
| Máy không dùng Cinnamon hay Xfce | CaramOS 2 chỉ có hai bản này. |

Máy dùng VirtualBox hay màn hình cắm qua cổng USB (DisplayLink) tạm thời chưa nâng được, vì hai phần mềm này chưa chạy với nhân Linux của CaramOS 2.

## 3. Quay về CaramOS 1.7

Máy giữ đường quay về trong 30 ngày sau khi nâng cấp. Quay về thì hệ thống trở lại đúng như lúc trước khi nâng. Các file trong thư mục cá nhân, kể cả file bạn tạo sau khi nâng cấp, vẫn giữ nguyên.

- **Máy vẫn dùng được:** mở Trung tâm cập nhật, bấm **Về lại CaramOS 1.7**, xác nhận, rồi để máy khởi động lại.
- **Máy nâng chưa xong sau ba lần bật:** trên màn hình lúc khởi động, nhấn phím **2** để quay về CaramOS 1.7.
- **Bạn đã bật Timeshift trước khi nâng:** bạn cũng có thể quay về bằng Timeshift, chọn bản chụp được tạo ngay trước lúc nâng cấp.

Sau 30 ngày, Trung tâm cập nhật hỏi bạn có muốn xóa bản sao đó để lấy lại chỗ trống không.

## 4. Máy đã lên Linux Mint 27 bằng công cụ của Linux Mint

Công cụ nâng cấp riêng của Linux Mint không biết các phần của CaramOS. Máy lên bằng công cụ đó thường mất bộ gõ tiếng Việt và nhiều phần của CaramOS. Từ bản 1.7.0.2, CaramOS chặn công cụ này, nhưng máy đã chạy nó từ trước thì vẫn bị ảnh hưởng.

Trên máy như vậy, Trung tâm cập nhật ghi rằng máy cần sửa để lên CaramOS 2. Bạn đừng chạy thêm lệnh nâng cấp nào, và bấm **Nhờ giúp đỡ** để bọn mình hỗ trợ.

## 5. Cài mới CaramOS 2 thay vì nâng cấp

Bạn cũng có thể cài CaramOS 2 từ USB như cài lần đầu. Cách này xóa ổ hệ thống, nên bạn phải chép mọi file cần giữ ra ổ khác trước. Phần mềm tự cài, máy in, Wi-Fi đã lưu và các cài đặt khác phải làm lại từ đầu.

Máy có card NVIDIA đời cũ (driver 470 trở về trước) thì nên cài CaramOS 1.7. Trang tải về có cả hai bản.
