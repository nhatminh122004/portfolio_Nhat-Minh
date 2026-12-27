# Automated Vietnamese Holiday Theme Engine (`HOLIDAY_SYSTEM.md`)

Hệ thống giao diện lễ hội Việt Nam tự động (**Automated Vietnamese Holiday Theme Engine**) tích hợp trực tiếp vào portfolio cá nhân 3D của **Nguyễn Nhất Minh** (`https://nhatminh122004.netlify.app/`).

Hệ thống hoạt động **100% tự động phía client** theo múi giờ chuẩn **`Asia/Ho_Chi_Minh` (UTC+7)**, tự chuyển đổi Âm lịch – Dương lịch Việt Nam hằng năm mà không cần sửa mã nguồn, không cần backend, Cron Job hay re-deploy thủ công.

---

## 1. Kiến trúc thư mục

```text
src/
  holidays/
    config/
      holidayPriorities.ts     # Hệ thống 6 tầng phân giải xung đột có thứ tự xác định
      holidayRegistry.ts       # Cấu hình trung tâm của toàn bộ 26 ngày lễ & câu chúc Tết
    core/
      vietnamTime.ts           # Chuẩn hóa thời gian Asia/Ho_Chi_Minh (UTC+7) & tính mốc 00:00
      lunarCalendar.ts         # Thuật toán thiên văn Âm lịch Việt Nam (Jean Meeus / Hồ Ngọc Đức, UTC+7)
      zodiac.ts                # Tính Thiên Can - Địa Chi & 12 Con Giáp Việt Nam (Mèo/Cat, Trâu/Buffalo)
      anniversary.ts           # Tự động tính số năm kỷ niệm lịch sử & số thứ tự tiếng Anh
      holidayAudio.ts          # Âm chuông Web Audio tùy chọn (mặc định TẮT, tự khóa vào ngày 27/7)
      holidayEngine.ts         # Bộ phát hiện ngày lễ, xử lý ghi đè theo năm & kiểm duyệt URL preview
    components/
      HolidayProvider.tsx      # Context trạng thái, bộ hẹn giờ 60s + 00:00 VN + visibility/focus
      HolidayOverlay.tsx       # Lớp phủ trang trí bọc React.Suspense & Error Boundary an toàn
      HolidayBanner.tsx        # Thanh lời chúc, đồng hồ đếm ngược Giao thừa & Phong bao Lì xì tương tác
      HolidayCountdown.tsx     # Widget đếm ngược thời gian thực (tự dừng khi ẩn tab)
      HolidayModeToggle.tsx    # Nút điều khiển Auto / Off trên thanh Header (lưu localStorage)
      HolidayPreviewPanel.tsx  # Bảng Developer Preview (ẩn khi duyệt web thông thường)
    hooks/
      useHoliday.ts            # Hook truy cập trạng thái ngày lễ
      useHolidayCountdown.ts   # Hook đếm ngược đến mốc 00:00 giờ Việt Nam
    themes/
      types.ts
      themeLoader.ts           # Bộ nạp động React.lazy() tách gói theo từng nhóm chủ đề
      shared/
        HolidayParticleCanvas.tsx
      newYear/
        NewYearTheme.tsx
      lunarNewYear/
        LunarNewYearTheme.tsx
      hungKings/
        HungKingsTheme.tsx
      patriotic/
        PatrioticTheme.tsx
      remembrance/
        SolemnTheme.tsx
      midAutumn/
        MidAutumnTheme.tsx
      seasonal/
        SeasonalCelebrationTheme.tsx
    styles/
      holidayBase.css
      holidayThemes.css
    tests/
      lunarCalendar.test.ts
      holidayPriority.test.ts
      holidayEngine.test.ts

public/
  holidays/
    icons/
      vietnam-flag.svg
      dong-son-drum.svg
```

---

## 2. Cơ chế tự động phát hiện & Lịch Âm thiên văn Việt Nam

- **Múi giờ cố định `Asia/Ho_Chi_Minh` (UTC+7):** Khách truy cập từ Mỹ, Châu Âu hay bất kỳ đâu đều nhìn thấy ngày lễ theo đúng giờ địa phương Việt Nam. Mọi khung kích hoạt bắt đầu từ **`00:00` giờ Việt Nam** ngày mở đầu và kết thúc lúc **`00:00` giờ Việt Nam** của ngày kế tiếp sau ngày cuối cùng.
- **Tự động cập nhật không cần tải lại trang:**
  1. Kiểm tra ngay khi trang vừa tải.
  2. Tự kiểm tra định kỳ mỗi **60 giây**.
  3. Hẹn giờ chính xác tới mốc **00:00 nửa đêm giờ Việt Nam** (`msUntilNextVietnamMidnight`).
  4. Kiểm tra lại ngay khi tab trình duyệt quay lại hiển thị (`visibilitychange`) hoặc nhận lại tiêu điểm (`focus`).
