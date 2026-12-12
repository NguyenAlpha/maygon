# Landing page Máy Gọn — đặc tả

Trạng thái: bản nháp, chưa code. Các mục "Cần chốt" ở cuối phải xong trước khi lên production.

## 1. Thương hiệu

- Tên: **Máy Gọn** (tên miền dự kiến: `maygon.vn`)
- Khẩu hiệu: **Khám và dọn Windows tận gốc, từ xa.**
- Repo và thư mục code vẫn giữ tên `winboost`.
- Logo: monogram MG lồng ghép (nét phải của M là cạnh trái của G; M cao hơn G là chủ ý thiết kế), làm bằng Claude Design, phương án "03 · Lồng ghép". Màu nền sáng: M `#0f172a`, G và chữ "Gọn" `#0fc259`. Nền tối: M và chữ "Máy" trắng, G và "Gọn" `#0fc259`. Component: `apps/web/src/components/logo.tsx`; favicon `src/app/icon.svg` (tự đổi màu theo chế độ sáng / tối), `favicon.ico` và `apple-icon.png` trên nền trắng.
- Theme: giữ theme sáng (nền trắng / xám nhạt, chữ xanh đen, điểm nhấn xanh lá), khớp bộ màu của logo.
- Màu thương hiệu (khai báo trong `apps/web/src/app/globals.css`, dùng qua lớp `brand-*` của Tailwind):
  - `brand-500` `#0fc259` = rgb(15, 194, 89): màu chủ đạo cho nút, logo, viền, dấu ✓. Chữ trắng trên màu này chỉ đạt 2,4:1 nên **nút dùng chữ `slate-900`** (7,5:1).
  - `brand-600` `#0daa4e`: nền nút khi rê chuột.
  - `brand-700` `#08853c`: chữ và link trên nền trắng (4,75:1).
  - Nút Zalo nổi giữ màu xanh dương của Zalo để khách nhận ra ngay.

## 2. Định vị

Các app tối ưu Windows làm giống nhau cho mọi máy và chỉ xử lý ở bề mặt. Máy Gọn **khám từng máy, chỉ rõ từng vấn đề, xử lý đúng chỗ, có báo cáo trước và sau.**

Quy trình (dùng xuyên suốt trang): **Khám → Báo cáo → Xử lý → Báo cáo sau → Tư vấn cách dùng**

Phần dọn chung dùng công cụ có sẵn (optimizerDuck, FluentCleaner, Revo Uninstaller). Phần chuyên sâu mà các app đó không làm (dấu vết app đã gỡ, VS Code, Docker, môi trường lập trình) dùng bộ script riêng WinAI.

Điểm khác biệt cần nói rõ trên trang:
- Báo cáo trước/sau, khách tự kiểm chứng.
- Backup trước khi sửa, khôi phục được.
- Chỉ dùng phần mềm hợp pháp, không crack. Tư vấn giải pháp miễn phí hợp pháp hoặc tận dụng Microsoft 365 nếu khách đã có.
- Khách ngồi xem toàn bộ quá trình khi làm từ xa.

## 3. Hình thức và đối tượng

- Chủ yếu **từ xa** (UltraViewer / AnyDesk / Quick Assist). **Tận nơi** chỉ trong khu vực gần.
- Đối tượng giai đoạn đầu: **người dùng phổ thông** (trang chủ hướng tới nhóm này) và **lập trình viên** (một gói và một mục riêng).
- Sau này: sinh viên, doanh nghiệp nhỏ, trường học (chưa đưa lên web).
- **Ranh giới:** chỉ nhận việc làm được qua mạng, khi máy còn vào được Windows và có mạng. Máy không lên, màn hình xanh liên tục, hỏng phần cứng thì không nhận, khuyên khách mang ra cửa hàng. Máy Gọn không thay cửa hàng sửa máy.
- **Bán theo triệu chứng:** khách không tự tìm "tối ưu Windows", họ tìm vấn đề đang gặp (ổ C đầy, máy chậm, lỗi Office/OneDrive, máy lập trình đầy rác, máy mới cần cài đặt). Trang dẫn từ triệu chứng tới gói hoặc mục xử lý lẻ.

## 4. Gói dịch vụ và giá

