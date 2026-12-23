// The Digital signatures page (/chu-ky-so/, /en/digital-signatures/), in Vietnamese and English. content.js adds it
// to copy.vi and copy.en as `signing`, before its typography pass.
//
// Facts come from reports/Ký số Linux VGCA và FlyGo.md and reports/MISA chữ ký số trên Linux.md in the CaramOS repo:
// the vendors' own pages, a static reading of the VGCA_XeOnline source and of the FlyGo Linux package 2026.11.02.1
// (nothing was installed or run outside test VMs), and the law texts. Every claim about the two apps by others has
// a line in research_notes/Ký số Linux VGCA và FlyGo/landing_claims_evidence.md. Nothing here was tried with a real
// token yet, and the page says so wherever it matters. The Mkt session reviewed the copy on 28/11/2026.
//
// CaramOS's own app, Ký số CaramOS (packages/caramos-ky-so in the CaramOS repo, "Kiểm tra chữ ký PDF" and "Ký PDF"),
// was tried on fresh CaramOS 1.5.2 VMs with a SoftHSM software token only, and its checker on public PDFs that state
// bodies signed with Ban Cơ yếu certificates. The page says only what was seen there: never that an agency, a portal
// or other software accepts the files it signs.
//
// Checked again on 23/12/2026 with CaramOS 1.6.0 (Ký số CaramOS 0.1.1): still no real token. The checker's picture is a
// public document signed by Ban Cơ yếu, showing the organisation's signature only.
//
// The three app blocks keep the same anchors in both languages, because the App Center's "Tìm hiểu thêm" buttons
// and links open them: ky-so-caramos, vgca-xeonline, ky-so-da-nang.
const shots = '/assets/screenshots';
// CaramOS 1.6.0 windows on its wallpaper, all the same size (public/assets/shots, each with an -800w copy for phones).
const shot = (name, alt) => [`/assets/shots/${name}.webp`, alt, 1600, 1000];
const appAnchors = { caramos: 'ky-so-caramos', xeonline: 'vgca-xeonline', flygo: 'ky-so-da-nang' };
const caramosSource = 'https://github.com/VN-Linux-Family/CaramOS/tree/main/packages/caramos-ky-so';
const xeonlineRepo = 'https://github.com/TranManhHungDNO/VGCA_XeOnline';
const flygoSite = 'https://signer.flygo.vn/';
// The App Center release that brings the Chữ ký số step; the page goes live together with it.
const appCenterVersion = '0.5.0';
const mailto = (email, subject, body) => `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export function signingCopy(links) {
  return {
    vi: {
      seo: {
        title: 'Chữ ký số trên Linux: USB token, ký PDF trên CaramOS',
        description: 'Chữ ký số trên Linux làm được tới đâu: USB token, ký và kiểm tra chữ ký PDF, kê khai thuế, hóa đơn. Ba phần mềm trong App Center, ghi rõ chỗ chưa thử.',
      },
      // The breadcrumb's name for this page (the page is not in the menu).
      navName: 'Chữ ký số',
      anchors: { map: 'so-do', what: 'la-gi', apps: 'phan-mem', help: 'giup-thu', faq: 'hoi-dap', ...appAnchors },
      // Written on its own and kept short, like parts-content.js (owner, 22/12/2026): SigningPage.jsx draws `apps.short`
      // here. The English has the earlier, longer blocks. Every warning about the two apps by others stays.
      hero: {
        title: 'Chữ ký số trên Linux',
        lead: 'Ký file PDF và kiểm tra chữ ký số ngay trên CaramOS.',
        status: ['Ký bằng USB token đang thử nghiệm.', 'Bọn mình mới thử với token giả lập, chưa thử với token thật.'],
        cta: 'Tải CaramOS',
        link: ['Thử với token của bạn ↓', '#giup-thu'],
        image: shot('chu-ky-so', 'Cửa sổ Ký PDF: file cần ký, chứng thư số thử nghiệm trong token giả lập và nút Ký'),
      },
      map: {
        title: 'Cần ký gì thì dùng gì',
        lead: 'Ô xanh đậm là phần mềm của CaramOS. Ô viền đứt là phần mềm bên ngoài, bọn mình chưa kiểm chứng.',
      },
      apps: {
        title: 'Phần mềm ký số trong App Center',
        lead: 'Mở App Center, vào Gợi ý, chọn nhóm Chữ ký số.',
        knowTitle: 'Cần biết',
        short: [
          {
            id: appAnchors.caramos,
            name: 'Ký số CaramOS',
            maker: 'Của CaramOS, mã nguồn mở',
            lead: 'Bấm chuột phải vào file PDF để ký bằng USB token, hoặc xem ai đã ký, ký lúc nào, nội dung có bị sửa sau khi ký không.',
            image: shot('ky-so-kiem-tra', 'Cửa sổ Kiểm tra chữ ký PDF: chữ ký của Ban Cơ yếu Chính phủ trên một văn bản công khai còn nguyên vẹn, có dấu thời gian'),
            know: [
              'Có sẵn phần đọc token ePass2003, loại phần lớn nhà cung cấp ở Việt Nam dùng. Token Longmai, Bit4id, SafeNet cần thêm driver của hãng.',
              'Chỉ ký file PDF, không ký được trên cổng thuế, BHXH, hải quan hay hóa đơn. Bọn mình chưa nộp thử file đã ký ở đâu, nên chưa biết nơi nhận có chấp nhận không.',
              'File gốc và chữ ký của người ký trước giữ nguyên, bản đã ký lưu thành file mới.',
              'Gõ mã PIN cẩn thận: gõ sai vẫn bị tính lượt, và với token ePass2003, phần mềm chưa biết còn mấy lượt.',
              'Kiểm tra chữ ký chạy ngay trên máy, không gửi file đi đâu. Kết quả để tham khảo, không có giá trị pháp lý.',
            ],
            link: ['Mã nguồn trên GitHub', caramosSource],
          },
          {
            id: appAnchors.xeonline,
            name: 'VGCA_XeOnline',
            maker: 'Của bên ngoài: dự án cá nhân trên GitHub, không phải của Ban Cơ yếu Chính phủ',
            lead: 'Ký file PDF bằng token Bit4id, kèm hình con dấu, theo tác giả. Bọn mình mới đọc mã nguồn, chưa chạy thử.',
            know: [
              'Đừng dùng cho file đã có người ký: chữ ký cũ sẽ bị hỏng.',
              'Ký nhiều file một lần mà gõ sai mã PIN thì token có thể bị khóa.',
              'Chữ ký không kèm dấu thời gian, nên phần mềm kiểm tra của Ban Cơ yếu có thể báo “Không đủ thông tin để xác thực chữ ký”.',
              'Chưa ký được trên các cổng hay trong hệ thống quản lý văn bản.',
            ],
            link: ['Trang dự án trên GitHub', xeonlineRepo],
          },
          {
            id: appAnchors.flygo,
            name: 'Ký số đa năng',
            maker: 'Của bên ngoài: Công ty TNHH Công nghệ FlyGo, mã nguồn đóng, bản beta',
            lead: 'Theo FlyGo, ký được trên cổng thuế, BHXH, hải quan và hóa đơn MISA bằng token ePass2003 của MISA-CA, FPT-CA, VNPT-CA. Bọn mình chưa chạy thử, cũng chưa thấy ai kiểm chứng với token thật.',
            know: [
              'Khi ký trên một số cổng, phần mềm thêm vào máy một chứng thư gốc dùng chung cho mọi máy, hạn tới năm 2036. Ai giữ khóa bí mật của chứng thư đó thì giả được bất kỳ trang web nào. Bọn mình không thấy khóa này trong bộ cài. Gỡ bằng App Center thì chứng thư được gỡ theo.',
              'Phần mềm tự cập nhật bằng quyền quản trị, bản mới không được ký. Máy chủ của FlyGo mà bị chiếm thì máy bạn không phân biệt được bản giả.',
              'Bọn mình không thấy tiện ích Chrome của phần mềm này trên Chrome Web Store. Bạn phải tự cài từ file .zip, và tiện ích đọc, sửa được mọi trang web bạn mở.',
              'Có phần gửi số liệu sử dụng về máy chủ của FlyGo, bọn mình chưa rõ gồm những gì.',
              'Mã PIN chỉ gõ trong cửa sổ của phần mềm, không đi qua trình duyệt.',
            ],
            link: ['Trang của FlyGo', flygoSite],
          },
        ],
        disclaimerTitle: 'Miễn trừ trách nhiệm',
        disclaimer: [
          'VGCA_XeOnline và Ký số đa năng không phải của CaramOS. Những gì ghi ở đây là phân tích của Vietnam Linux Family, dựa trên trang giới thiệu, mã nguồn và bộ cài xem ngày 27/11/2026, tới nay có thể đã khác. CaramOS không chịu trách nhiệm về hai phần mềm này, bạn cân nhắc kỹ trước khi cài.',
        ],
        // [text before the link, link text, href]; a full stop follows the link.
        disclaimerContact: ['Bạn là tác giả và muốn sửa hoặc gỡ phần này? Liên hệ bọn mình qua', 'trang Liên hệ', '/lien-he/#sua-thong-tin'],
      },
      // Anyone with CaramOS and a token tries it on their own and tells us; no sign-up (owner, 7/12/2026).
      help: {
        title: 'Thử với token của bạn',
        lead: 'Bạn có USB token thì thử giúp bọn mình nhé, với một file PDF không quan trọng.',
        steps: [
          ['Cài Ký số CaramOS', 'Mở App Center, vào Gợi ý, nhóm Chữ ký số.'],
          ['Ký một file PDF', 'Cắm token, bấm chuột phải vào file, chọn “Ký số bằng USB token”.'],
          ['Kiểm tra lại', 'Bấm chuột phải vào file vừa ký, chọn “Kiểm tra chữ ký số”.'],
          ['Báo kết quả', 'Token của nhà cung cấp nào, ký được không, máy báo gì.'],
        ],
        button: 'Gửi kết quả qua email',
        mail: mailto(links.contactEmail, 'Kết quả thử Ký số CaramOS', 'Token của nhà cung cấp:\nKý được không, máy báo gì:\nMáy đang chạy CaramOS bản:\nBạn hay ký ở đâu (cổng thuế, BHXH, hóa đơn...):\n'),
        notes: [
          'Đừng gửi file có thông tin riêng, kể lại kết quả là đủ.',
          'Bọn mình không bao giờ hỏi mã PIN hay mật khẩu của bạn.',
        ],
      },
      faq: {
        title: 'Câu hỏi thường gặp',
        items: [
          ['Chữ ký số là gì?', 'Là chữ ký trên giấy tờ điện tử, tạo bằng một chìa khóa bí mật cất trong USB token, SIM hoặc máy chủ của nhà cung cấp. Giấy tờ bị sửa một chữ là chữ ký báo hỏng. Theo Luật Giao dịch điện tử 2023 (Điều 23), chữ ký số có giá trị như chữ ký tay, chữ ký số của cơ quan, tổ chức thay được con dấu.'],
          ['Token của tôi dùng được không?', 'VNPT-CA, Viettel-CA, MISA-CA và phần lớn nhà cung cấp khác dùng token Feitian ePass2003. Ký số CaramOS cài kèm phần đọc loại này, mới thử trên token giả lập. Token Longmai (mToken), Bit4id, SafeNet cần thêm driver của hãng.'],
          ['Dấu thời gian trên chữ ký lấy từ đâu?', 'Ký số CaramOS lấy qua mạng: chứng thư của Ban Cơ yếu dùng máy chủ của Ban Cơ yếu, chứng thư khác dùng DigiCert hoặc Sectigo. Giấy tờ cần xác thực giờ ký theo Nghị định 23/2025 (Điều 32) thì bạn hỏi nhà cung cấp chữ ký số địa chỉ máy chủ của họ, rồi nhập vào phần Nâng cao của cửa sổ Ký PDF.'],
          ['Khai thuế, BHXH, xuất hóa đơn trên CaramOS được không?', 'Ít phải cài nhất là ký số từ xa như VNPT SmartCA, MISA eSign: bạn xác nhận trên điện thoại. Theo MISA, cổng thuế nhận ký từ xa cho tờ khai nhưng chưa nhận cho hồ sơ đính kèm; BHXH vẫn yêu cầu cài công cụ ký trên máy. Với USB token, chương trình ký của các cổng chưa có bản Linux. Cách khác là mở một máy Windows Pro trong công ty qua Remmina. Bọn mình chưa thử trên cổng thật.', ['Remmina ở trang Doanh nghiệp', '/doanh-nghiep/']],
          ['Chữ ký số của Ban Cơ yếu dùng được không?', 'Trong hệ thống quản lý văn bản của cơ quan thì chưa, vì chương trình ký chỉ có bản Windows. Còn kiểm tra chữ ký của Ban Cơ yếu trong file PDF thì được, bằng Ký số CaramOS.'],
          ['Nhiều người dùng chung một token được không?', 'Không nên. Ai bấm ký thì chữ ký vẫn tính là của chủ chứng thư. Luật Giao dịch điện tử 2023 (Điều 22) yêu cầu dữ liệu tạo chữ ký “chỉ thuộc sự kiểm soát của chủ thể ký tại thời điểm ký”. Doanh nghiệp xin được chứng thư cho từng người. Đây là cách bọn mình đọc luật, cần chắc chắn thì bạn hỏi luật sư.'],
          ['Sao App Center có cả phần mềm chưa kiểm chứng?', 'Nhiều bạn cần ký trên các cổng, mà Ký số CaramOS chỉ ký được file PDF. App Center báo rõ trước khi cài để bạn tự quyết.'],
        ],
        ids: ['la-gi'],
      },
    },
    en: {
      seo: {
        title: 'Digital signatures on Linux: USB tokens and PDFs on CaramOS',
        description: 'Digital signatures on Linux today: USB tokens, signing and checking PDFs, tax and invoice filing. Three apps in the CaramOS App Center, and what is untested.',
      },
      navName: 'Digital signatures',
      anchors: { map: 'map', what: 'what', today: 'today', apps: 'apps', help: 'help-us-test', faq: 'questions', ...appAnchors },
      hero: {
        pain: 'Thinking digital signatures need Windows',
        title: 'Digital signatures on Linux: what works, what does\u00a0not',
        lead: 'A digital signature is the signature and stamp on an electronic document. CaramOS is based on Linux Mint and Ubuntu, so most of this page applies to them too. The CaramOS App Center has a Digital signatures step with three apps, one by CaramOS and two by others.',
        status: ['We have not tried any of this with a real token yet.', 'The page marks what we checked and what is only the maker’s word.'],
        cta: 'See the three apps',
        helpLink: 'Have a token? Try it yourself',
        image: [`${shots}/app-center-signing-step.webp`, 'The Digital signatures step in the CaramOS App Center, in Vietnamese, with three apps: Ký số CaramOS (CaramOS Digital Signatures), VGCA_XeOnline and Ký số đa năng, none selected', 720, 305],
        caption: 'The Digital signatures step in the App Center (Vietnamese). Nothing is selected for you.',
        facts: [
          ['PDF files', 'sign with a USB token and check signatures with CaramOS Digital Signatures; signing tried only with a software token so far'],
          ['Tax and invoices', 'remote signing needs the least setup; the portals’ signing programs have no Linux version'],
          ['State agency documents', 'cannot be signed on Linux yet'],
        ],
      },
      map: {
        title: 'What you need to sign, and how',
        lead: 'Start from what you need to sign and follow the arrows to the way to do it on CaramOS today. The dark green box is CaramOS’s own app; dashed boxes are apps by others that we have not checked. The table below has the details.',
      },
      today: {
        title: 'What you can sign on CaramOS today',
        answer: 'On Linux (CaramOS, Ubuntu, Linux Mint), OpenSC reads some USB tokens, and others need the maker’s driver. Ubuntu’s own OpenSC cannot read the Feitian ePass2003 tokens most Vietnamese providers issue, so CaramOS Digital Signatures brings an OpenSC with patches from the OpenSC project for them. On CaramOS, to sign PDF files with a token and to check the signatures in PDF files, use CaramOS Digital Signatures (Ký số CaramOS in Vietnamese) from the App Center. The signing programs that tax, social insurance and invoice portals call have no Linux version, so remote signing needs the least setup, where a portal accepts it. Signing in state agencies’ document management systems does not work yet. We have tried CaramOS Digital Signatures with a software token in virtual machines only, and none of this with a real token.',
        note: 'Each row says how far we have checked. “The maker says” means we have only read the maker’s own description.',
        head: ['Task', 'On CaramOS'],
        checkLabel: 'Checked:',
        rows: [
          ['The computer reads a USB token', 'Install CaramOS Digital Signatures from the App Center; it brings the token software (pcscd, CCID, OpenSC). This OpenSC carries patches from the OpenSC project to read Feitian ePass2003 tokens, the kind most Vietnamese providers issue; OpenSC has not yet merged the part that reads Feitian’s layout. Longmai (mToken) tokens, Bit4id tokens from the Government Cipher Committee and SafeNet tokens also need the maker’s driver.', 'an emulated ePass2003 token, plugged into a virtual machine’s virtual USB port, is read and signs; not yet with a real token.'],
          ['Signing PDF files with a USB token', 'CaramOS Digital Signatures: right-click a PDF file, choose “Sign with a USB token” (“Ký số bằng USB token” on a Vietnamese system) and type the PIN. The signature carries a timestamp (needs the internet) and is added after the earlier ones, so an earlier signer’s signature stays intact. The signed file is saved as a new file. VGCA_XeOnline and Ký số đa năng do this too, the makers say.', 'CaramOS Digital Signatures tried on CaramOS 1.5.2 virtual machines with a software token (SoftHSM), not yet with a real token.'],
          ['Checking the digital signatures in a PDF file', 'CaramOS Digital Signatures: right-click a PDF file and choose “Check digital signatures” (“Kiểm tra chữ ký số” on a Vietnamese system). For each signature it says who signed, which provider issued the certificate, when it was signed, whether there is a timestamp, whether the signed part is intact, and whether the certificate leads to a Vietnamese root. The result is for your reference; it does not replace official validation.', 'tried on public PDF files that state bodies signed with Government Cipher Committee certificates, and on files signed with a software token.'],
          ['Filing tax and social insurance, issuing invoices, with remote signing', 'Remote signing, such as VNPT SmartCA or MISA eSign, needs the least setup, because the key stays with the provider and you confirm each signature on your phone. How far each portal accepts it varies. According to MISA, the tax public services portal accepts remote signing for returns but not yet for attachments. The social insurance guides still ask for a signing tool installed on the computer, even with remote signing. Ask your signature provider whether the portal you use accepts it.', 'not yet on a real portal.'],
          ['Filing tax and social insurance, issuing invoices, paying customs duties, with a USB token', 'The signing programs (plugins) that portals call have no Linux version. FlyGo says Ký số đa năng replaces them for ePass2003 tokens from MISA-CA, FPT-CA and VNPT-CA.', 'not yet with a real token.'],
          ['Signing in a state agency’s document management system', 'Not yet. The signing program these systems call exists only for Windows, and we have found nothing on Linux that replaces it.', 'the Government Cipher Committee’s software list has no Linux version (checked 27/11/2026).'],
          ['Using software that runs only on Windows', 'Remmina, at the App Center’s For your company step, opens the screen of an office computer running Windows Pro or Windows Server. The token is plugged into that Windows computer.', 'Remmina is in the App Center; signing through Remmina not yet tried.'],
        ],
      },
      what: {
        title: 'What a digital signature is',
        lead: 'The signature is made with a secret key, kept in a USB token, in a phone’s SIM card or in the provider’s secure server. Whoever receives the document checks the signature with the certificate that comes with it, an electronic record of whose signature it is, issued by the signature provider. Changing a single word breaks the signature. Under Vietnam’s 2023 Law on Electronic Transactions (Article 23), a digital signature counts as a handwritten one, and an organisation’s digital signature can replace its stamp.',
        systemsTitle: 'The two kinds you will meet',
        systems: [
          ['Public digital signatures', 'For companies and citizens, issued by licensed providers such as VNPT, Viettel, MISA, FPT and Bkav. Used to file tax, social insurance and customs declarations, issue invoices and sign contracts.'],
          ['Official-duty digital signatures', 'Issued by the Government Cipher Committee (Ban Cơ yếu Chính phủ) to state bodies and their staff, including teachers in public schools and public health workers. Used to sign in the agencies’ document management systems.'],
        ],
      },
      keys: {
        title: 'Where the key is kept',
        items: [
          ['USB token', 'A device you plug in. Software on the computer asks for the PIN, then has the token sign. This kind needs the most software on the computer, so it is the hardest to use on Linux.'],
          ['Signing SIM', 'The key lives in the phone’s SIM card, and you confirm the signature on the phone. This does not depend on the computer, but we do not know yet which portals accept it.'],
          ['Remote signing', 'The key lives in the provider’s server, for example with VNPT SmartCA, Viettel MySign or MISA eSign. You confirm each signature in a phone app. Some services need only a browser; some portals still want a signing tool installed on the computer.'],
        ],
      },
      apps: {
        title: 'Three signing apps in the App Center',
        lead: 'Open the App Center and go to the Digital signatures step. Nothing is selected for you. When you pick an app made by others, the App Center shows a notice with three buttons: Cancel, Learn more (which opens its part of this page) and Install.',
        disclaimerTitle: 'Disclaimer',
        disclaimer: [
          'VGCA_XeOnline and Ký số đa năng are not made by CaramOS, and we have not tried them with a real token. What this page says about them is Vietnam Linux Family’s (VNLF) own analysis, based on their makers’ pages, source code and installers as we read them on 27/11/2026. The makers may have updated their software since.',
          'CaramOS is not responsible for these apps. Think it over before you install them, and ask their makers directly if you need help.',
        ],
        disclaimerContact: ['If you made one of these apps and need something corrected, or want this part removed, please reach us through the', 'Contact page', '/en/contact/#corrections'],
        dialog: [`${shots}/app-center-signing-flygo.webp`, 'The App Center’s notice before installing Ký số đa năng, in Vietnamese, with the buttons Cancel, Learn more and Install', 'The notice before installing Ký số đa năng (Vietnamese). Learn more is the default button.', 590, 382],
        items: [
          {
            id: appAnchors.caramos,
            name: 'CaramOS Digital Signatures',
            maker: 'By CaramOS; “Ký số CaramOS” on a Vietnamese system',
            facts: [
              ['Made by', 'CaramOS. The package brings the pcscd and libccid token software from Ubuntu, and an OpenSC with patches from the OpenSC project'],
              ['Source code', 'Open, GPL-3.0 or later'],
              ['Tokens', 'Feitian ePass2003, the kind most Vietnamese providers issue, thanks to the patch in the bundled OpenSC; others that OpenSC reads. Longmai, Bit4id and SafeNet tokens also need the maker’s driver'],
              ['Status', `In the App Center from version ${appCenterVersion}. Tried in virtual machines with a software token, not yet with a real token`],
            ],
            figures: [
              [`${shots}/ky-so-caramos-kiem-tra.webp`, 'The Check PDF signatures window, in Vietnamese, on the 7th signature of a public document signed by the Government Cipher Committee: intact, the certificate leads to the committee’s G2 root, timestamp present and checked', 'Checking a public document with 7 digital signatures (Vietnamese). The picture shows only the organisation’s signature.', 760, 752],
              [`${shots}/ky-so-caramos-ky-pdf.webp`, 'The Sign PDF window, in Vietnamese: one file to sign, three certificates on a software token with an expired one greyed out, and the option to show the signature on the last page', 'Signing with a software token (SoftHSM) in a virtual machine (Vietnamese). The names on the certificates are test names.', 760, 752],
            ],
            canTitle: 'What it does',
            can: [
              'Checks the digital signatures in a PDF file: who signed, when, whether the signed part is intact, whether the certificate leads to a Vietnamese root.',
              'Signs PDF files with a USB token, with a timestamp. If you want, a small box with your name and the signing time appears on the first or last page. The signature is added after the earlier ones, so an earlier signer’s signature stays intact. The signed file is saved as a new file and the original stays as it was.',
              'A wrong PIN stops it at once, with no second try, and it tells you when the token reports one try left or a locked PIN. The token still counts that wrong try.',
              'Opens with a right-click on a PDF file in the file manager, in both the Cinnamon and Xfce editions.',
            ],
            knowTitle: 'Good to know',
            knowNote: 'We tried it on CaramOS 1.5.2 virtual machines with emulated tokens: SoftHSM, and an emulated ePass2003 plugged into a virtual USB port. Not yet with a real token.',
            know: [
              'It cannot sign on the tax, social insurance, customs or invoice portals, because they call signing programs of their own.',
              'We have not yet submitted a file signed with CaramOS Digital Signatures to any agency or software, so we do not know whether they accept it.',
              'Ubuntu 24.04’s own OpenSC cannot read ePass2003 tokens in Feitian’s own data layout, the one most Vietnamese providers use. The OpenSC that comes with CaramOS Digital Signatures carries patches from the OpenSC project for it. OpenSC has not yet merged the part that reads Feitian’s layout, and we have tried it on emulated tokens only.',
              'With ePass2003 tokens in Feitian’s layout, CaramOS Digital Signatures cannot read how many PIN tries are left yet, so it cannot warn you before the last one. Type the PIN carefully.',
              'If the Sign PDF window says “A token is plugged in but cannot be read” while your token is in, please tell us, with the name of your token’s provider.',
              'The check runs on your computer and sends the file nowhere. The result is for your reference only; it does not replace official validation.',
              'The package comes with the root certificates of Vietnam’s National Electronic Authentication Centre (NEAC) and of the Government Cipher Committee, for checking documents only. They are not added to the computer’s shared certificate store, so browsers do not trust any extra website because of them.',
              'Timestamps: Government Cipher Committee certificates use the committee’s timestamp server. Other certificates use DigiCert, or Sectigo when DigiCert does not answer, both international services. The timestamp server receives only a hash of the signature, never the file.',
              'Under Decree 23/2025 (Article 32), when the signing time has to be verified, the recipient checks a timestamp from a licensed timestamp provider. If your documents need this, ask your signature provider for the address of its timestamp server and enter it under Advanced in the Sign PDF window.',
              'Getting a timestamp needs the internet. Offline, the Sign PDF window asks whether to sign without one. The Government Cipher Committee’s checker may then report that there is not enough information to validate the signature.',
              'To find out whether a certificate has been revoked, press “Check revocation over the internet” in the Check PDF signatures window. The computer does not check this by itself.',
            ],
            link: ['Source code on GitHub', caramosSource],
          },
          {
            id: appAnchors.xeonline,
            name: 'VGCA_XeOnline',
            maker: 'By others: a personal project on GitHub',
            facts: [
              ['Made by', 'One person, published on GitHub. Not software from the Government Cipher Committee, though its name says VGCA'],
              ['Source code', 'Public. The README says MIT licence, but the repository has no licence file'],
              ['Tokens', 'Bit4id, the author says; SafeNet in testing. You install the maker’s driver yourself'],
              ['Status', 'Published on GitHub on 6 July 2026, last updated on 8 July 2026 (checked 27/11/2026)'],
            ],
            canTitle: 'What it does, the author says',
            can: [
              'Signs PDF files with a token plugged into the computer, with a picture of the stamp.',
              'Signs many files at once.',
              'The author says it was tested on Ubuntu 24.04 and Linux Mint 22.',
            ],
            knowTitle: 'Before you install',
            knowNote: 'We read the source code, without running it.',
            know: [
              'It cannot sign on portals or in document management systems yet, because the part that connects to the browser is unfinished.',
              'Signatures carry no timestamp, a trusted server’s record of when you signed. The Government Cipher Committee’s checker may therefore report that there is not enough information to validate them.',
              'Signing a file that is already signed breaks the earlier signature. It therefore cannot be the second signer, such as a clerk signing after the director.',
              'Mistyping the PIN while signing many files at once may lock the token, because the program tries the wrong PIN again for each file.',
            ],
            link: ['The project on GitHub', xeonlineRepo],
          },
          {
            id: appAnchors.flygo,
            name: 'Ký số đa năng',
            maker: 'By others: FlyGo Technology Co., Ltd.',
            facts: [
              ['Made by', 'FlyGo Technology Co., Ltd. (Công ty TNHH Công nghệ FlyGo), Hanoi. FlyGo does not issue certificates, so you still need a token from a signature provider'],
              ['Source code', 'Closed. We found no terms of service or prices on FlyGo’s site'],
              ['Tokens', 'Only ePass2003 tokens from MISA-CA, FPT-CA and VNPT-CA. No token maker’s driver needed'],
              ['Status', 'Beta, according to FlyGo’s page, which mentions a trial group'],
            ],
            canTitle: 'What it does, FlyGo says',
            can: [
              'Replaces the signing program that portals call: the tax portals (tax filing, public services, e-invoices), MISA and M-\u2060Invoice invoices, social insurance filing through EFY and VNPT, and the customs 24/7 payment portal.',
              'Signs PDF and XML files (XML is the file format of tax returns and invoices).',
              'Lets several people sign remotely through one token plugged into one computer.',
            ],
            knowTitle: 'Before you install',
            knowNote: 'We read its Linux installer, version 2026.11.02.1, without running it.',
            know: [
              'The PIN is typed only in the program’s own window on the computer with the token, never in the browser or a web page.',
              'We have found no public source showing it signing with a real token on these portals.',
              'When you sign on some portals, such as the customs e-payment portal, it adds a root certificate to the computer so that browsers trust the signing program on it. A root certificate is what the computer relies on to trust a website. Every installation of Ký số đa năng has the same one, valid until 2036, and it is not limited to any website. Whoever holds its private key can therefore make certificates for any website that your computer will trust. We did not find that private key in the installer.',
              'FlyGo’s package leaves this certificate behind when you uninstall it. Removing it with the App Center removes the certificate too.',
              'The program contains a part that sends usage data to FlyGo’s server, for example at installation, when a token is plugged in and when signing. We have not run it, so we do not know what it sends.',
              'The program contains a part that downloads new versions from FlyGo’s server and installs them with administrator rights. Unlike Ubuntu’s updates, these are not signed, and their checksum sits on the same server as the file. If that server were taken over, your computer could not tell a fake update from a real one.',
              'We could not find its Chrome extension on the Chrome Web Store. FlyGo’s page says to download a .zip file, unzip it, turn on Developer mode and choose “Load unpacked”. The extension can read and change what is on every website you open.',
              'If you let other people sign through your token, every signature counts as yours (see the questions below).',
            ],
            link: ['FlyGo’s page', flygoSite],
          },
        ],
      },
      help: {
        title: 'Try it with your own token',
        lead: 'With a CaramOS computer and a USB token you can try it right away, no sign-up. Sign a PDF file that does not matter.',
        steps: [
          ['Install CaramOS Digital Signatures', 'Open the App Center, go to the Digital signatures step, pick CaramOS Digital Signatures (Ký số CaramOS) and install it.'],
          ['Sign a PDF file', 'Plug in the token, right-click a PDF file, choose “Sign with a USB token” and type the PIN. The computer needs the internet for the timestamp. The signed file is saved as a new file; the original stays as it was.'],
          ['Check the signature', 'Right-click the signed file and choose “Check digital signatures”.'],
          ['Tell us how it went', 'Through the Feedback & Help button on the taskbar, or by email: your token’s provider, whether it signed, what the computer said. We need to hear either way.'],
        ],
        button: 'Email us the result',
        mail: mailto(links.contactEmail, 'CaramOS Digital Signatures test result', 'Provider of your token:\nDid it sign, what did the computer say:\nCaramOS version on your computer:\nWhere you usually sign (tax, social insurance, invoices...):\n'),
        download: ['No CaramOS yet? Download it', '/en/#download'],
        notes: [
          'Type the PIN carefully: with ePass2003 tokens, CaramOS Digital Signatures cannot read how many tries are left yet, so it cannot warn you before the last one.',
          'Do not send signed files with private details: describing the result, or a screenshot with the names covered, is enough.',
          'We will never ask for your PIN or your passwords.',
        ],
      },
      faq: {
        title: 'Questions about digital signatures on Linux',
        items: [
          ['Will my USB token work on CaramOS (Linux)?', 'It depends on the kind. Judging by the token software they hand out, most Vietnamese providers, such as VNPT-CA, Viettel-CA and MISA-CA, issue Feitian ePass2003 tokens. Ubuntu’s own OpenSC cannot read these in Feitian’s data layout, so CaramOS Digital Signatures brings an OpenSC with patches from the OpenSC project. OpenSC has not yet merged the part that reads Feitian’s layout, and we have tried it on emulated tokens only. Longmai (mToken) tokens, Bit4id tokens from the Government Cipher Committee and SafeNet tokens also need the maker’s driver. Reading the token is only the first step, because signing on a portal also needs that portal’s signing program. We have not tried real tokens yet, so we cannot promise anything for a given kind.'],
          ['How do I sign a PDF file on Linux?', 'With a USB token on CaramOS, install CaramOS Digital Signatures (Ký số CaramOS in Vietnamese) from the App Center, then right-click the PDF file and choose “Sign with a USB token”. VGCA_XeOnline and Ký số đa năng sign PDF files too, their makers say. With remote signing, some providers let you sign on their website. MISA’s guide says you upload the file to MISA eSign, place the signature and confirm in the phone app. We have tried CaramOS Digital Signatures with a software token in virtual machines only, not with a real token, and have not tried signing on a website.'],
          ['How can I tell whether a signed PDF file is intact?', 'On CaramOS, install CaramOS Digital Signatures from the App Center, right-click the PDF file and choose “Check digital signatures”. For each signature it says who signed, when, whether there is a timestamp, whether the signed part was changed, and whether the certificate leads to a Vietnamese root. The check runs on your computer and sends the file nowhere. To find out whether a certificate has been revoked, press “Check revocation over the internet”; the computer does not check this by itself. The result is for your reference; it does not replace official validation.'],
          ['Can I file tax and social insurance or issue invoices on CaramOS (Linux)?', 'It depends on the portal and on your kind of signature. Remote signing needs the least setup, but portals accept it to different degrees. According to MISA, the tax public services portal accepts remote signing for returns but not yet for attachments, and the social insurance guides still ask for a signing tool installed on the computer. With a USB token, the signing programs that portals call have no Linux version. FlyGo says Ký số đa năng replaces them for ePass2003 tokens from MISA-CA, FPT-CA and VNPT-CA, but we have seen no one confirm it, so read its part above carefully. Another way is to use an office computer running Windows Pro or Windows Server through Remmina. We have not tried these on a real portal.', ['Remmina on the Business page', '/en/business/']],
          ['Do signatures from the Government Cipher Committee work?', 'Not in the agencies’ document management systems yet. The signing program these systems call and the committee’s PDF signing tool exist only for Windows. Its central signing service, which needs no token and serves people in education, training and health (according to a 2023 letter), has apps for Windows, Mac and phones but not for Linux. VGCA_XeOnline has a similar name but is not the committee’s software.'],
          ['Can several people sign with one token?', 'Vietnam’s 2023 Law on Electronic Transactions (Article 22) counts a signature as a digital signature only when the signature-creation data is “under the sole control of the signer at the time of signing”. Recipients can only check that a signature matches the certificate, so whoever presses the button, the signature counts as the certificate holder’s. Providers’ rules say so too. MISA-CA’s remote signing practice statement (version 1.7, March 2026), for example, has subscribers promise that their device is “protected and not used by others”. The clearest ways under the law are for each person to sign with their own certificate (a company can get one for each authorised person), or to use a licensed provider’s remote signing service. This is how we read the law. For legal advice, ask a lawyer or your signature provider.'],
          ['Why does the App Center offer apps that have not been checked?', 'Many people need to sign now, and CaramOS Digital Signatures signs PDF files but cannot sign on the portals. We show what we found, say what is good and what is weak, and let you decide. Apps made by others show a notice before installing.', ['The App Center and the rest of CaramOS', '/en/']],
          ['Does CaramOS have signing software of its own?', `Yes. CaramOS Digital Signatures (Ký số CaramOS in Vietnamese), in the App Center from version ${appCenterVersion}, has two tools: one checks the signatures in PDF files, the other signs PDF files with a USB token. Its source code is open. It cannot sign on the tax, social insurance or invoice portals. We have tried it with a software token in virtual machines only, so if you have a real token, please try it with the four steps above and tell us.`, ['See CaramOS Digital Signatures', `#${appAnchors.caramos}`]],
        ],
      },
    },
  };
}