- **Xử lý chính xác lịch Âm Việt Nam:**
  - Tính Sóc (New Moon) và Trung khí (Major Solar Terms) tại kinh tuyến UTC+7.
  - Xử lý chính xác tháng thiếu (29 ngày — ví dụ chuỗi 2025–2032 không có ngày 30 Tết) và tháng đủ (30 ngày — ví dụ năm Quý Sửu 2033 có lại ngày 30 Tết vào `2033-01-30`).
  - **Không kích hoạt lặp trong tháng nhuận Âm lịch:** Các lễ hội truyền thống (`lunarToSolar(..., lunarLeap = false)`) chỉ kích hoạt ở tháng Âm lịch chính thức, tuyệt đối không lặp lại ở tháng nhuận (ví dụ Tết Đoan Ngọ 5/5 năm Mậu Thân 2028 chỉ kích hoạt ngày `2028-05-28`, không lặp lại ở ngày 5/5 nhuận `2028-06-27`).
- **Tách biệt ngày nghỉ lễ chính thức và thời gian trang trí giao diện:** Mỗi cấu hình lưu thông tin ngày nghỉ theo Bộ luật Lao động trong `officialHolidayInfo` tách riêng với `startOffset` / `endOffset` của hiệu ứng hình ảnh.

---

## 3. Danh sách 26 chủ đề ngày lễ hằng năm

| # | ID (`HolidayId`) | Tên sự kiện | Lịch & Ngày gốc | Khung hiển thị |
|---|---|---|---|---|
| 01 | `new-year` | Tết Dương lịch | Dương lịch `01/01` | `31/12` – `03/01` |
| 02 | `kitchen-gods` | Ông Công Ông Táo | Âm lịch `23/12` | 1 ngày (`23/12 ÂL`) |
| 03 | `lunar-new-year` | Tết Nguyên Đán | Âm lịch `01/01` | Trước Tết 6 ngày – `07/01 ÂL` |
| 04 | `valentine` | Lễ Tình Nhân | Dương lịch `14/02` | `14/02` |
| 05 | `lantern-festival` | Tết Nguyên Tiêu | Âm lịch `15/01` | `15/01 ÂL` |
| 06 | `doctors-day` | Ngày Thầy thuốc VN | Dương lịch `27/02` | `27/02` |
| 07 | `womens-day` | Quốc tế Phụ nữ | Dương lịch `08/03` | `07/03` – `08/03` |
| 08 | `youth-day` | Ngày Thành lập Đoàn | Dương lịch `26/03` | `26/03` |
| 09 | `cold-food-festival` | Tết Hàn Thực | Âm lịch `03/03` | `03/03 ÂL` |
| 10 | `hung-kings` | Giỗ Tổ Hùng Vương | Âm lịch `10/03` | `09/03` – `12/03 ÂL` |
| 11 | `reunification-day` | Giải phóng miền Nam | Dương lịch `30/04` (gốc `1975`) | `28/04` – `30/04` |
| 12 | `labor-day` | Quốc tế Lao động | Dương lịch `01/05` | `01/05` – `03/05` |
| 13 | `dien-bien-phu` | Chiến thắng Điện Biên Phủ | Dương lịch `07/05` (gốc `1954`) | `07/05` |
| 14 | `ho-chi-minh-birthday` | Ngày sinh Chủ tịch Hồ Chí Minh | Dương lịch `19/05` (gốc `1890`) | `19/05` |
| 15 | `vesak` | Đại lễ Phật đản | Âm lịch `15/04` | `15/04 ÂL` |
| 16 | `childrens-day` | Quốc tế Thiếu nhi | Dương lịch `01/06` | `01/06` |
| 17 | `doan-ngo` | Tết Đoan Ngọ | Âm lịch `05/05` | `05/05 ÂL` |
| 18 | `family-day` | Ngày Gia đình VN | Dương lịch `28/06` | `28/06` |
| 19 | `remembrance-day` | Ngày Thương binh - Liệt sĩ | Dương lịch `27/07` *(Trang nghiêm)* | `27/07` |
| 20 | `vu-lan` | Lễ Vu Lan | Âm lịch `15/07` | `15/07 ÂL` |
| 21 | `national-day` | Quốc khánh Việt Nam | Dương lịch `02/09` (gốc `1945`) | `31/08` – `05/09` |
| 22 | `mid-autumn` | Tết Trung Thu | Âm lịch `15/08` | `12/08` – `15/08 ÂL` |
| 23 | `vietnamese-womens-day` | Phụ nữ Việt Nam | Dương lịch `20/10` | `19/10` – `20/10` |
| 24 | `teachers-day` | Nhà giáo Việt Nam | Dương lịch `20/11` | `18/11` – `20/11` |
| 25 | `culture-day` | Ngày Văn hóa Việt Nam | Dương lịch `24/11` | `23/11` – `24/11` |
| 26 | `christmas` | Lễ Giáng Sinh | Dương lịch `25/12` | `20/12` – `26/12` |

---

## 4. Quy tắc phân giải xung đột (Conflict Resolution)

Chỉ **một chủ đề duy nhất** được kích hoạt tại một thời điểm theo thứ tự ưu tiên xác định (`holidayPriorities.ts`):

