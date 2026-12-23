# Mountain Hill Sơn La — Design System (`@docs/design.md`)

## 1. Creative Direction
- **Phong cách:** **70% GoUncharted + 30% Baklava** (*Highland Field-Journal Editorial + Tactile Adventure Motion*).
- **Chữ ký thị giác:**
  - **Minimal Luxury Resort Header (`Kiểu 2`):** 3 điểm neo đối xứng (`≡ MENU` trái · `|| MOUNTAIN HILL` chính giữa · `EN` + nút `Đặt phòng` sáng/tối mờ bên phải), tự đổi nền trong suốt ↔ `#FAFAFA/90` ↔ `#070E1A/78` (không có thanh tiến trình ở header), kèm **Full-Screen Split Menu Overlay (`100dvh`)** có ảnh xem trước `0px` trực tiếp bên phải.
  - Tiêu đề Display viết hoa đậm, tracking chặt (`Be Vietnam Pro`), đi cùng chỉ mục & tọa độ `IBM Plex Mono`.
  - Bố cục mở kiểu biên tập phân tầng bằng đường kẻ mảnh `1px` (`border-ink/15`), **không dựng tường thẻ card lặp lại**.
  - Sắc xanh thiên nhiên đến trực tiếp từ **nhiếp ảnh núi đồi & nương cà phê**, không thêm màu xanh lá gắt vào UI.

---

## 2. Hệ màu ngữ nghĩa **60 – 30 – 10** (*Pure Gallery White & Deep Midnight Navy*)

Tất cả cặp chữ/nền đã kiểm chứng toán học đạt **WCAG 2.2 Level AA** trở lên:

| Nhóm tỷ lệ | Tailwind Token (`@theme`) | Mã Hex | Vai trò sử dụng | Tương phản WCAG 2.2 |
| :---: | :--- | :--- | :--- | :--- |
| **60%** | `--color-parchment` | `#FAFAFA` | Nền chính toàn trang (*Pure Gallery White*) | Trong, sáng, hiện đại |
| **60%** | `--color-alabaster` | `#FFFFFF` | Nền Drawer, form nhập liệu, hộp nội dung nổi | Nền sạch cho tác vụ |
| **30%** | `--color-arabica` | `#0B1526` | Chữ chính, tiêu đề, khối tối (*Deep Midnight Navy*) | **17.4:1** trên `#FAFAFA` (AAA) |
| **30%** | `--color-arabica-deep` | `#070E1A` | Nền tối sâu (*Hero backdrop, Footer, Full-screen Menu*) | Đậm sâu tạo chiều sâu |
| **30%** | `--color-sand` | `#EFF2F6` | Bề mặt phân tầng nhẹ mát mắt hòa với Navy | Sạch, đồng điệu |
| **30%** | `--color-umber` | `#556275` | Chữ mô tả phụ, chú thích tọa độ | **5.9:1** trên `#FAFAFA` (AA+) |
| **30%** | `--color-crema` | `#C7D0DC` | Chữ phụ trên nền tối `#070E1A` | **12.5:1** trên `#070E1A` (AAA) |
| **10%** | `--color-brand-red` | `#D92233` | **Đỏ Phúc Sinh gốc** — Primary CTA, vạch tiến trình slide | Trắng trên `#D92233`: **4.97:1 (AA)** |
| **10%** | `--color-brand-red-dark` | `#B01826` | Hover / Active cho CTA Đỏ | Trắng trên `#B01826`: **6.8:1 (AA+)** |
| **10%** | `--color-cherry-tint` | `#FBE9EB` | Nền badge nhấn rất nhỏ (đi kèm chữ `#A81826`) | `#A81826` trên `#FBE9EB`: **6.36:1 (AA+)** |
| **Logo Only** | `--color-brand-cyan` | `#00A3D7` | **CHỈ dùng bên trong Logo Phúc Sinh** (tuyệt đối không làm nút/nền UI) | **5.51:1** trên nền Footer `#09100D` |

---

## 3. Typography System (**DUY NHẤT 2 font:** *Barlow 700 max + Inter* — đầy đủ dấu tiếng Việt)
- **Display & Headings (`--font-display`):** **`Barlow`** (`500`, `600`, `700` — **khóa trần bold ở `700`, không dùng `800`/`900`**). Tự động áp dụng cho toàn bộ `h1`–`h4` qua `@layer base`.
  - **Hero H1:** `clamp(3.1rem, 13vw, 5.75rem)` → Desktop `clamp(3.8rem, 6.2vw, 6.1rem)`, `font-bold (700)`, `uppercase`, `leading-[1.06–1.12]`, `tracking-[-0.025em]` (chừa khoảng cho dấu mũ tiếng Việt).
  - **Hero Metric / Trail Clock:** `clamp(2.75rem, 3.9vw, 3.75rem)` / `clamp(3.8rem, 10.5vw, 8rem)`, `font-bold (700)`, `tabular-nums`.
  - **Page H1 (trang con & bài viết):** `clamp(2.2–4.5rem)`, `font-bold (700)`, `leading-[1.16]`, `tracking-[-0.025em]`.
  - **Section H2 (đồng bộ toàn site):** `clamp(1.75rem, 3.5vw, 3.25rem)`, `font-bold (700)`, `leading-[1.18–1.24]`, `tracking-[-0.02em]` *(Footer CTA: `clamp(2.15rem, 4.2vw, 3.65rem)`, `leading-[1.18]`)*.
  - **Subheading H3 / Journal Rows:** `clamp(1.25rem, 2vw, 1.75rem)`, `font-semibold (600)`, `leading-[1.26–1.28]`, `tracking-[-0.015em]`.
  - **Statement / Testimonials Quote:** `leading-[1.26]` (`Statement`) / `leading-[1.34]` (`Quote`), `font-medium (500)`.