Nguyên tắc:
- Giá trọn gói, không tính theo giờ.
- Mỗi nhóm khách tối đa 3 gói, gói giữa gắn nhãn "Khuyên dùng".
- Khám máy miễn phí là bước đầu của mọi gói.
- Cam kết: xem mục "Thanh toán, bảo hành và hoàn tiền" bên dưới.

| Gói | Nội dung | Giá |
|---|---|---|
| Khám máy | Báo cáo tình trạng máy, đề xuất cách xử lý | 0đ |
| Dọn Cơ bản | Dọn chung, gỡ app rác, tắt khởi động thừa | 149.000đ |
| **Dọn Sâu** (Khuyên dùng) | Cơ bản + dọn dấu vết app đã gỡ + báo cáo trước/sau + hỗ trợ 7 ngày | 299.000đ |
| Toàn diện | Dọn Sâu + tư vấn phần mềm (Office / OneDrive / backup) + kiểm tra lại sau 30 ngày | 499.000đ |
| Dev (Beta) | Dọn Sâu + VS Code, Docker, PATH, lệnh trùng nhiều phiên bản | 399.000đ |

Dịch vụ thêm:
- Tận nơi: chỉ trong TPHCM, giá gói + phí di chuyển theo khoảng cách, báo trước khi đến:
  - Dưới 5 km: 39.000đ
  - 5–10 km: 69.000đ
  - 10–15 km: 99.000đ
  - Xa hơn: thoả thuận, hoặc chuyển sang làm từ xa
  Tính theo km thay vì theo quận / phường vì địa giới TPHCM đã thay đổi nhiều; trên web chỉ ghi "39.000–99.000đ tuỳ khoảng cách".
- Chăm máy định kỳ: 499.000đ/năm, 4 lần khám và dọn từ xa. Chào bán sau khi khách dùng xong gói Dọn Sâu.
- Doanh nghiệp / trường học: báo giá theo số máy, chỉ ghi "Liên hệ".

Ưu đãi ra mắt: giảm 50% mọi gói trả phí cho 20 khách đầu, đổi lại review và quyền dùng báo cáo (đã che thông tin) làm ví dụ. Trên trang hiển thị giá gốc gạch ngang + giá sau giảm.

Gói Dev đang **Beta** (phần dev của WinAI chưa hoàn thiện): ghi rõ nhãn Beta và lý do giảm giá (thử nghiệm, đổi lại góp ý), giá thực trả 199.000đ. Khi phần dev hoàn thiện: bỏ nhãn Beta, cân nhắc nâng giá gốc lên 499.000–599.000đ.

Chỉ hiển thị giá gốc gạch ngang khi sau ưu đãi thực sự bán theo giá đó (không dùng giá gốc ảo).

Giá là giả định ban đầu, sẽ chỉnh theo khảo sát thị trường ([pricing-research.md](pricing-research.md)) và thời gian làm thực tế.

### Xử lý lẻ

Dịch vụ phụ cho khách cần làm một việc cụ thể. Đặt sau bảng giá chính để không làm loãng định vị "khám và dọn tận gốc".

- Giá: **99.000đ việc đầu tiên, 49.000đ mỗi việc từ việc thứ hai**. Một mức cho mọi loại việc để khách dễ chọn; việc thứ hai rẻ hơn để khách gom việc trong một buổi. Không áp dụng ưu đãi ra mắt.
- Mỗi lần xử lý **tặng kèm báo cáo khám máy** (WinAI-Report) — cửa để giới thiệu gói Dọn Sâu.
- Nhóm việc:
  - Sửa lỗi phần mềm, Windows: phần mềm không mở / tự tắt, lỗi cập nhật, âm thanh, hiển thị, bàn phím.
  - Cài phần mềm: tối đa 5 phần mềm mỗi lần là một việc; chỉ phần mềm miễn phí hoặc khách đã có bản quyền.
  - Cấu hình: máy in / scan, email, tài khoản Microsoft, OneDrive, sao lưu dữ liệu / Zalo, gõ tiếng Việt.
- Không nhận: cài hoặc kích hoạt phần mềm lậu. Lỗi phức tạp báo giá riêng sau khi xem, không xử lý được thì 0đ. Lỗi phần cứng không nhận, khuyên mang ra cửa hàng sửa máy.
- Mức 99.000đ nằm giữa giá mồi 50.000đ (PCTech) và "từ 250.000đ" (Alo Sửa Máy Tính); là giả định, chỉnh theo khách thật.