1. **Chế độ Preview tường minh của nhà phát triển** (`?holiday=...`).
2. **Sự kiện tưởng niệm trang nghiêm đúng ngày chính lễ** (ví dụ `27/07` — tuyệt đối không pháo hoa, không confetti, không âm thanh vui nhộn).
3. **Ngày nghỉ lễ quốc gia chính thức đúng ngày cốt lõi** (`01/01`, Tết Âm lịch, `10/3 ÂL`, `30/04`, `01/05`, `02/09`).
4. **Các lễ hội truyền thống / sự kiện kỷ niệm khác đúng ngày chính lễ** (ví dụ `14/02` Valentine nếu trùng vào giai đoạn trang trí sớm trước Tết).
5. **Giai đoạn trang trí mở rộng trước/sau ngày chính lễ**.
6. **Giao diện mặc định nguyên bản của Portfolio**.

---

## 5. Phân tách Trang công khai `/` và Trang điều khiển riêng `/nhatminh`

### Trang công khai `/` (`https://nhatminh122004.netlify.app/`)
- **100% Tự động hoàn toàn:** Khách truy cập bình thường **không thấy bất kỳ nút bật/tắt hay bảng điều khiển nào**, và không thể dùng tham số URL `?holiday=...` để tự ý đổi giao diện trên `/`.
- Đúng **00:00:00 giờ Việt Nam (`Asia/Ho_Chi_Minh`)** khi bước sang ngày lễ, toàn bộ trang web tự động chuyển giao diện (mũ/phụ kiện Logo & khung Avatar, khối 3D Neural Core, dây đèn Header, màu nhấn toàn bộ 8 section, hạt chuyển động & lời chúc) mà không cần F5; khi hết ngày lễ đúng `00:00:00`, trang tự khôi phục về giao diện gốc.
- Lịch Âm – Dương Việt Nam tự tính toán vô thời hạn cho các năm **2027, 2028, 2029, 2030... 2100+**.

### Trang Studio điều khiển riêng `/nhatminh` (`https://nhatminh122004.netlify.app/nhatminh`)
Chỉ khi truy cập đường dẫn riêng `/nhatminh` (đã gắn thẻ `<meta name="robots" content="noindex, nofollow">` để không xuất hiện trên Google):
- Hiển thị **Nhất Minh • Holiday Studio** ngay trên giao diện 3D thật của website.
- **Tab 1 — Điều Khiển & Test 0h:**
  - Chuyển đổi tức thì toàn bộ 26 chủ đề ngày lễ hoặc chọn ngày giả lập bất kỳ.
  - **Mô phỏng tự động cập nhật lúc 00:00:** Bấm 1 nút để đặt đồng hồ về `23:59:55` (5 giây trước `0h`) và quan sát trực tiếp khoảnh khắc đồng hồ điểm `00:00:00` làm toàn bộ website tự biến hình không cần tải lại trang.
  - Hỗ trợ tham số URL trên `/nhatminh`, ví dụ: `/nhatminh?holiday=christmas`, `/nhatminh?previewDate=2027-02-06`.
- **Tab 2 — Lịch Tự Động 2026–2100:**
  - Chọn bất kỳ năm nào (`2026`, `2027`, `2028`, `2030`, `2033`... đến `2100+`) để xem Can Chi – Con Giáp của năm đó cùng toàn bộ lịch Dương lịch đã tự động quy đổi từ Âm lịch cho cả 26 ngày lễ; bấm vào dòng bất kỳ để xem trước ngay.

---

## 6. Hướng dẫn thêm hoặc chỉnh sửa ngày lễ trong tương lai

### Chỉnh sửa hoặc ghi đè lịch một năm đặc biệt (`optionalYearOverrides`)
Mở `src/holidays/config/holidayRegistry.ts` và thêm `optionalYearOverrides` vào mục lễ tương ứng:

```ts
optionalYearOverrides: {
  2029: {
    startIsoDate: '2029-04-27',
    endIsoDate: '2029-04-30',
    greetingVi: 'Thông điệp tùy chỉnh năm 2029.',
  },
}
```

### Thêm một ngày lễ mới
1. Khai báo ID mới vào kiểu `HolidayId` trong `src/holidays/config/holidayRegistry.ts`.
2. Thêm một object `HolidayConfig` vào mảng `HOLIDAY_REGISTRY` (chọn `calendarType: 'gregorian' | 'lunar'`, `month`, `day`, `startOffset`, `endOffset`, `themeColors`, `greetingVi`, `greetingEn`).
3. Ánh xạ ID mới vào một trong các gói theme tải lười (hoặc gói mới dùng `React.lazy`) trong `src/holidays/themes/themeLoader.ts`.
4. Chạy `npm test` và `npm run build` để kiểm tra tự động.

---

## 7. Chạy kiểm thử & Build Production

```bash
npm test          # Chạy toàn bộ unit & integration tests (Node native test runner)
npm run build     # Kiểm tra TypeScript (tsc) & đóng gói Vite production (dist/)
```
