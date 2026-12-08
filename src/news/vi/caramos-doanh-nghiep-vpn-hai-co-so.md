---
title: Quản lý máy ở hai cơ sở bằng CaramOS Doanh nghiệp: nối qua VPN hoặc Tailscale
seoTitle: CaramOS Doanh nghiệp cho hai cơ sở: nối qua VPN
description: Công ty có thêm cơ sở thứ hai? Nối hai nơi qua VPN trên router, Tailscale, hoặc chỉ cho máy quản lý nối VPN, rồi ghép máy ở cơ sở mới bằng tệp ghép máy.
date: 2026-12-08
image: /assets/news/caramos-doanh-nghiep-co-so-chinh-co-so-2.webp
imageSize: 1600x1040
imageAlt: Cơ sở chính (máy quản lý 192.168.1.5) nối với cơ sở 2 (các máy nhân viên 192.168.2.x) qua đường VPN hoặc Tailscale có khóa. Dưới cùng: Quản lý máy ở hai cơ sở, nối qua VPN hoặc Tailscale
category: Hướng dẫn
tags: CaramOS Doanh nghiệp, VPN, Tailscale, site-to-site, quản lý máy nhiều cơ sở, tệp ghép máy
---

CaramOS Doanh nghiệp quản lý các máy trong một mạng nội bộ. Khi ghép bằng mã 6 số, máy nhân viên đi hỏi khắp mạng LAN để tìm máy quản lý. Câu hỏi đó không qua được router để sang cơ sở khác, nên máy ở cơ sở thứ hai không thấy máy quản lý đặt ở cơ sở chính.

Cách làm là nối hai cơ sở thành một mạng riêng, rồi ghép các máy ở cơ sở 2 bằng **tệp ghép máy**. Tệp này ghi sẵn địa chỉ của máy quản lý, nên máy nhân viên không cần đi tìm nữa. Bài này có ba ví dụ nối mạng; bạn chọn một cách hợp với công ty mình.

## Chuẩn bị trước

Trong bài, `192.168.1.5` là IP của máy quản lý, `192.168.1.0/24` là dải mạng LAN của cơ sở chính và `192.168.2.x` là dải của cơ sở 2. Khi làm, bạn thay bằng số thật của công ty.

1. **Hai cơ sở phải dùng hai dải IP khác nhau**, ví dụ cơ sở chính `192.168.1.x` và cơ sở 2 `192.168.2.x`. Nếu đang trùng nhau, đổi dải ở một cơ sở trước.
2. **Giữ IP của máy quản lý cố định.** Trên máy quản lý, mở Terminal (Ctrl+Alt+T), gõ `hostname -I` rồi Enter; số đầu tiên là IP của máy. Trên router cơ sở chính, giữ cố định địa chỉ này cho máy quản lý (tính năng DHCP reservation, hay "IP tĩnh theo MAC"). Máy ở cơ sở 2 kết nối theo địa chỉ ghi trong tệp ghép máy; địa chỉ đổi thì chúng không tự tìm lại được.

## Chọn cách nối hai cơ sở

- **Ví dụ 1, VPN giữa hai router (site-to-site):** mọi thiết bị của hai cơ sở thấy nhau, kể cả ổ NAS và máy in. Cần router có tính năng VPN và IP tĩnh ở cả hai nơi. Muốn dùng lâu dài thì nên chọn cách này.
- **Ví dụ 2, Tailscale:** không phải đụng tới router. Cài Tailscale trên máy quản lý và trên từng máy ở cơ sở 2. Nhanh, nhưng máy quản lý phải luôn bật.
- **Ví dụ 3, chỉ máy quản lý nối VPN về router cơ sở 2:** hợp khi router cơ sở 2 có sẵn VPN cho từng máy quay vào, còn router cơ sở chính thì không làm VPN được. Cách này phải sửa một dòng trong tệp ghép máy.

## Ví dụ 1: VPN giữa hai router

Việc này do người quản trị mạng hoặc đơn vị lắp mạng của công ty làm. Các dòng router doanh nghiệp hay gặp như DrayTek, MikroTik hay TP-Link Omada đều có sẵn tính năng này.

1. Trên mỗi router, tạo một kết nối **VPN site-to-site** (có nơi gọi là LAN-to-LAN), kiểu **IPsec (IKEv2)** hoặc **WireGuard**. Ô địa chỉ đầu xa (remote gateway) điền IP tĩnh của cơ sở kia; ô mạng đầu xa (remote network) điền dải LAN của cơ sở kia.
2. Cho phép lưu lượng đi lại giữa hai dải LAN. Ít nhất, máy ở cơ sở 2 phải tới được máy quản lý qua cổng **TCP 47022** (quản lý) và **TCP 5501** (hỗ trợ từ xa).

Xong thì sang phần **Kiểm tra đường nối** bên dưới.

## Ví dụ 2: Tailscale

Tailscale nối các máy với nhau qua Internet bằng đường truyền mã hóa WireGuard. Máy quản lý chia sẻ mạng LAN của cơ sở chính cho các máy ở cơ sở 2.

