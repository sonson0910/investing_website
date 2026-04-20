# Báo Cáo Xây Dựng Ứng Dụng Quản Lý Dòng Tiền & Mô Phỏng Đầu Tư

## 1. Giới Thiệu
Dự án **FinanceFlow AI** là một website (Single Page Application) quản lý tài chính cá nhân/doanh nghiệp. Website cho phép người dùng ghi nhận thu chi, tính toán dòng tiền ròng hàng tháng và mô phỏng sự tăng trưởng của danh mục đầu tư chứng khoán dựa trên quy tắc phân bổ tỷ lệ dòng tiền ròng.

**Nơi triển khai source code:** `/media/son/Projects1/support-ftuer/finance-app`

## 2. Phần Mềm AI Được Sử Dụng
- **Công cụ AI chính:** Antigravity AI (dựa trên các mô hình ngôn ngữ lớn như Gemini/Claude).
- **Phạm vi sử dụng:** Hỗ trợ lên ý tưởng, thiết kế UI/UX, viết mã nguồn React/TypeScript, thiết lập cấu hình dự án (Vite, TailwindCSS) và sửa lỗi trong quá trình phát triển (fix TypeScript errors).

## 3. Cách Sử Dụng AI Trong Quá Trình Làm Bài
Quá trình xây dựng dự án diễn ra theo các bước với sự hỗ trợ của AI:
1. **Lên kế hoạch (Planning):** AI phân tích yêu cầu từ người dùng và đề xuất `Implementation Plan` bao gồm kiến trúc component, công nghệ (React, Vite, Tailwind, Recharts) và các công thức sẽ dùng.
2. **Khởi tạo & Cấu hình:** AI sử dụng Terminal tool (`run_command`) để tự động khởi tạo dự án với lệnh `npm create vite`, cài đặt TailwindCSS v4 và các thư viện cần thiết.
3. **Phát triển Tính Năng (Coding):**
   - AI viết các file TypeScript để định nghĩa cấu trúc dữ liệu (`src/types.ts`).
   - AI xây dựng logic tính toán (tính tổng thu/chi, tính Giá Trị Tương Lai - Future Value cho mục đầu tư) ở `src/utils.ts`.
   - AI thiết kế giao diện bằng TailwindCSS (sử dụng kính mờ glassmorphism và chế độ tối) qua các file component: `Dashboard`, `CashFlowManager`, `InvestmentSimulator`.
4. **Kiểm tra và Sửa lỗi (Debugging):** Chạy `npm run build` để kiểm tra lỗi TypeScript, sau đó AI dùng các tool như `multi_replace_file_content` để tự động fix các lỗi không khớp kiểu (type mismatch) và xoá các import thừa.

## 4. Các Chức Năng Chính Của Website
- **Dashboard (Tổng Quan):** Hiển thị thẻ tóm tắt tổng thu, tổng chi, dòng tiền ròng của tháng gần nhất và biểu đồ cột (BarChart) thống kê dòng tiền ròng theo từng tháng.
- **Quản Lý Thu Chi:** Form nhập thông tin Giao dịch (Tên, Số tiền, Loại, Ngày tháng). Dữ liệu được lưu trữ trực tiếp vào LocalStorage của trình duyệt.
- **Mô Phỏng Đầu Tư:** Cho phép người dùng tùy chỉnh "Tỷ lệ đầu tư" (30%-50% dòng tiền ròng) và "Lợi nhuận kỳ vọng" (15%-20%/năm). Hiển thị biểu đồ tròn (PieChart) phân bổ cho 5 mã cổ phiếu và biểu đồ đường (LineChart) mô phỏng giá trị tài sản sau 10, 20, 30 năm.

## 5. Công Thức Tính Toán

### 5.1. Dòng Tiền Ròng
> Dòng tiền ròng hàng tháng = Tổng thu hàng tháng - Tổng chi hàng tháng

*Được thực thi trong `src/utils.ts` qua vòng lặp cộng dồn số tiền cho từng tháng.*

### 5.2. Mô Phỏng Đầu Tư
Website tính "Dòng tiền ròng trung bình" của các tháng đã nhập, sau đó lấy số tiền này nhân với "Tỷ lệ đầu tư" để ra Số tiền đầu tư định kỳ hàng tháng ($P$).
Mô phỏng sử dụng công thức **Giá Trị Tương Lai Của Dòng Tiền Đều (Future Value of an Annuity)**:

$$FV = P \times \frac{(1 + r)^n - 1}{r} \times (1 + r)$$

Trong đó:
- $FV$: Giá trị tài sản ở tương lai.
- $P$: Số tiền đầu tư thêm mỗi tháng.
- $r$: Lãi suất mỗi tháng (bằng Lãi suất năm kỳ vọng / 12).
- $n$: Tổng số tháng (10 năm = 120 tháng, 20 năm = 240 tháng, 30 năm = 360 tháng).

Số tiền $P$ được chia đều thành 5 phần (mỗi phần 20%) cho 5 mã cổ phiếu.

## 6. Tổng Kết & Cảm Nhận
Việc áp dụng AI vào quy trình giúp tăng tốc độ thiết kế lên đáng kể. Đặc biệt, AI giúp sinh viên áp dụng các best practices (VD: dùng Recharts cho biểu đồ, Tailwind cho UI, tách components) mà không cần tốn nhiều thời gian tra cứu từng thư viện.
Tuy nhiên, sinh viên cần nắm vững quy trình để review và định hướng cho AI, ví dụ như xử lý các thay đổi API của Tailwind v4 hoặc xử lý type errors của React và Recharts.
