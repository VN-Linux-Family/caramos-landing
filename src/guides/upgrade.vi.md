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
- **Để dành thời gian.** Lúc tải về và chạy thử, bạn vẫn dùng máy như thường. Bước nâng thật sau khi khởi động lại thì mất từ nửa tiếng tới hơn một tiếng, và lúc đó bạn chưa dùng máy được. Chạy thử xong, cửa sổ ghi số phút đo được trên chính máy bạn.
- **Xem chỗ trống.** Cửa sổ ghi máy cần tải bao nhiêu và hệ thống sẽ chiếm thêm bao nhiêu. Để bạn hình dung: một máy CaramOS 1.7 Cinnamon tải khoảng 2,6 GB, và nâng xong hệ thống lớn thêm khoảng 3,1 GB. Ngoài ra ổ đĩa cần chỗ cho bản sao hệ thống làm đường quay về (gần bằng phần hệ thống đang chiếm), trừ khi Timeshift cất bản sao trên một ổ khác, và còn dư chừng 1 GB. Thiếu chỗ thì xem [mục 2](#muc-2).

Trong lúc máy nâng cấp, đừng tắt máy. Nếu mất điện, lần bật sau máy tự làm tiếp. Ba lần bật mà chưa xong thì màn hình khởi động hỏi bạn: nhấn **1** để làm tiếp, nhấn **2** để quay về CaramOS 1.7. Không ai bấm trong hai phút thì máy vào màn hình đăng nhập.

Sau khi lên CaramOS 2, lần đăng nhập đầu tiên máy cho biết đã xong và có gì mới. Tài khoản, mật khẩu, cài đặt và phần mềm bạn đã cài vẫn còn.

**Phòng máy.** Máy CaramOS 2 và máy CaramOS 1.7 dùng chung một phòng Veyon 4.11 được, nên phòng máy lên từng máy một, và máy giáo viên lên trước hay sau cũng được. Trước hết mọi máy trong phòng cần “Veyon 4.11 (bản mới)” từ App Center. Phòng còn dùng Veyon 4.7 hay Epoptes thì chuyển sang Veyon 4.11 trước, ngay trên CaramOS 1.7 (xem [mục 2](#muc-2)).

Máy trong phòng máy chỉ được mời khi đã được ghi tên, không bao giờ theo lượt chung. Máy học sinh không bao giờ tự nhận lời mời: người có mật khẩu quản trị của máy đó nâng từng máy một, nên làm ngoài giờ học, bằng ba lệnh trong Terminal:

```bash
sudo caramos-ota --upgrade-offer on
sudo caramos-ota --get-upgrade
caramos-upgrade --window
```

Lệnh đầu ghi tên máy vào danh sách, lệnh thứ hai cài chương trình nâng cấp (máy đã có thì bỏ qua), lệnh cuối mở cửa sổ nâng cấp và hỏi mật khẩu quản trị. Muốn làm hẳn trong Terminal thì thay lệnh cuối bằng `sudo caramos-upgrade --upgrade`. Học sinh không tự nâng được, vì lệnh nào cũng cần mật khẩu quản trị. Máy học sinh không ai nâng thì cứ ở CaramOS 1.7, và cả phòng vẫn học như thường.

## 2. Những điều làm máy chưa nâng được

Máy luôn báo lý do bằng một câu. Có lý do bạn tự sửa được, có lý do thì máy cần ở lại CaramOS 1.7.

| Máy báo | Nghĩa là gì, bạn làm gì |
|---|---|
| Máy chưa lên đủ CaramOS 1.7 | Mở Trung tâm cập nhật, cài hết các bản cập nhật, khởi động lại rồi thử lại. Không được thì xem [trang Khi máy chưa nhận được CaramOS mới](/huong-dan/cap-nhat/). |
| Thiếu chỗ trống trên ổ đĩa | Máy ghi ổ nào còn trống bao nhiêu và cần bao nhiêu. Xóa bớt file không cần hoặc chép ra ổ khác, dọn thùng rác, rồi thử lại. Bật Timeshift với một ổ đĩa khác cũng giúp máy đỡ tốn chỗ. |
| Chưa có chỗ cất bản sao hệ thống | Không có đường quay về thì máy không nâng. Dọn bớt ổ đĩa, hoặc bật Timeshift với một ổ khác, rồi thử lại. |
| Phân vùng /boot thiếu chỗ | Phân vùng này giữ nhân Linux, phần lõi của hệ thống. Bạn gỡ bớt nhân cũ rồi thử lại. |
| Phân vùng khởi động /boot/efi thiếu chỗ | Trong đó có file khởi động của máy, có khi của cả Windows, nên bạn đừng tự xóa. Mở **Góp ý & hỗ trợ** và nhắn cho bọn mình. |
| Card NVIDIA cần driver 470 trở về trước | Đây là các card đời cũ như GT 710, GT 730. CaramOS 2 không còn driver cho chúng, nên máy ở lại CaramOS 1.7. Máy vẫn được cập nhật bảo mật tới tháng 4/2029. |
| Có driver được cài riêng mà CaramOS 2 chưa có | Ví dụ driver Wi-Fi hay card màn hình tự cài. Máy nêu tên driver. Bạn gỡ driver đó nếu không còn cần, hoặc cài bản dành cho Ubuntu 26.04, rồi thử lại. |
| Có driver chưa chạy được với nhân Linux của CaramOS 2 | Máy nêu tên driver. Đó là driver Wi-Fi hay màn hình bạn đang cần thì cứ dùng tiếp CaramOS 1.7. Không dùng tới nữa thì gỡ đi rồi thử lại. |
| Các gói đang bị giữ ở bản cũ | Máy nêu tên gói và dòng lệnh để bỏ giữ. Bạn bỏ giữ rồi thử lại. |
| Kho phần mềm ngoài chưa có bản cho CaramOS 2 | Kho đó sẽ tạm tắt trong lúc nâng, bạn bật lại khi kho có bản mới. Nếu có phần mềm từ kho đó mà CaramOS 2 không giữ được, máy nêu tên để bạn chọn gỡ đi hoặc chờ. |
| Nâng lúc này thì mất phần mềm đang dùng | Máy nêu tên phần mềm. Không cần nữa thì gỡ đi rồi thử lại, còn cần thì chờ phần mềm đó ra bản cho CaramOS 2. |
| Có lần cài phần mềm còn dở | Máy nêu tên gói và dòng lệnh để cài nốt. Bạn chạy lệnh đó rồi thử lại. |
| Máy học sinh trong phòng máy dùng Veyon | Không cản. Máy học sinh không tự nhận lời mời; người có mật khẩu quản trị nâng từng máy theo [mục 1](#muc-1), không thì máy ở lại CaramOS 1.7. |
| Máy giữ Veyon 4.7 (bản cũ) | CaramOS 2 không cài được bản này. Mở App Center và cài “Veyon 4.11 (bản mới)”: tên phòng, mã phòng và các máy đã ghép nối vẫn giữ nguyên. Dạy thử vài buổi thấy ổn thì thử lại. |
| Phòng máy dùng Epoptes | CaramOS 2 không còn Epoptes. Cả phòng chuyển sang Veyon trước, ngay trên CaramOS 1.7: trên máy giáo viên, mở Phòng máy, chọn “Thôi làm máy giáo viên” rồi thiết lập lại với Veyon; trên từng máy học sinh, mở Phòng máy và chọn “Ghép nối lại”. |
| Máy khởi động theo kiểu cũ (cgroup v1) | CaramOS 2 không chạy được kiểu này. Máy ghi tên cài đặt cần bỏ trong file /etc/default/grub. Bạn bỏ nó, chạy `sudo update-grub`, khởi động lại rồi thử lại. |
| Máy đang chạy từ USB hay đĩa cài | Khởi động vào hệ thống đã cài trên ổ cứng rồi thử lại. |
| Có thư mục cá nhân được mã hóa mà chủ tài khoản chưa đăng nhập | Không cản việc nâng cấp, nhưng máy không xem trước được thư mục đó. Chủ tài khoản đăng nhập một lần trước khi nâng là tốt nhất. |
| Máy không dùng Cinnamon hay Xfce | CaramOS 2 chỉ có hai bản này. |
| Hệ thống bên dưới không phải Linux Mint 22.3, hoặc máy chưa chuyển xong từ Linux Mint | Máy không nâng bằng cách này được. Máy đang chuyển dở thì mở “Chuyển sang CaramOS” trong menu để làm nốt; còn lại thì mở **Góp ý & hỗ trợ** và nhắn cho bọn mình. |

Máy dùng VirtualBox hay màn hình cắm qua cổng USB (DisplayLink) tạm thời chưa nâng được, vì driver của chúng chưa chạy với nhân Linux của CaramOS 2. Máy được báo điều này lúc xem máy, trước khi tải gì về.

## 3. Quay về CaramOS 1.7

Máy giữ đường quay về trong 30 ngày sau khi nâng cấp. Quay về thì hệ thống trở lại đúng như lúc trước khi nâng, mất khoảng 10 đến 30 phút. Tài liệu trong thư mục cá nhân (kể cả file bạn tạo sau khi nâng), tài khoản, mật khẩu và Wi-Fi vẫn còn. Ứng dụng, máy in và cài đặt chung của máy mà bạn thêm sau khi nâng thì không mang về: máy cất riêng chúng trong 30 ngày, cần lấy lại gì thì nhắn cho bọn mình.

- **Máy vẫn dùng được:** mở Trung tâm cập nhật, ở dòng **Quay về CaramOS 1.7** bấm **Xem**, rồi bấm **Về lại CaramOS 1.7**, xác nhận và để máy khởi động lại.
- **CaramOS 2 không khởi động được:** trong danh sách lúc bật máy, chọn **Quay về CaramOS 1.7**.
- **Máy nâng chưa xong sau ba lần bật:** trên màn hình lúc khởi động, nhấn phím **2** để quay về CaramOS 1.7.

Đường quay về là bản chụp Timeshift nếu bạn đã bật Timeshift, không thì là bản sao do máy tự cất. Cách quay về như nhau. Sau 30 ngày máy tự xóa bản sao đó để lấy lại chỗ trống.

## 4. Máy đã lên Linux Mint 27 bằng công cụ của Linux Mint

Công cụ nâng cấp riêng của Linux Mint không biết các phần của CaramOS. Máy lên bằng công cụ đó thường mất bộ gõ tiếng Việt và nhiều phần của CaramOS. Từ bản 1.7.0.2, CaramOS chặn công cụ này, nhưng máy đã chạy nó từ trước thì vẫn bị ảnh hưởng.

Trên máy như vậy, Trung tâm cập nhật báo máy không lên bản CaramOS mới nữa. Bạn đừng chạy thêm lệnh nâng cấp nào. Muốn dùng lại CaramOS như trước, bạn mở Timeshift và khôi phục bản sao lưu có từ trước lúc nâng cấp. Không có bản sao lưu nào thì bạn mở **Góp ý & hỗ trợ** và nhắn cho bọn mình.

## 5. Cài mới CaramOS 2 thay vì nâng cấp

Bạn cũng có thể cài CaramOS 2 từ USB như cài lần đầu. Cách này xóa ổ hệ thống, nên bạn phải chép mọi file cần giữ ra ổ khác trước. Phần mềm tự cài, máy in, Wi-Fi đã lưu và các cài đặt khác phải làm lại từ đầu.

Máy có card NVIDIA đời cũ (driver 470 trở về trước) thì nên cài CaramOS 1.7. Trang tải về có cả hai bản.