> Tailscale là dịch vụ của một công ty nước ngoài. Gói miễn phí có giới hạn, và điều khoản cho doanh nghiệp có thể khác; trước khi dùng lâu dài, công ty nên xem bảng giá và điều khoản trên tailscale.com.

**Bước 1: tạo tài khoản.** Vào tailscale.com, đăng ký bằng tài khoản Google hoặc Microsoft **của công ty**. Mọi máy sẽ đăng nhập bằng tài khoản này.

**Bước 2: cài Tailscale** trên máy quản lý và trên từng máy ở cơ sở 2. Mở Terminal, dán lệnh dưới đây, bấm Enter rồi nhập mật khẩu máy:

```
wget -qO- https://pkgs.tailscale.com/stable/ubuntu/noble.noarmor.gpg | sudo tee /usr/share/keyrings/tailscale-archive-keyring.gpg >/dev/null && wget -qO- https://pkgs.tailscale.com/stable/ubuntu/noble.tailscale-keyring.list | sudo tee /etc/apt/sources.list.d/tailscale.list >/dev/null && sudo apt-get update && sudo apt-get install -y tailscale
```

**Bước 3: trên máy quản lý**, chạy lệnh sau. Đổi `192.168.1.0/24` thành dải LAN của cơ sở chính.

```
echo 'net.ipv4.ip_forward = 1' | sudo tee /etc/sysctl.d/99-tailscale.conf >/dev/null && sudo sysctl -p /etc/sysctl.d/99-tailscale.conf && sudo tailscale up --advertise-routes=192.168.1.0/24
```

Lệnh in ra một đường link `https://login.tailscale.com/...`. Mở link đó và đăng nhập bằng tài khoản của công ty.

**Bước 4: trên từng máy ở cơ sở 2**, chạy lệnh dưới đây, mở link nó in ra và đăng nhập bằng **cùng tài khoản** đó.

```
sudo tailscale up --accept-routes
```

**Bước 5: trong trang quản lý của Tailscale** (`login.tailscale.com/admin/machines`):

1. Ở dòng của máy quản lý, bấm nút **…**, chọn **Edit route settings…**, đánh dấu dải `192.168.1.0/24` rồi bấm **Save**.
2. Ở từng máy, bấm **…** rồi chọn **Disable key expiry**. Nếu bỏ qua bước này, khoảng 6 tháng sau máy sẽ tự mất kết nối và phải đăng nhập lại.

Nếu máy quản lý có bật tường lửa ufw (CaramOS để tắt sẵn), cho phép chuyển tiếp từ Tailscale bằng lệnh `sudo ufw route allow in on tailscale0`.

Máy quản lý là cửa ngõ vào mạng của cơ sở chính, nên **phải luôn bật**. Máy quản lý tắt thì máy ở cơ sở 2 cũng không vào được ổ NAS hay máy chủ ở cơ sở chính.

## Ví dụ 3: chỉ máy quản lý nối VPN về cơ sở 2

Ở đây hai router không nối với nhau. Router cơ sở 2 có sẵn VPN cho từng máy quay vào, và máy quản lý ở cơ sở chính quay VPN về đó. Trong ví dụ, router cơ sở 2 cấp cho máy quản lý địa chỉ VPN `10.0.0.200`.

1. Trên router cơ sở 2, tạo một tài khoản VPN cho máy quản lý và **giữ cố định IP VPN** của tài khoản đó, ví dụ `10.0.0.200`. Đồng thời cho phép các máy trong LAN cơ sở 2 tới được địa chỉ này qua cổng TCP 47022 và 5501.
2. Trên máy quản lý, thêm kết nối VPN theo thông tin router đưa, rồi bật lên. Lúc VPN đang bật, gõ `hostname -I` sẽ thấy thêm một địa chỉ; đó là IP VPN của máy, ví dụ `10.0.0.200`.
3. Máy quản lý phải **luôn bật và luôn nối VPN**. VPN rớt thì máy ở cơ sở 2 tạm mất liên lạc; có VPN lại, chúng tự kết nối lại trong vòng 5 phút.

Dòng `admin_url` trong tệp ghép máy ghi IP LAN của máy quản lý, ví dụ `http://192.168.1.5:47022`. Máy ở cơ sở 2 không tới được địa chỉ này, nên ở bước tạo tệp ghép máy, bạn sửa dòng đó thành IP VPN:

```
"admin_url": "http://10.0.0.200:47022",
```

