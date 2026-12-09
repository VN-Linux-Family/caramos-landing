---
title: Quản lý máy ở hai cơ sở bằng CaramOS Doanh nghiệp: nối qua VPN hoặc Tailscale
seoTitle: CaramOS Doanh nghiệp cho hai cơ sở: nối qua VPN hoặc Tailscale
description: Hướng dẫn nối mạng hai cơ sở qua VPN trên router, Tailscale hoặc VPN trên máy quản lý, rồi ghép máy ở cơ sở mới vào CaramOS Doanh nghiệp bằng tệp ghép máy.
date: 2026-12-08
image: /assets/news/caramos-doanh-nghiep-hai-co-so-noi-mang.webp
imageSize: 1600x1040
imageAlt: Nhìn từ trên cao: bàn máy quản lý ở cơ sở chính nối bằng máng dây xanh với bàn ba máy nhân viên ở cơ sở 2. Dải dưới: Quản lý máy ở hai cơ sở, nối qua VPN hoặc Tailscale
category: Hướng dẫn
tags: CaramOS Doanh nghiệp, VPN, Tailscale, site-to-site, quản lý máy nhiều cơ sở, tệp ghép máy
---

Máy ở cơ sở thứ hai không tự thấy máy quản lý ở cơ sở chính, vì mã 6 số chỉ tìm trong cùng một mạng LAN chứ không đi qua router. Để quản lý chung, bạn nối hai cơ sở thành một mạng riêng rồi ghép máy mới bằng **tệp ghép máy** có ghi sẵn địa chỉ máy quản lý. Dưới đây bọn mình hướng dẫn ba cách nối; bạn chỉ cần chọn một cách hợp với công ty mình.

## Chọn cách nối hai cơ sở

- **Cách 1: VPN giữa hai router (site-to-site).** Chọn cách này nếu muốn dùng lâu dài, cả hai nơi có IP tĩnh, router hỗ trợ VPN và có người làm mạng cài giúp. Mọi thiết bị hai bên đều thấy nhau, kể cả ổ NAS và máy in.
- **Cách 2: Tailscale.** Chọn cách này nếu muốn tự cài nhanh mà không đụng tới router. Bạn cài Tailscale trên máy quản lý và từng máy ở cơ sở 2; đổi lại, máy quản lý phải luôn bật.
- **Cách 3: chỉ máy quản lý nối VPN về cơ sở 2.** Chọn cách này khi router cơ sở 2 có sẵn VPN cho từng máy quay vào, còn router cơ sở chính không làm VPN được. Khi tạo tệp ghép máy, bạn sửa một dòng địa chỉ.

## Chuẩn bị trước

Trong bài, bọn mình ví dụ IP máy quản lý là `192.168.1.5`, dải LAN cơ sở chính là `192.168.1.0/24` và cơ sở 2 là `192.168.2.x`. Khi làm, bạn thay bằng số thật của công ty.

1. **Đặt hai dải IP khác nhau cho hai nơi**, ví dụ cơ sở chính `192.168.1.x` và cơ sở 2 `192.168.2.x`. Nếu đang trùng, bạn đổi dải ở một cơ sở trước.
2. **Xem IP máy quản lý:** trên máy quản lý, mở Terminal (Ctrl+Alt+T), gõ `hostname -I` rồi bấm Enter. Số đầu tiên là IP của máy.
3. **Giữ cố định IP này trên router cơ sở chính** (mục DHCP reservation, hay "IP tĩnh theo MAC"). Máy ở cơ sở 2 gọi theo địa chỉ trong tệp ghép máy; nếu IP đổi, chúng không tự tìm lại được.

## Cách 1: VPN giữa hai router

Phần này bạn nhờ người quản trị mạng hoặc bên lắp mạng của công ty làm giúp. Các dòng router doanh nghiệp như DrayTek, MikroTik hay TP-Link Omada đều có sẵn tính năng này.

1. Trên mỗi router, tạo kết nối **VPN site-to-site** (hay LAN-to-LAN), kiểu **IPsec (IKEv2)** hoặc **WireGuard**.
2. Điền IP tĩnh của cơ sở kia vào ô địa chỉ đầu xa (remote gateway), và điền dải LAN của cơ sở kia vào ô mạng đầu xa (remote network).
3. Cho phép lưu lượng đi lại giữa hai dải LAN. Ít nhất, máy ở cơ sở 2 phải gọi tới được máy quản lý qua cổng **TCP 47022** (quản lý) và **TCP 5501** (hỗ trợ từ xa).

Xong bước này, bạn chuyển sang mục **Kiểm tra đường nối** bên dưới.

## Cách 2: Tailscale

Tailscale nối các máy qua Internet bằng đường truyền mã hóa WireGuard, giúp máy quản lý chia sẻ mạng LAN cơ sở chính cho các máy ở cơ sở 2.

> Tailscale là dịch vụ của công ty nước ngoài. Gói miễn phí có giới hạn và điều khoản cho doanh nghiệp có thể khác; bạn nên xem bảng giá và điều khoản trên tailscale.com trước khi dùng lâu dài.

