# Hướng Dẫn Sử Dụng E-COM Web Cho Newbie (Gen Z Style)

Cẩm nang cứu nét từ A đến Z dành cho các ný không biết code nhưng vẫn muốn chạy mượt mà dự án E-COM Web trên Windows. Đọc kỹ hướng dẫn sử dụng trước khi "lên đồ" nha!

---

## 1. Dự án này là cái chi chi?

E-COM Web là một mẫu website bán tài khoản game (như Liên Quân, Free Fire, Valorant...) xịn xò con bò.
* **Cho người mua:** Đăng ký tài khoản, nạp lúa vào ví, lướt lựa acc game và bấm chốt đơn.
* **Cho Admin:** Đăng bán acc, xem lịch sử mua sắm và phê duyệt/từ chối các yêu cầu nạp lúa.
* **Cho AI & Developer:** Dự án đi kèm một sơ đồ tương tác đỉnh chóp tên là `db_schema_graph.html` giúp hiểu cấu trúc bảng và cách các luồng dữ liệu kết nối với nhau.

---

## 2. Cần chuẩn bị những gì trước khi "lên đồ"?

Trước khi bắt đầu gõ lệnh, ný cần tải và cài đặt các phần mềm sau đây:

* **Node.js (Bản v22.5.0 trở lên):**
  * *Vì sao:* Dự án này dùng tính năng SQLite có sẵn của Node.js, nên bắt buộc phải dùng Node.js mới. Hãy tải bản **LTS v22 hoặc mới hơn** tại trang chủ [Node.js](https://nodejs.org/).
* **Trình duyệt Web:** Chrome, Edge, Firefox... (cái nào cũng được, miễn lướt web mượt).
* **Trình quản lý gói:** **npm** (đã đi kèm sẵn trong bộ cài Node.js rồi, không cần cài thêm).

---

## 3. Địa chỉ thư mục dự án

Toàn bộ mã nguồn nằm tại thư mục này trên máy tính của ný:

```text
D:\WorkSpace\E-COM Web\E-COM Web\E-COM Web
```

Để chạy lệnh không bị lỗi, ný phải trỏ cửa sổ dòng lệnh (Terminal / Command Prompt) vào đúng thư mục này bằng lệnh:

```bat
cd /d "D:\WorkSpace\E-COM Web\E-COM Web\E-COM Web"
```
*Lệnh này dùng để:* Di chuyển terminal tới đúng địa bàn hoạt động của dự án.

---

## 4. Tải và cài đặt thư viện (Install dependencies)

Để tải toàn bộ các gói thư viện cần thiết cho dự án, ný hãy gõ lệnh:

```bat
npm install
```
*Lệnh này dùng để:* Tự động tải và cài đặt đống thư viện bổ trợ. Quá trình này mất tầm vài phút tùy tốc độ mạng nha ný.

---

## 5. Cấu hình biến môi trường (Environment Variables)

Các cài đặt cấu hình của web được lưu trữ ở file `.env` bên trong thư mục `backend`.

Ný hãy tìm hoặc tạo file `.env` tại đường dẫn này:
`D:\WorkSpace\E-COM Web\E-COM Web\E-COM Web\backend\.env`

Các biến cấu hình bên trong bao gồm:

* `CARD_PARTNER_ID`: ID của đối tác tích hợp gạch thẻ cào.
* `CARD_PARTNER_API_KEY`: Khóa bí mật API của đối tác gạch thẻ cào.
* `CARD_CALLBACK_URL`: Đường dẫn nhận kết quả gạch thẻ cào tự động (Mặc định là `http://localhost:5000/api/deposit/card-callback`).
* `PORT`: Cổng để chạy website (Mặc định là `5000`).

*Lưu ý:* Nếu chạy thử trên máy cá nhân, các giá trị demo đã được điền sẵn trong file `backend/.env` rồi.

---

## 6. Cấu hình cơ sở dữ liệu (Database Setup)

Dự án sử dụng cơ sở dữ liệu **SQLite** siêu gọn nhẹ.

* **Không cần cài phần mềm database:** Không cần cài đặt MySQL, PostgreSQL, MongoDB hay Docker gì hết ný ơi.
* **Tự động khởi tạo:** Cơ sở dữ liệu sẽ tự tạo file `backend/database.sqlite` cùng các bảng dữ liệu ngay trong lần đầu tiên ný khởi chạy server.
* **Xem sơ đồ trực quan:** Ný có thể bấm đúp chuột mở file [db_schema_graph.html](file:///D:/WorkSpace/E-COM%20Web/E-COM%20Web/E-COM%20Web/db_schema_graph.html) bằng trình duyệt. File này vẽ sẵn sơ đồ liên kết giữa bảng Users, Accounts và Deposit Requests cực dễ hiểu.

---

## 7. Chạy dự án ở chế độ "nháp" (Development Mode)

Gõ lệnh sau để khởi chạy chạy thử website:

```bat
npm run dev
```
*Lệnh này dùng để:* Bật server phát triển và tự động mở trình duyệt web lên link chạy thử.

Địa chỉ trang web sau khi chạy:
```text
http://localhost:5000
```
*(Nếu ný đổi cổng `PORT` trong file `.env`, hãy dùng cổng mới đó nhé).*

Khi chạy trên Windows, server sẽ tự động kích hoạt trình duyệt mặc định mở trang web lên cho ný luôn, không cần gõ thủ công.

---

## 8. Build để đóng gói chạy thật (Production Build)

```text
Không thể tự động phát hiện lệnh này. Hãy hỏi nhà phát triển để xác nhận.
```
*Mách nhỏ:* Dự án dùng code HTML/CSS/JS thuần để chạy trực tiếp từ server nên không có và không cần bước build (biên dịch) cồng kềnh đâu ný.

---

## 9. Chạy chế độ "thực chiến" (Production Mode)

Nếu muốn khởi chạy dự án chính thức để chạy lâu dài, ný hãy gõ lệnh:

```bat
npm run start
```
*Lệnh này dùng để:* Chạy server ở chế độ chính thức ổn định.

---

## 10. Các lỗi hay gặp và cách "cứu nét"

### Lỗi: command not found: npm / node
Hệ điều hành chưa biết Node.js ở đâu hoặc ný chưa cài đặt.
* **Cách sửa:** Lên trang chủ Node.js tải bản LTS về cài. Sau đó tắt Command Prompt đi bật lại rồi gõ lệnh check xem lên chưa:
  ```bat
  node -v
  npm -v
  ```

### Lỗi trong lúc cài đặt (Install Error)
Thư viện bị tải lỗi hoặc xung đột bộ nhớ đệm cache.
* **Cách sửa:** Chạy combo lệnh dọn dẹp và cài lại sau:
  ```bat
  npm cache clean --force
  rd /s /q node_modules
  del package-lock.json
  npm install
  ```
  *Lệnh này dùng để:* Xóa sạch thư mục thư viện cũ, xóa file khóa và tải lại phiên bản sạch sẽ từ đầu.

### Lỗi xung đột thư viện (Dependency Conflict)
Xảy ra khi các thư viện cắn nhau do lệch phiên bản yêu cầu.
* **Cách sửa:** Cài đè bằng lệnh bypass sau:
  ```bat
  npm install --legacy-peer-deps
  ```
  *Lệnh này dùng để:* Bỏ qua kiểm tra xung đột phiên bản để ép buộc cài đặt.

### Lỗi cổng mạng bị chiếm dụng (Port already in use)
Có phần mềm khác trên máy đang dùng mất cổng `5000` của server.
* **Cách sửa:** Tìm và tắt chương trình đang chiếm cổng:
  1. Tìm ID tiến trình (PID) đang chạy cổng 5000:
     ```bat
     netstat -ano | findstr :5000
     ```
  2. Tắt tiến trình đó (thay `<PID_NUMBER>` bằng số PID hiển thị ở cột cuối cùng bên phải):
     ```bat
     taskkill /PID <PID_NUMBER> /F
     ```

### Lỗi thiếu giá trị cấu hình `.env`
Khi web chạy bị thiếu tính năng nạp thẻ cào hoặc lỗi kết nối.
* **Cách sửa:** Mở file `backend/.env` ra kiểm tra và điền đầy đủ các thông tin cấu hình cần thiết hoặc hỏi dev để xin key chuẩn.

### Lỗi kết nối Database thất bại (Database connection failed)
* **Cách sửa:** Thường do ný dùng bản Node.js cũ hơn 22.5.0 nên không hỗ trợ thư viện SQLite mặc định. Hãy nâng cấp Node.js lên bản LTS mới nhất (v22+) là xong ngay.

### Lỗi Prisma Client not generated
* **Cách sửa:** Dự án này sử dụng SQLite trực tiếp thông qua Node.js chứ không dùng thư viện Prisma. Ný không cần chạy bất cứ lệnh Prisma nào nhé.

### Lỗi sau khi cập nhật mã nguồn mới (Pull code)
Code mới có thể yêu cầu thư viện mới mà máy ný chưa cài.
* **Cách sửa:** Gõ lệnh cài bổ sung thư viện:
  ```bat
  npm install
  ```

---

## 11. Cách reset game làm lại từ đầu (Reinstall sạch sẽ)

Nếu nghịch lỗi linh tinh hoặc muốn dọn dẹp sạch sẽ để cài lại từ đầu:

```bat
rd /s /q node_modules
del package-lock.json
npm install
```
*Lệnh này dùng để:* Xóa sạch thư mục thư viện cũ, xóa file khóa và tải lại phiên bản sạch sẽ từ đầu.

---

## 12. Cách "cầu cứu" AI hỗ trợ dự án này

Nếu gặp bug lạ không tự fix được, ný có thể quăng lỗi lên các AI (như ChatGPT, Claude, Gemini...) kèm theo các file sau để nó giải cứu:

1. Copy toàn bộ đoạn text báo lỗi trong terminal.
2. File `package.json`.
3. File cấu hình `backend/.env` (nhớ che/đổi mật khẩu thật đi trước khi gửi kẻo lộ nha ný).
4. File `db_schema_graph.html`.

> [!IMPORTANT]
> File `db_schema_graph.html` giúp AI hiểu cấu trúc cơ sở dữ liệu/mã nguồn của dự án. Hãy tải file này lên hoặc gửi mã nguồn sơ đồ để AI phân tích chuẩn xác nhất.

---

## 13. Những lưu ý nhỏ nhưng có võ cho newbie

* **Đừng xóa file bừa bãi:** Không tự ý xóa các file mã nguồn (đặc biệt là thư mục `backend`, `frontend`, file `backend/database.sqlite` hoặc `.env`).
* **Trỏ terminal chính xác:** Luôn chạy lệnh `cd` để đưa terminal vào đúng thư mục dự án `D:\WorkSpace\E-COM Web\E-COM Web\E-COM Web` trước khi gõ lệnh chạy web.
* **Copy lỗi đầy đủ:** Khi nhờ người khác xem hộ lỗi, hãy copy toàn bộ đống chữ báo lỗi đỏ lòm, đừng chụp mỗi dòng cuối cùng vì dòng cuối thường không có nhiều thông tin.
* **Bảo mật file cấu hình:** Tuyệt đối không upload file `.env` chứa mật khẩu thật hoặc token đối tác lên mạng xã hội hay Github công khai nhé ný!
