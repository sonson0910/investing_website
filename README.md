# FinanceFlow AI - Ứng Dụng Quản Lý Tài Chính & Mô Phỏng Đầu Tư

Dự án này là một ứng dụng web (Single Page Application) giúp quản lý thu chi cá nhân/doanh nghiệp và mô phỏng tăng trưởng tài sản đầu tư trong 10, 20 và 30 năm bằng sức mạnh của lãi kép.

---

## 🚀 Hướng Dẫn Cài Đặt Dành Cho Người Mới (Chưa từng lập trình/cài đặt)

Để chạy được dự án này trên máy tính của bạn, bạn cần cài đặt **Node.js** (môi trường để chạy code) và một phần mềm viết code như **Visual Studio Code (VS Code)**.

### Bước 1: Cài đặt các phần mềm nền tảng
1. **Cài đặt Node.js:**
   - Truy cập trang chủ: [https://nodejs.org/](https://nodejs.org/)
   - Tải phiên bản **LTS (Long Term Support)** (đây là phiên bản ổn định nhất dành cho hầu hết người dùng).
   - Mở file vừa tải về và cài đặt bình thường (cứ nhấn Next/Tiếp tục cho đến khi Finish).
   - *Cách kiểm tra:* Mở phần mềm `Command Prompt` (trên Windows) hoặc `Terminal` (trên Mac), gõ chữ `node -v` rồi bấm Enter. Nếu máy hiện ra con số (ví dụ `v20...`) thì bạn đã cài thành công.

2. **Cài đặt Visual Studio Code:**
   - Truy cập trang chủ: [https://code.visualstudio.com/](https://code.visualstudio.com/)
   - Tải về và cài đặt như phần mềm bình thường.

### Bước 2: Chuẩn bị Source Code (Mã nguồn)
- Copy toàn bộ thư mục chứa dự án này (thư mục có chứa file này và các file code khác) vào máy tính của bạn.
- Mở ứng dụng **Visual Studio Code**.
- Chọn **File** > **Open Folder...** (hoặc **Mở thư mục...**) và chọn đúng thư mục chứa dự án (ví dụ: thư mục `finance-app`).

### Bước 3: Cài đặt thư viện và Chạy dự án
1. Trong màn hình Visual Studio Code, nhìn lên thanh Menu trên cùng, chọn **Terminal** > **New Terminal** (hoặc dùng phím tắt `` Ctrl + ` ``). Bạn sẽ thấy một bảng điều khiển gõ chữ hiện ra ở nửa dưới màn hình.
2. Tại bảng Terminal này, gõ lệnh sau rồi bấm Enter (chỉ cần làm bước này một lần duy nhất để tải các thư viện của bên thứ 3 về máy):
   ```bash
   npm install
   ```
   *(Hãy đợi khoảng 1-2 phút cho đến khi máy chạy xong và báo thành công).*
3. Sau đó, tiếp tục gõ lệnh sau để khởi động website:
   ```bash
   npm run dev
   ```
4. Cuối cùng, Terminal sẽ báo website đã chạy thành công và cấp cho bạn một đường link (thường là `http://localhost:5173`). Bạn hãy bấm giữ phím **Ctrl** trên bàn phím (hoặc nút **Cmd** trên Mac) và click chuột trái vào đường link đó. Trình duyệt Web sẽ tự động mở lên trang web của bạn!

---

## 🛠️ Công Nghệ Sử Dụng (Dành cho báo cáo)

- **React 19 + TypeScript**: Xây dựng logic và thành phần giao diện một cách chặt chẽ.
- **Vite**: Nền tảng khởi tạo và biên dịch tốc độ cao.
- **Tailwind CSS v4**: Thư viện thiết kế giao diện, được ứng dụng làm hiệu ứng kính mờ (Glassmorphism) cực kỳ cao cấp với Dark Mode.
- **Recharts**: Vẽ biểu đồ tương tác cực nhạy (Biểu đồ cột, biểu đồ tròn, biểu đồ đường).
- **Lucide React**: Cung cấp các biểu tượng đồ hoạ sắc nét.
- **Local Storage**: Lưu trữ dữ liệu thu chi trực tiếp trên bộ nhớ của trình duyệt (bạn ấn F5 hay tắt trang web mở lại thì dữ liệu vẫn còn).

## 📂 Ý Nghĩa Các Thư Mục Chính

- `src/components/`: Nơi chứa các màn hình chính (`Dashboard.tsx` cho biểu đồ tổng quan, `CashFlowManager.tsx` để nhập thu chi, `InvestmentSimulator.tsx` để điều chỉnh thanh trượt và tính lãi kép).
- `src/utils.ts`: Nơi chứa các công thức toán học quan trọng của dự án (ví dụ công thức `calculateFutureValue` để tính Giá trị tương lai của dòng tiền đều).
- `AI_USAGE_REPORT.md`: Bản báo cáo (được yêu cầu trong bài tập) trình bày chi tiết về các bước áp dụng AI.