![Tệp caramos-business-enroll.json mở trong Text Editor, dòng admin_url đã sửa thành http://10.0.0.200:47022](/assets/news/caramos-doanh-nghiep-tep-ghep-may-admin-url.webp 650x224)

Sửa dòng này an toàn: lúc ghép, máy nhân viên vẫn kiểm tra câu trả lời có đúng từ máy quản lý đã tạo ra tệp hay không. Bọn mình đã chạy thử ví dụ này trên hai máy CaramOS: với tệp gốc, máy nhân viên không ghép được; sửa địa chỉ xong thì ghép được ngay và nhận thiết lập của công ty.

## Kiểm tra đường nối

Trên một máy ở cơ sở 2, mở Terminal và gõ lần lượt hai lệnh dưới đây. Thay `192.168.1.5` bằng IP của máy quản lý; với ví dụ 3, dùng IP VPN của nó.

```
ping -c 3 192.168.1.5
```

Phải có 3 dòng trả lời. Nếu không có dòng nào, đường nối giữa hai cơ sở chưa thông.

```
wget -qO- -T 5 http://192.168.1.5:47022/caramos-business/v1/hello
```

Phải ra một dòng bắt đầu bằng `{"name":`, kèm tên máy quản lý. Nếu không ra gì:

- ví dụ 1: VPN hoặc tường lửa của router đang chặn cổng 47022;
- ví dụ 2: dải mạng ở bước 5 chưa được duyệt, hoặc máy chưa chạy lệnh có `--accept-routes`;
- ví dụ 3: VPN trên máy quản lý đang tắt, hoặc router cơ sở 2 chưa cho máy trong LAN tới IP VPN.

## Tạo phòng ban Cơ sở 2

Trên máy quản lý, mở **CaramOS Doanh nghiệp**, vào trang **Phòng ban**, bấm **Thêm phòng ban…** và đặt tên "Cơ sở 2".

Ở mỗi trang thiết lập, ô **Áp dụng cho** ở trên cùng cho bạn chọn riêng phòng ban này. Ví dụ, đặt máy in riêng cho cơ sở 2: ở trang **Máy in**, bấm **Thêm…** rồi gõ IP của máy in mạng.

## Ghép máy ở cơ sở 2 bằng tệp ghép máy

Mã 6 số chỉ dùng được khi hai máy cùng một mạng LAN. Máy ở cơ sở 2 thì ghép bằng tệp.

![Cửa sổ CaramOS Doanh nghiệp trên máy quản lý, hộp thoại Tạo tệp ghép máy cho phòng ban Cơ sở 2, dùng được 1 ngày, thêm được 2 máy](/assets/news/caramos-doanh-nghiep-vpn-hai-co-so.webp 1144x764)

1. Trên máy quản lý, vào **Máy nhân viên**, bấm **Thêm máy**, rồi bấm **Tạo tệp ghép máy…**. Chọn phòng ban **Cơ sở 2**, số ngày dùng được là **1**, số máy được thêm đúng bằng số máy cần ghép, ví dụ **2**. Bấm **Chọn nơi lưu…**, chọn thư mục (ví dụ Màn hình nền), giữ tên `caramos-business-enroll.json` rồi bấm **Lưu**. Nếu bạn nối theo ví dụ 3, mở tệp bằng Text Editor, sửa dòng `admin_url` như ở trên rồi lưu lại.
2. Chép tệp sang máy ở cơ sở 2, bằng USB hoặc gửi qua Zalo.
3. Trên máy đó, mở **CaramOS Doanh nghiệp**. Nếu dùng USB, cửa sổ tự tìm thấy tệp; nếu tệp đã tải về máy, bấm **Chọn tệp…**. Bấm **Ghép máy bằng tệp này…**, kiểm tra đúng tên máy quản lý của công ty, bấm **Ghép máy** rồi nhập mật khẩu.
4. Ghép xong thì **xóa tệp** khỏi USB, Zalo và thư mục Tải về. Ai giữ tệp cũng thêm được máy vào công ty cho tới khi tệp hết hạn hoặc hết lượt; muốn chặn sớm, bấm **Thu hồi** ở trang **Thêm máy**.

## Hai cơ sở đã nối thì dùng được gì

- **Chạy như ở cùng một nơi:** chính sách của công ty (hình nền, trình duyệt, USB, Wi-Fi, ứng dụng…), khóa máy, gửi tin nhắn, khởi động lại, cập nhật, hỗ trợ từ xa, phiếu hỗ trợ, kiểm kê và báo cáo.
- **Chạy, nhưng nhanh hay chậm tùy đường truyền:** thư mục trên máy chủ và ổ dùng chung. Đường truyền giữa hai cơ sở yếu thì nên tắt mục này cho phòng ban Cơ sở 2.
- **Chỉ thấy trong cùng cơ sở:** nút **Tìm trong mạng** ở trang Máy in. Máy in ở cơ sở kia thì bấm **Thêm…** và gõ IP.
- **Không chạy:** bật máy từ xa theo **Lịch bật/tắt máy**, vì lệnh bật máy chỉ đi trong một mạng LAN.

## Đừng mở cổng 47022 ra Internet

Có thể bạn sẽ nghĩ tới chuyện mở (port forward) cổng 47022 của máy quản lý ra Internet cho nhanh, khỏi cần VPN. Dữ liệu qua cổng này không mã hóa, nên khi đi qua Internet, người ngoài có thể đọc được thiết lập của công ty. Máy quản lý cũng lộ ra cho bất kỳ ai trên Internet dò tới, mà hỗ trợ từ xa và thư mục trên máy chủ vẫn không chạy. Hãy dùng một trong ba cách ở trên.

Cần giúp nối mạng hay ghép máy, bạn [nhắn cho bọn mình](/lien-he/) nhé.