- **Body, UI & Micro-Labels (`--font-sans`):** **`Inter`** (`400`, `500`, `600`, `700`) — **KHÔNG dùng `IBM Plex Mono`** (đã gỡ khỏi `index.html`, toàn bộ `.tsx`, và map `--font-mono` về `Inter`).
  - **Lead:** `15px`, `leading-[1.6]`.
  - **Body Copy:** `14px` (`14.5px` trên nền tối), `leading-[1.6]`, giới hạn `max-w-[48–60ch]`.
  - **Eyebrow / Index / Coordinates:** `11px` (`text-[11px]`, `uppercase`, `tracking-[0.12em–0.18em]`, `tabular-nums`).

---

## 4. Hình khối, Viền & Biểu tượng (Sharp Imagery `0px` + Inverted Frosted Buttons)
- **Toàn bộ hình ảnh, khung ảnh, Header, Footer, Lightbox, Tag (`0px` / `rounded-none`):** Khóa nhất quán 100% cạnh vuông sắc trên toàn trang (*không trộn bo góc ảnh*).
- **Chỉ Nút bấm & điều khiển form (`6px` / `rounded-md`)** *(riêng nút `Đặt phòng` gắn mép phải Header giữ `0px` khít lưới `1px`)*.
- **Cơ chế màu nút đảo tương phản + Blur + Accent Hover:**
  - **Trên nền TỐI (`Hero`, `Footer`, `Drawer`):** Nút **Sáng mờ** (`bg-alabaster/90 text-arabica backdrop-blur-sm`) → hover đổi **Đỏ Accent `#D92233`** (`text-alabaster`).
  - **Trên nền SÁNG (`Không gian`, `Hạng phòng`, `#F3F5F2`):** Nút **Tối mờ** (`bg-arabica/90 text-alabaster backdrop-blur-sm`) → hover đổi **Đỏ Accent `#D92233`** (`text-alabaster`).
  - **Liên kết phụ (`glass`, `light`):** Dạng chữ mảnh không viền hộp kèm gạch chân động `scaleX`.
- **Phân tách mở:** Đường kẻ mảnh `1px` (`border-arabica/12` trên nền sáng, `border-alabaster/15` trên nền tối).
- **Iconography:** Duy nhất `lucide-react`, đồng nhất `strokeWidth={1.5}`, kích thước chuẩn `16px` / `18px` / `20px`.
- **Focus Visible:** Mọi phần tử tương tác dùng `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red` (nền sáng) hoặc `focus-visible:outline-parchment` (nền tối).

---

## 5. 60fps Motion Choreography
- **GPU-only:** Chỉ animate `transform` (`translate3d`, `scale`, `rotate`) và `opacity`.
- **Custom Easing Curves:**
  - Smooth deceleration (reveal, drawer, scroll): `cubic-bezier(0.16, 1, 0.3, 1)` (`500ms–750ms`).
  - Tactile spring (button, tab pill, draggable postcard): `cubic-bezier(0.34, 1.56, 0.64, 1)` (`260ms`).
- **Reduced Motion:** Bọc toàn app trong `<MotionConfig reducedMotion="user">` và kiểm tra `useReducedMotion()` ở mọi hiệu ứng cuộn/kéo thả; cung cấp nút **Tạm dừng** cho băng chạy Partner Rail.

---

## 6. Chiến lược Đa thiết bị (Mobile-First — Ngưỡng `1024px`)
- **`< 1024px` (Mobile & Tablet dọc):**
  - 1 cột xếp dọc gọn, không tràn ngang.
  - Navigation dùng nút `MENU` mở Full-screen Drawer + thanh **Sticky Bottom Concierge Bar** chạm chuẩn tối thiểu `44×44px` (`Đặt trải nghiệm` + `Hotline`).
  - `Trips Stack`, `Hover Blur`, `Cursor Preview`, `Draggable Postcards` tự động chuyển sang trải nghiệm chạm/vuốt mượt tự nhiên.
- **`>= 1024px` (Tablet ngang & Desktop):**
  - Bố cục lưới 12 cột bất đối xứng, Sticky Trips Stack, Hover Blur phòng nghỉ, Cursor Preview mục lục, và Bưu thiếp kéo thả tự do.
  - Ẩn hoàn toàn nút bottom bar mobile.
