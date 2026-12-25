## Máy nào chuyển được

Linux Mint 22, 22.1, 22.2 và 22.3, bản Cinnamon hoặc Xfce.

Chưa rõ máy mình dùng bản nào thì bạn mở Terminal (nhấn **Ctrl+Alt+T**) rồi chạy lệnh dưới đây. Dòng `RELEASE` là số bản, dòng `EDITION` cho biết máy dùng Cinnamon hay Xfce.

```
cat /etc/linuxmint/info
```

Mở file trên máy khác thì gói không cài và để nguyên mọi thứ:

| Máy đang chạy | Vì sao chưa chuyển được, và bạn làm gì |
|---|---|
| Linux Mint 21 trở về trước | Bạn dùng công cụ nâng cấp của Mint để lên bản 22, rồi mở lại file. |
| Linux Mint 27 | CaramOS 1.7 chỉ chuyển được máy Mint 22. CaramOS 2.0 mới hỗ trợ bản này. |
| Bản Linux Mint 22 mới hơn 22.3 | File trên trang này chưa biết bản đó. Bạn xem lại trang này khi có file mới hơn. |
| Linux Mint bản MATE hoặc bản khác | CaramOS chỉ có bản Cinnamon và Xfce. Bạn [tải ISO]({iso}) để cài mới. |
| LMDE, bản Linux Mint dựa trên Debian | CaramOS 1.7 dựa trên Ubuntu. Bạn [tải ISO]({iso}) để cài mới. |
| Một bản Linux khác, không phải Linux Mint | Chỉ Linux Mint mới chuyển thẳng được. Bạn [tải ISO]({iso}) để cài mới. |
| Hệ điều hành không phải bản 64 bit cho chip Intel hoặc AMD | CaramOS chỉ có bản cho loại đó. Nếu chip của máy đúng là loại đó thì bạn [tải ISO]({iso}) để cài mới. |
| CaramOS từ bản 1.7 | Máy đã là CaramOS rồi, không cần chuyển nữa. |
| CaramOS cũ, hoặc Linux Mint từng chạy `install-caramos-ota.sh` | Máy đang nhận bản cập nhật của CaramOS rồi. Bạn mở **Trung tâm cập nhật CaramOS** để lên bản mới nhất. |

Khi gói không cài, lý do chỉ hiện trên màn hình chừng 5 giây. Không kịp đọc thì bạn mở khay thông báo (bản Cinnamon), hoặc bấm **Chi tiết** trong cửa sổ cài gói.

## Dung lượng tải và chỗ trống cần có

| Máy đang chạy | Cần tải | Ổ đĩa cần trống |
|---|---|---|
| Linux Mint 22.3 | khoảng {newDownload} | khoảng {newRoom} |
| Linux Mint 22, 22.1, 22.2 | khoảng {oldDownload} | khoảng {oldRoom} |

Số đúng cho máy bạn hiện ra trước khi chương trình hỏi bạn có chuyển không.

Máy Linux Mint 22, 22.1 và 22.2 phải lên Linux Mint 22.3 trước, theo đúng các bước nâng cấp của Mint, nên tải nhiều hơn hẳn. Bản nâng cấp đó gỡ `synaptic`, `apturl`, `gdebi` và `caribou` nếu máy có. Gói nào ứng dụng khác của bạn còn cần thì ở lại, và chương trình kể tên những gói sẽ mất trước khi hỏi bạn.

## Tải file rồi cài

Cài gói này chưa đổi gì trên máy. Cài xong, chương trình **Chuyển sang CaramOS** mở ra và hỏi bạn.

### Cách nhanh nhất

Bạn mở Terminal (nhấn **Ctrl+Alt+T**), dán dòng dưới đây, nhấn Enter rồi nhập mật khẩu.

```
{oneLine}
```

Dòng lệnh này tải file về, tự kiểm tra mã của file, cài chương trình rồi mở lên. Máy không đổi gì cho tới khi bạn đồng ý. Muốn biết trước nó chạy những gì thì bạn [đọc file lệnh này]({script}).

### Bằng chuột

Bạn tải [{file}]({url}) rồi mở file, bấm nút cài và nhập mật khẩu. Linux Mint 22.1, 22.2 và 22.3 mở file bằng Captain, Linux Mint 22 mở bằng GDebi.

### Từng lệnh trong Terminal

```
wget {url}
sha256sum {file}
```

Chỉ làm tiếp khi mã hiện ra giống hệt mã này: `{sha256}`

```
sudo apt install ./{file}
```

Mã khác dù chỉ một chữ thì bạn xóa file và tải lại. Nếu bạn cài từ xa qua ssh, gõ thêm `sudo caramos-convert` để chương trình hỏi ngay trong terminal.

## Máy chạy thử trước khi đổi thật

1. **Xem máy.** Chương trình xem hệ thống, phần mềm và mọi tài khoản trên máy. Có gì cản thì chương trình nói rõ để bạn xử lý. Tài khoản nào không chạy thử trước được, vì thư mục riêng nằm trên ổ mạng hoặc đang mã hóa, thì cửa sổ ghi tên và lý do trước khi hỏi bạn. Không tài khoản nào chạy thử được thì máy không chuyển.
2. **Hỏi bạn.** Bạn thấy những gì giữ nguyên, những gì sẽ đổi, tài khoản nào không chạy thử trước được, và chọn có tạo bản sao lưu bằng Timeshift hay không. Bấm **Để sau** thì máy không đổi gì.
3. **Chạy thử.** Tải xong, máy làm trọn việc chuyển trên một bản sao, với mọi tài khoản trừ những tài khoản đã nêu tên ở bước 2, rồi bỏ bản sao đó đi. Lần nào cũng vậy. Chưa ổn thì máy dừng ở đây, cho bạn biết vướng ở đâu, và vẫn là Linux Mint như cũ.
4. **Chuyển thật.** Chạy thử ổn thì máy tự chuyển thật, không hỏi lại. Mất điện giữa chừng thì lần bật máy sau, máy tự làm nốt.
5. **Khởi động lại.** Mỗi tài khoản nhận giao diện CaramOS ở lần đăng nhập đầu tiên sau đó. Tài khoản chưa chạy thử được kiểm ngay lúc ấy: có gì vướng thì cài đặt của tài khoản vẫn để nguyên.

Tài liệu, ảnh, các ứng dụng đang có (kể cả Flatpak) và kho phần mềm bạn tự thêm vẫn giữ nguyên. Giao diện của mọi tài khoản, bộ gõ tiếng Việt và cách máy nhận bản cập nhật sẽ đổi. Cài đặt giao diện cũ được cất lại để sau này lấy ra được.

## Quay lại Linux Mint

Chuyển xong, máy cất sẵn hướng dẫn này ở `/var/lib/caramos/before-caramos/CACH-QUAY-LAI.txt`. Dưới đây là nguyên văn, để bạn đọc được cả khi máy không lên màn hình chính. Chỗ nào ghi "tệp này" là nói về tệp đó.
