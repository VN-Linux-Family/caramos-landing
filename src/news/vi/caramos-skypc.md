---
title: CaramOS x skyPC: máy nhẹ ở đây, máy mạnh ở xa
seoTitle: skyPC trên CaramOS: điều khiển máy mạnh từ máy nhẹ
description: skyPC, phần mềm điều khiển máy tính từ xa của người Việt, có bản Linux chạy trên CaramOS. Máy cũ chạy CaramOS mở skyPC là làm được việc nặng trên một máy mạnh ở xa.
date: 2026-12-11
image: /assets/news/caramos-skypc.webp
imageSize: 1080x702
imageAlt: Logo skyPC và CaramOS cạnh nhau, bên dưới là hình một laptop nối tới một máy tính để bàn mạnh
category: Đối tác
tags: skyPC, điều khiển máy tính từ xa, remote desktop trên Linux, máy cũ, phần mềm Việt
---

Làm một sản phẩm công nghệ tử tế ở Việt Nam vốn đã không dễ. CaramOS chọn bài toán hệ điều hành: Linux miễn phí, có sẵn tiếng Việt và bộ gõ, cài ứng dụng bằng nút bấm, và chạy mượt trên máy 2 GB, 4 GB mà nhiều gia đình, văn phòng nhỏ và phòng máy trường học đang có. skyPC chọn bài toán điều khiển máy tính từ xa: tự xây công nghệ truyền hình ảnh đủ nhanh để làm việc, làm đồ họa và chơi game qua mạng.

Đặt hai mảnh ghép cạnh nhau, khoảng cách giữa máy gọn nhẹ và công việc nặng coi như biến mất. Đó là lý do skyPC và CaramOS bắt tay đồng hành.

## Cái máy nhẹ hết đường ở đâu

Cài CaramOS lên máy cũ thì học online, soạn văn bản, dùng Zalo, xem phim đều ổn. Nhưng rồi một ngày bạn cần dựng một đoạn video, chạy một phần mềm chỉ có bản Windows, hay chơi một game nặng. Máy 4 GB RAM không gánh nổi, và câu trả lời quen thuộc là mua máy mới.

Có một cách khác: để máy mạnh ở một chỗ, ở nhà hay ở công ty, rồi dùng cái máy nhẹ đang cầm để điều khiển nó từ xa. Màn hình, chuột, bàn phím là của máy nhẹ; sức tính toán là của máy mạnh.

## skyPC là gì

skyPC là phần mềm điều khiển máy tính từ xa do công ty Sub2S ở Hà Nội phát triển. Theo [trang skyPC](https://theskypc.com/vi), phần mềm miễn phí cho cá nhân, chạy trên Windows, macOS, Linux, Android và cả trình duyệt web. Bản Windows, macOS và Linux vừa nhận kết nối vừa điều khiển được máy khác.

Nhà làm skyPC công bố độ trễ kết nối trực tiếp dưới 10 ms, hình tới 4K và 240 khung hình mỗi giây, màu đầy đủ 4:4:4 cho chữ sắc nét, và mã hóa đầu cuối AES-256. Đây là số liệu của skyPC; bọn mình chưa tự đo.

## Cài skyPC trên CaramOS

Bọn mình đã thử skyPC 0.13.1 trên CaramOS 1.5.4 bản Xfce: cài xong là chạy, không phải sửa gì.

1. Vào [trang tải skyPC](https://theskypc.com/vi/download), ở mục **Linux** bấm **Tải .deb (x64)**. Bản .deb dành cho Ubuntu 22.04 trở lên, CaramOS dựng trên Ubuntu 24.04 nên dùng đúng bản này.
2. Bấm đúp vào tệp `skypc_..._amd64.deb` vừa tải trong thư mục Tải về, rồi làm theo cửa sổ cài đặt; máy hỏi mật khẩu thì nhập mật khẩu của bạn. Quen dùng Terminal thì gõ lệnh dưới đây trong thư mục Tải về cũng được.
3. Mở **skyPC** từ menu, đăng nhập bằng email, tài khoản Google hoặc số điện thoại.

```
sudo apt install ./skypc_*_amd64.deb
```

![skyPC 0.13.1 trên CaramOS 1.5.4 bản Xfce: cửa sổ đăng nhập của skyPC, biểu tượng skyPC trên thanh tác vụ và trong khay hệ thống](/assets/news/skypc-tren-caramos-xfce.webp 1280x800)

## Mấy điều nên biết

- skyPC tự chạy khi đăng nhập và có biểu tượng trong khay. Gói còn cài một dịch vụ chạy nền (`skypc-host`) để máy nhận được kết nối từ xa. Không dùng nữa thì gỡ skyPC trong mục **Đã cài** của App Center.
- skyPC là phần mềm mã nguồn đóng của Sub2S. Câu hỏi về tài khoản, tính năng hay lỗi trong skyPC, bạn gửi cho đội skyPC qua [theskypc.com](https://theskypc.com/vi). Cài trên CaramOS mà vướng thì bấm nút **Góp ý & hỗ trợ** trên thanh tác vụ để báo cho bọn mình.
- skyPC chưa có trong App Center. Có gì mới, bọn mình sẽ báo trên trang Tin tức.

## Cùng kiến tạo hệ sinh thái phần mềm Việt

Bọn mình tin phần mềm Việt sẽ đi xa hơn nhiều khi các đội ngũ chịu kết nối và bổ trợ cho nhau. Một bên lo cho cái máy cũ chạy mượt và miễn phí, một bên lo cho đường nối tới máy mạnh thật nhanh.

Nếu bạn đang làm phần mềm cho người Việt và muốn đồng hành cùng CaramOS, hãy nhắn cho bọn mình qua trang [Liên hệ](/lien-he/).