**Bước 1: tạo tài khoản.** Vào tailscale.com, đăng ký bằng tài khoản Google hoặc Microsoft **của công ty**. Mọi máy sẽ dùng chung tài khoản này.

**Bước 2: cài Tailscale** trên máy quản lý và từng máy ở cơ sở 2. Mở Terminal, dán lệnh dưới đây, bấm Enter rồi nhập mật khẩu máy:

```
wget -qO- https://pkgs.tailscale.com/stable/ubuntu/noble.noarmor.gpg | sudo tee /usr/share/keyrings/tailscale-archive-keyring.gpg >/dev/null && wget -qO- https://pkgs.tailscale.com/stable/ubuntu/noble.tailscale-keyring.list | sudo tee /etc/apt/sources.list.d/tailscale.list >/dev/null && sudo apt-get update && sudo apt-get install -y tailscale
```

**Bước 3: chia sẻ mạng LAN trên máy quản lý.** Chạy lệnh sau trên máy quản lý (đổi `192.168.1.0/24` thành dải LAN của cơ sở chính):

```
echo 'net.ipv4.ip_forward = 1' | sudo tee /etc/sysctl.d/99-tailscale.conf >/dev/null && sudo sysctl -p /etc/sysctl.d/99-tailscale.conf && sudo tailscale up --advertise-routes=192.168.1.0/24
```

Mở đường link `https://login.tailscale.com/...` in ra và đăng nhập bằng tài khoản công ty.

**Bước 4: nối từng máy ở cơ sở 2.** Chạy lệnh sau trên mỗi máy, mở đường link in ra và đăng nhập bằng **cùng tài khoản** đó:

```
sudo tailscale up --accept-routes
```

**Bước 5: duyệt dải mạng.** Mở trang quản lý Tailscale (`login.tailscale.com/admin/machines`), ở dòng máy quản lý bấm **…**, chọn **Edit route settings…**, đánh dấu dải `192.168.1.0/24` rồi bấm **Save**.

**Bước 6: tắt hạn đăng nhập.** Vẫn ở trang đó, tại dòng của từng máy, bấm **…** rồi chọn **Disable key expiry**. Nếu bỏ qua, khoảng 6 tháng sau máy sẽ tự mất kết nối và phải đăng nhập lại.

Lưu ý:
- **Máy quản lý phải luôn bật** vì là cửa ngõ vào mạng cơ sở chính. Máy tắt thì cơ sở 2 cũng không vào được ổ NAS hay máy chủ ở cơ sở chính.
- Nếu máy quản lý có bật tường lửa ufw (CaramOS để tắt sẵn), chạy thêm lệnh `sudo ufw route allow in on tailscale0`.

## Cách 3: chỉ máy quản lý nối VPN về cơ sở 2

Ở cách này hai router không nối với nhau. Máy quản lý ở cơ sở chính tự quay VPN vào router cơ sở 2 (giả sử được cấp IP VPN là `10.0.0.200`).

1. Trên router cơ sở 2, tạo tài khoản VPN cho máy quản lý và **giữ cố định IP VPN** của tài khoản đó, ví dụ `10.0.0.200`.
2. Vẫn trên router cơ sở 2, cho phép các máy trong LAN cơ sở 2 tới được địa chỉ này qua cổng TCP 47022 và 5501.
3. Trên máy quản lý, thêm kết nối VPN theo thông tin router đưa rồi bật lên.
4. Gõ `hostname -I` trên máy quản lý để kiểm tra: địa chỉ mới hiện thêm chính là IP VPN (ví dụ `10.0.0.200`).

Lưu ý:
- **Máy quản lý phải luôn bật và luôn nối VPN.** Nếu VPN rớt, máy ở cơ sở 2 tạm mất liên lạc; có VPN lại, chúng tự nối lại trong vòng 5 phút.
- **Đổi địa chỉ trong tệp ghép máy:** dòng `admin_url` mặc định ghi IP LAN (ví dụ `http://192.168.1.5:47022`), máy ở cơ sở 2 không tới được. Khi tạo tệp ghép máy ở mục dưới, bạn sửa dòng này thành IP VPN:

```
"admin_url": "http://10.0.0.200:47022",
```

