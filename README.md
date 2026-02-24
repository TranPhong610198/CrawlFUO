# FUO Image Downloader

**FUO Image Downloader** là một tiện ích mở rộng (Extension) dành cho trình duyệt Chrome/Edge/Cốc Cốc, giúp tự động hóa việc tải hàng loạt hình ảnh/đề thi từ diễn đàn **fuoverflow.com** dựa trên khoảng ID của file đính kèm (Attachments).

## Tính năng chính
- **Tải ảnh hàng loạt theo ID**: Chỉ cần nhập số `Start ID` và `End ID`, tiện ích sẽ tự động dò và gửi lệnh tải tất cả các ảnh trong khoảng đó.
- **Không cần Base URL phức tạp**: Tiện ích tự động định tuyến lại và xử lý đường link để máy chủ diễn đàn (XenForo) nhận diện được file đính kèm mà không cần link gốc dài dòng.
- **Quản lý hệ thống thư mục tải thông minh**: Cho phép bạn điền tên thư mục con (Sub-folder). Các ảnh tải về sẽ được nhóm và gom gọn vào trong thư mục đó (nằm bên trong thư mục `Downloads` mặc định của thiết bị), giúp bạn dễ phân loại các đợt tải xuống hoặc đề thi.
- **Chạy ngầm ổn định (Background Task)**: Quá trình tải được đẩy cho Service Worker xử lý ngầm. Nghĩa là sau khi bấm "Tải", bạn có thể đóng popup và tiếp tục lướt web mà không làm đứt đoạn tiến trình.

## Hướng dẫn cài đặt

Bạn cần cài đặt tiện ích này qua chế độ dành cho Nhà phát triển (Developer mode):

1. Tải toàn bộ mã nguồn của tiện ích này về máy và để chung trong một thư mục.
2. Mở trình duyệt (Chrome, Edge, Brave, Cốc Cốc,...) và truy cập vào trang quản lý Tiện ích:
   - Trên Chrome/Cốc Cốc: Nhập vào thanh địa chỉ `chrome://extensions/`
   - Trên Edge: Nhập vào thanh địa chỉ `edge://extensions/`
3. Ở góc trên, bật công tắc **"Chế độ dành cho nhà phát triển" (Developer mode)**.
4. Bấm vào nút **"Tải tiện ích đã giải nén" (Load unpacked)**.
5. Chọn đến thư mục có chứa mã nguồn của tiện ích (chứa file `manifest.json`).
6. Extension **FUO Image Downloader** sẽ xuất hiện. Bạn bấm biểu tượng mảnh ghép trên góc phải trình duyệt và "Ghim" lại trên thanh công cụ cho tiện dùng.

## Hướng dẫn sử dụng

1. Trên góc phải trên của trình duyệt, nhấn vào biểu tượng của **FUO Image Downloader**.
2. Nhập các tham số:
   - **Start ID**: ID đầu tiên để tải (Ví dụ: `77659`).
   - **End ID**: ID cuối cùng muốn kết thúc (Ví dụ: `77708`).
   - **Thư mục con (Không bắt buộc)**: Nhập tên cho thư mục nhóm ảnh này (Ví dụ: `De_Thi_Toan`). 
3. Bấm **"Tải ảnh ngay"**.
4. Mở thư mục `Downloads/Tên_thư_mục_con` trên máy tính để theo dõi tiến trình ảnh đang được tải xuống.

## Lưu ý 

- Các ký tự đặc biệt (nếu có) khi bạn gõ tên thư mục con sẽ tự động được loại bỏ để tạo nên tên thư mục an toàn và hợp quy theo chuẩn hệ điều hành.
- Để tránh bị giật lag trình duyệt hoặc bị máy chủ báo lỗi (giới hạn request rate), tiện ích đã được "delay" chuẩn mực `500ms` giữa mỗi tấm hình.
- Theo quy định bảo mật của Google Chrome & nhân Chromium nói chung, Extension chỉ được phép tạo mới và lưu thư mục _nằm bên trong_ thư mục **Downloads** mặc định của máy, không thể tác động ra các phần vùng khác như ổ `C:`, `Desktop` hay `Documents`.