### Thanh toán, bảo hành và hoàn tiền

"Xong mới trả tiền" và bảo hành 7 ngày là tiêu chuẩn của thị trường, nên Máy Gọn làm ít nhất bằng mức đó và thêm phần cam kết có chỉ số đo được:

1. **Khám miễn phí, báo giá trước.** Báo cáo khám ghi rõ vấn đề, gói đề xuất và các chỉ số sẽ cải thiện (dung lượng trống ổ C, số phần mềm tự chạy, số mục rác của phần mềm đã gỡ). Không cam kết thời gian khởi động vì báo cáo không đo chỉ số này. Khách đồng ý mới làm.
2. **Làm xong mới thanh toán.** Khách xem báo cáo sau, hài lòng mới chuyển khoản. Không xử lý được thì 0đ.
3. **Bảo hành 7 ngày.** Vấn đề đã xử lý quay lại thì xử lý lại miễn phí.
4. **Hoàn tiền 100% trong 7 ngày** nếu đã xử lý lại mà các chỉ số ghi trong báo cáo khám vẫn không đạt.

Không áp dụng hoàn tiền / bảo hành cho:
- Lỗi hoặc giới hạn phần cứng (ổ cứng hỏng, thiếu RAM...). Nếu khám thấy máy chậm do phần cứng thì nói trước và không nhận làm gói dọn.
- Vấn đề do khách tự cài phần mềm mới, phần mềm crack hoặc nhiễm virus sau khi làm xong.
- Hạng mục ngoài phạm vi đã ghi trong báo giá.
- Phí di chuyển khi làm tận nơi.

Vì sao không quá thiệt: tiền chỉ nhận khi khách đã hài lòng nên ít khi phải hoàn; các chỉ số được chốt trước bằng báo cáo khám nên không tranh cãi kiểu "cảm thấy vẫn chậm"; các trường hợp ngoài tầm kiểm soát đã được loại trừ.

## 5. Bố cục trang

1. **Hero**: vấn đề ("Máy chậm không phải vì thiếu app dọn dẹp") + khẩu hiệu + nút Zalo / Gọi ngay / "Khám máy miễn phí".
2. **Bạn đang gặp chuyện nào**: 6 triệu chứng thường gặp, mỗi ô dẫn tới trang vấn đề `/van-de/<slug>` + câu ranh giới dịch vụ (làm được khi máy còn vào Windows và có mạng).
3. **Vấn đề**: app tối ưu chỉ làm bề mặt; liệt kê những gì chúng bỏ sót (dấu vết app đã gỡ, khởi động mồ côi, cache dev tool...).
4. **Quy trình 4 bước**: Khám → Báo cáo → Xử lý → Báo cáo sau.
5. **Báo cáo mẫu**: ảnh chụp báo cáo HTML thật của WinAI (`C:\WinAI\Reports`, dùng báo cáo máy của chính mình), che tên máy, tên người dùng và đường dẫn cá nhân. Đây là điểm khác biệt lớn nhất so với đối thủ (họ chỉ báo kết quả bằng lời).
6. **Người trực tiếp làm**: ảnh thật (`apps/web/src/assets/owner.jpg`, đã cắt và xoá metadata) + giới thiệu Nhật Nguyên, lập trình viên, tự viết công cụ dọn chuyên sâu + 3 nguyên tắc (minh bạch, rõ ràng, uy tín) + giờ làm việc và cách thanh toán. Mục đích: khách sắp cho người lạ điều khiển máy từ xa, cần thấy người thật đứng sau. Nên thay bằng ảnh nhìn thẳng khi có; không dùng ảnh thẻ.
7. **Gói dịch vụ**: bảng giá phổ thông (3 gói, gói giữa nổi bật) + thẻ riêng gói Dev + dịch vụ thêm.
8. **Xử lý lẻ**: giá 99.000đ / 49.000đ, 3 nhóm việc ví dụ, việc không nhận.
9. **Cam kết an toàn**: backup, không crack, khách xem trực tiếp, hoàn tiền.
10. **FAQ**: làm từ xa có an toàn không, mất bao lâu, có mất dữ liệu không, cần chuẩn bị gì, thanh toán thế nào, có cài Office / Windows bản quyền không.
11. **CTA cuối trang** + footer (liên hệ, giờ làm việc, khu vực làm tận nơi).
12. **Nút liên hệ nổi** (Zalo + Gọi) ở góc màn hình trên mọi trang.