![Tệp caramos-business-enroll.json mở trong Text Editor, dòng admin_url đã sửa thành http://10.0.0.200:47022](/assets/news/caramos-doanh-nghiep-tep-ghep-may-admin-url.webp 650x224)

Bạn yên tâm sửa dòng này: lúc ghép, máy nhân viên vẫn kiểm tra câu trả lời có đúng từ máy quản lý đã tạo tệp hay không. Bọn mình đã chạy thử cách này trên hai máy CaramOS: để tệp gốc thì không ghép được, đổi sang IP VPN là ghép được ngay và nhận thiết lập của công ty.

## Kiểm tra đường nối

Trên một máy ở cơ sở 2, mở Terminal và chạy lần lượt hai lệnh sau (thay `192.168.1.5` bằng IP máy quản lý, hoặc IP VPN nếu dùng cách 3):

```
ping -c 3 192.168.1.5
```

Phải có 3 dòng trả lời. Nếu không có dòng nào, đường nối giữa hai cơ sở chưa thông.

```
wget -qO- -T 5 http://192.168.1.5:47022/caramos-business/v1/hello
```

Phải ra một dòng bắt đầu bằng `{"name":` kèm tên máy quản lý. Nếu không ra gì:

- **Cách 1:** VPN hoặc tường lửa router đang chặn cổng 47022.
- **Cách 2:** dải mạng ở bước 5 chưa được duyệt, hoặc máy chưa chạy lệnh có `--accept-routes`.
- **Cách 3:** VPN trên máy quản lý đang tắt, hoặc router cơ sở 2 chưa cho máy trong LAN tới IP VPN.

## Tạo phòng ban Cơ sở 2

1. Trên máy quản lý, mở **CaramOS Doanh nghiệp**, vào trang **Phòng ban**.
2. Bấm **Thêm phòng ban…** và đặt tên "Cơ sở 2".

Ở đầu mỗi trang thiết lập, ô **Áp dụng cho** cho bạn chọn riêng phòng ban này. Ví dụ muốn đặt máy in riêng cho cơ sở 2: vào trang **Máy in**, bấm **Thêm…** rồi gõ IP của máy in mạng.

## Ghép máy ở cơ sở 2 bằng tệp ghép máy

Mã 6 số chỉ dùng được trong cùng một mạng LAN, nên máy ở cơ sở 2 ghép bằng tệp.

![Cửa sổ CaramOS Doanh nghiệp trên máy quản lý, hộp thoại Tạo tệp ghép máy cho phòng ban Cơ sở 2, dùng được 1 ngày, thêm được 2 máy](/assets/news/caramos-doanh-nghiep-vpn-hai-co-so.webp 1144x764)

1. Trên máy quản lý, vào **Máy nhân viên**, bấm **Thêm máy**, rồi bấm **Tạo tệp ghép máy…**.
2. Chọn phòng ban **Cơ sở 2**, hạn dùng **1** ngày, và số máy được thêm đúng bằng số máy cần ghép (ví dụ **2**).
3. Bấm **Chọn nơi lưu…**, chọn thư mục (ví dụ Màn hình nền), giữ tên `caramos-business-enroll.json` rồi bấm **Lưu**.
4. Nếu nối theo cách 3, mở tệp bằng Text Editor, đổi dòng `admin_url` sang IP VPN như ở trên rồi lưu lại.
5. Chép tệp sang máy ở cơ sở 2 bằng USB hoặc gửi qua Zalo.
6. Trên máy đó, mở **CaramOS Doanh nghiệp** (cắm USB thì cửa sổ tự thấy tệp; nếu tải về máy thì bấm **Chọn tệp…**).
7. Bấm **Ghép máy bằng tệp này…**, kiểm tra đúng tên máy quản lý của công ty, bấm **Ghép máy** rồi nhập mật khẩu.
8. Ghép xong, **xóa tệp** khỏi USB, Zalo và thư mục Tải về.

> Ai giữ tệp đều thêm được máy vào công ty cho tới khi tệp hết hạn hoặc hết lượt. Muốn chặn sớm, bạn bấm **Thu hồi** ở trang **Thêm máy**.

## Hai cơ sở đã nối thì dùng được gì

- **Chạy như ở cùng một nơi:** chính sách công ty (hình nền, trình duyệt, USB, Wi-Fi, ứng dụng…), khóa máy, gửi tin nhắn, khởi động lại, cập nhật, hỗ trợ từ xa, phiếu hỗ trợ, kiểm kê và báo cáo.
- **Nhanh hay chậm tùy đường truyền:** thư mục trên máy chủ và ổ dùng chung. Đường truyền yếu thì bạn nên tắt mục này cho phòng ban Cơ sở 2.
- **Chỉ thấy trong cùng cơ sở:** nút **Tìm trong mạng** ở trang Máy in. Với máy in ở cơ sở kia, bấm **Thêm…** rồi gõ IP.
- **Không chạy:** bật máy từ xa theo **Lịch bật/tắt máy**, vì lệnh bật máy chỉ đi trong một mạng LAN.

## Đừng mở cổng 47022 ra Internet

Đừng mở thẳng (port forward) cổng 47022 của máy quản lý ra Internet để bỏ qua VPN:

- Dữ liệu qua cổng này không mã hóa, người ngoài có thể đọc được thiết lập của công ty.
- Máy quản lý bị lộ cho bất kỳ ai trên Internet dò tới.
- Hỗ trợ từ xa và thư mục trên máy chủ vẫn không chạy.

Bạn hãy dùng một trong ba cách ở trên. Cần giúp nối mạng hay ghép máy, bạn cứ [nhắn cho bọn mình](/lien-he/) nhé.