Vận hành:
- Giờ làm việc: 8:00 – 22:00, mọi ngày trong tuần kể cả thứ Bảy, Chủ nhật. Ngoài giờ: hẹn trước ít nhất 1 ngày.
- Thanh toán: chuyển khoản ngân hàng hoặc ví điện tử, sau khi làm xong. Không đưa mã QR lên trang, chỉ gửi qua Zalo khi làm xong.

### Các trang khác

| Đường dẫn | Nội dung |
|---|---|
| `/van-de` | Lưới 6 vấn đề thường gặp + ranh giới dịch vụ |
| `/van-de/<slug>` | Mỗi vấn đề: dấu hiệu, nguyên nhân, cách tự làm an toàn, đừng làm, khi nào nên nhờ, gói và giá, vấn đề khác. Phần "tự làm" là hướng dẫn thật: giúp lên Google và tạo niềm tin |
| `/huong-dan-ket-noi` | Chuẩn bị, 5 bước kết nối UltraViewer (tải tại `https://www.ultraviewer.net/vi/download.html`), quyền của khách, cảnh báo lừa đảo. Gửi link này cho khách thay vì giải thích qua Zalo |
| `/chinh-sach` | Phạm vi, báo giá và thanh toán, bảo hành và hoàn tiền, an toàn khi làm từ xa, dữ liệu cá nhân (Nghị định 13/2023), liên hệ |
| `/bao-cao-mau` | Ảnh báo cáo mẫu + giải thích từng phần |

Thanh điều hướng: Vấn đề · Báo cáo mẫu · Bảng giá · Cam kết · Hỏi đáp ("Xử lý lẻ" nằm ngay dưới Bảng giá nên không cần mục riêng). Mục chưa có trang riêng trỏ về khối trên trang chủ (`/#bang-gia`). Mục của trang đang xem được tô màu. Máy tính: rê chuột (hoặc Tab) vào "Vấn đề" hiện danh sách 6 vấn đề. Màn hình nhỏ (dưới 1024px): header một hàng, các mục nằm trong nút ☰.

## 6. Dữ liệu nội dung

Giá, gói dịch vụ và thông tin liên hệ nằm trong file TypeScript trong `apps/web/src` (một nguồn duy nhất), **không dùng biến môi trường**:
- Đây là nội dung công khai, giống nhau ở mọi môi trường; env chỉ dành cho bí mật và giá trị khác nhau theo môi trường.
- `NEXT_PUBLIC_*` vẫn được gắn lúc build nên đổi env cũng phải deploy lại, không nhanh hơn.
- Sửa file + push là deploy; git lưu lịch sử đổi giá.

Khi cần người không biết code sửa giá hoặc đổi giá rất thường xuyên: chuyển sang trang admin hoặc CMS.

Thông tin liên hệ:
- Điện thoại / Zalo: **0963 944 370**
- Gọi: `tel:+84963944370`
- Zalo: `https://zalo.me/0963944370`

## 7. Cần chốt

- [x] Số điện thoại và Zalo.
- [x] Giá gói Dev: 399.000đ, đang Beta giảm 50%.
- [x] Khu vực và phí làm tận nơi: TPHCM, 39.000–99.000đ theo km.
- [x] Điều kiện hoàn tiền: mục "Thanh toán, bảo hành và hoàn tiền".
- [x] Khảo sát giá đối thủ (lần 1): [pricing-research.md](pricing-research.md).
- [x] Giá gói Dọn Cơ bản: giữ 149.000đ (mức 50.000đ của PCTech là giá mồi, xem khảo sát).
- [x] Ảnh báo cáo mẫu: chụp lúc code (che tên máy, tên người dùng, đường dẫn).
- [ ] Đăng ký tên miền `maygon.vn` và kiểm tra tên trên Facebook / TikTok / Zalo OA.
