# Mountain Hill Sơn La — Component & Module Directory (`@docs/components.md`)

## 1. Shared Primitives (`src/components/ui/`)
- `CustomCursor.tsx`: Con trỏ **Glass Circle `64×64px`** (`bg-arabica-deep/45 backdrop-blur-md border-alabaster/65`) 60fps (`translate3d`), chữ 1 từ **`VIEW` / `XEM`**.
- `RoomDetailDialog.tsx`: Popup full màn hình (`100dvh`, native `<dialog>`) hiển thị thư viện ảnh `0px`, thông số, tiện nghi, chính sách và nút `Reserve` đóng popup rồi cuộn mượt tới `#contact-section`.
- `CustomSelect.tsx`: Dropdown tùy chỉnh (Desktop: popover mở ngược; Mobile `< 640px`: Bottom-Sheet via portal `z-[80]`, tap target `48px`).
- `DateRangePicker.tsx`: Bộ chọn khoảng ngày `Check-in — Check-out` tùy chỉnh (Desktop: calendar popover mở ngược; Mobile `< 640px`: Bottom-Sheet via portal `z-[80]`, tự tính số đêm và khóa ngày quá khứ).
- `FooterBookingForm.tsx`: Form đặt gọi lại tối giản **2 hàng** (*Tên · SĐT/WhatsApp · Phòng/Gói | Check-in — Check-out · Request call*) đặt trực tiếp trong Footer `bien may.png` trên toàn bộ trang.
- `UnchartedButton.tsx`: Hệ nút **3 cấp khóa chặt toàn site** — **Tier 1 Primary** (`primary` đỏ `#D92233` — chỉ dùng cho 3 điểm chuyển đổi đắt giá nhất: `FooterBookingForm`, `RoomDetailDialog Reserve`, `ExperiencesPage Book 3D2N tour`); **Tier 2 Secondary** (`white` trên nền tối / `dark` `#0B1526` trên nền sáng — Header, Hero, Menu, StayPage, ArticleDetail); **Tier 3 Text Link** (`link`/`linkDark` chuẩn `Contact desk ↗`, `border-b` `1px` sắc nét).
- `Button.tsx`: Hệ nút form (`primary` đỏ `#D92233`, `secondary` navy `#0B1526`, `outline`, `outlineDark`, `ghost`), touch target `>= 44px`.
- `RoomSpecs.tsx`: Lưới thông số phòng **4 cột kèm icon `lucide-react`** dùng chung đồng bộ cho cả 3 nơi (`#rooms` Trang chủ `tone="dark"` đè lên đáy ảnh + `compactMobile`, popup `RoomDetailDialog`, và trang `#/luu-tru`).
- `BrandLogo.tsx`: Logo & wordmark dùng chung cho Header, Menu Overlay và Footer (2 vạch đỏ/cyan đặt ngang `||` đồng bộ tuyệt đối).
- `SectionEyebrow.tsx`: Dòng nhãn nhỏ chuẩn hóa (`11px` Inter uppercase, tracking `0.18em`, vạch mảnh đỏ `#D92233` `w-5`) dùng đồng bộ cho toàn bộ section trang chủ.
- `TopographicPattern.tsx` + `topoPaths.ts`: Họa tiết **đường đồng mức địa hình núi** thuần SVG nội tuyến (Marching Squares + Chaikin smoothing mô phỏng sống núi `1.050m` Sơn La), nét mảnh `non-scaling-stroke`. Mỗi cầu nối là **1 SVG liền mạch duy nhất** (`seam` bắc liền `#about ↔ #rooms` trong cùng container nền sáng, `left-open` né hoàn toàn các danh sách có border ở `#journal`/`#logistics`, `header` cho `PageShell`) kèm **counter-parallax GPU** ngược chiều scroll dọc và vuốt/kéo ngang (`prefers-reduced-motion`).
- `SectionHeader.tsx`: Khối tiêu đề chương chuẩn hóa (`eyebrow` mono + `H2` `text-balance` + `lead`).

## 2. Layout & Navigation (`src/components/layout/`)
- `SmoothScroll.tsx`: Lớp điều phối **Lenis Inertia Scroll** (`lerp: 0.085`, `smoothWheel: true`, giữ native touch trên Mobile) đồng bộ với **GSAP + ScrollTrigger** (`[data-reveal]`, `[data-parallax-inner]`, `[data-parallax-bg]`), tự tắt khi `prefers-reduced-motion` và cleanup đầy đủ khi unmount.
- `FloatingNav.tsx`: **Minimal Luxury Resort Header (`Kiểu 2` — 3 điểm neo đối xứng)** gồm `≡ MENU` (trái) · `|| MOUNTAIN HILL` (chính giữa) · `EN` + nút `Đặt phòng` đảo tương phản có `backdrop-blur-sm` (phải). Tự đổi sáng/tối theo `[data-header-theme="dark"]` (`hero-top` trong suốt ↔ `light` Pure Gallery White `#FAFAFA/90` ↔ `dark` Deep Midnight Navy `#070E1A/78`), **không có thanh tiến trình ở header**. Mở **Full-Screen Split Menu Overlay (`100dvh`, native `<dialog>`)** với 5 mục đa trang dạng Accordion bên trái + khung xem trước ảnh `0px` crossfade trực tiếp bên phải (all photos mounted cố định, `villaForest` crop watermark).

## 3. Page Sections — Hotel-First Flow (`src/components/sections/`)
- `HeroHotelSection.tsx`: Chương `01` — **Pure Cinema Single-Frame (`100svh` toàn thiết bị, `sticky top-0`)** dùng ảnh **`hero1.webp`** (Mobile: khung ảnh `h-[70%]` hòa mượt xuống nền `#070E1A`, scrim chỉ tập trung mép trên/dưới để ảnh sáng rõ), **Curtain Mask Reveal** cho `<h1>` **`Highland sanctuary`** (`text-balance`), **Mouse Depth Parallax** (`±12px`, chỉ Desktop pointer), `HeroGuestProof` gọn `3` avatar + `+4K`, CTA `Explore rooms`, nhãn 3 tầng canh phải **`15 keys / PRIVATE | 1,050m / ELEVATION`** trên Desktop (ẩn trên Mobile).
- `RoomsShowcaseSection.tsx`: Gộp Không gian & 3 Hạng phòng theo nhịp lặp 1–2–3 (`lg:col-span-7` + `lg:col-span-5` → `lg:col-span-12` full-width), ảnh `0px` (`rounded-none`), hover chỉ zoom/blur ảnh giữ nét chữ, kèm Lightbox/Grid 8 ảnh `<dialog>`.
- `GalleryMarqueeSection.tsx`: Thư viện **1 dòng ảnh tự chạy ngang kết hợp kéo/vuốt 2 chiều có quán tính** (`requestAnimationFrame` + Pointer Events + `ResizeObserver`, GPU `translate3d`, `touch-pan-y` không cản cuộn dọc mobile), watermark `GALLERY` không bị cắt chữ ở mọi kích thước màn hình, tỷ lệ xen kẽ `4:3` & `9:10` căn đáy (`items-end`), tự tạm dừng khi hover và hỗ trợ `prefers-reduced-motion`.
- `JournalIndexSection.tsx`: **07 Journal Index** (`#journal`, 5 bài cẩm nang & sự kiện `/vi/kham-pha`), hover hiện ảnh preview nổi `0px` bám con trỏ (`useSpring` + 5 ảnh mount cố định crossfade), bấm xổ chi tiết thân thiện Mobile.
- `StickyLedgerSection.tsx`: **08 Testimonials** tương tác (`7/5` Desktop: quote lớn + `← / →` + 4 tab `01–04` | ảnh `4:5` `0px`; Mobile: xếp dọc ảnh trên + quote + nút chạm `44×44px`).
- `HotelFacilitiesSection.tsx`: Chương `03` — Chương nền Nâu Arabica `#2A1F1A` giới thiệu **5 nhóm tiện ích & ẩm thực tại khách sạn** (*Nhà hàng ẩm thực Việt & Tây Bắc*, *K Coffee Lounge*, *Vườn dạo bộ xanh*, *Sân tennis & Khu vui chơi*, *Lễ tân 24/7 & Bãi đỗ xe*) dạng danh sách biên tập mở kèm ảnh xem trước.
- `PackagesSection.tsx`: Chương `04` — **Baklava Sticky Stack** gọn gồm **3 gói lưu trú & đặc quyền trải nghiệm** (*Lưu trú Nghỉ dưỡng*, *Combo Khách sạn + Tour Cà phê 3N2Đ*, *Bao trọn 15 phòng cho Đoàn/Gia đình*) + dải tóm tắt gọn 4 trải nghiệm đặc quyền trong khuôn viên 11 ha.
- `SeasonsPostcardsSection.tsx`: Chương `05` — Chọn **4 mùa thời tiết Sơn La** giúp khách chọn ngày đi + **5 Bưu thiếp lưu trú kéo thả** (Desktop) / vuốt ngang (Mobile).
- `FaqLogisticsSection.tsx`: Chương `06` — Chỉ dẫn di chuyển Hà Nội / Mộc Châu, chính sách Check-in/Check-out & bãi đỗ xe, FAQ `<details>` tập trung vào câu hỏi đặt khách sạn, và Closing CTA.

## 4. Multi-Page Routing & Subpages (`src/hooks/`, `src/pages/`, `src/components/layout/PageShell.tsx`)
- `src/hooks/useRoute.ts`: Hash router không phụ thuộc thư viện ngoài (`/` | `/luu-tru` | `/trai-nghiem` | `/kham-pha` | `/kham-pha/:slug` | `/ve-chung-toi` | `/lien-he`).
- `src/data/journal.ts`: Nguồn dữ liệu duy nhất cho 5 bài viết cẩm nang (dùng chung cho `#journal`, `#/kham-pha`, và trang chi tiết).
- `src/components/layout/SiteFooter.tsx`: Footer `bien may.png` full-height dùng chung duy nhất cho Trang chủ, 5 trang con và `ArticleDetailPage` (đủ 2 số ĐT, email, link Google Maps, điều hướng đầy đủ và nhận `prefill` cho `FooterBookingForm`).
- `src/components/layout/PageShell.tsx`: Khung trang con dùng chung (Header sáng `#FAFAFA`, Breadcrumb `Home / Page`, H1 `Barlow 700`, link gợi ý `Next page →` và `<SiteFooter />`).
- `src/pages/StayPage.tsx` (`#/luu-tru`): Chi tiết 3 hạng phòng, tiện nghi, chính sách nhận/trả phòng và đặt phòng trực tiếp.
- `src/pages/ExperiencesPage.tsx` (`#/trai-nghiem`): Gộp hoàn chỉnh `our-services` & `service-details` — khối nổi bật **Farm to Cup 3N2Đ**, **tab lịch trình tương tác Ngày 1 / 2 / 3**, mục dịch vụ bao gồm, lựa chọn lưu trú khác, tiện ích 11 ha và nút đặt gói tự prefill `tour-3d2n` vào Footer.
- `src/pages/ExplorePage.tsx` (`#/kham-pha`): Cẩm nang 4 mùa & danh sách bài viết dẫn tới trang chi tiết.
- `src/pages/ArticleDetailPage.tsx` (`#/kham-pha/:slug`): Trang chi tiết bài viết chuẩn editorial (ảnh bìa `0px`, cột đọc `max-w-[66ch]`, CTA ngữ cảnh & bài viết liên quan).
- `src/pages/AboutPage.tsx` (`#/ve-chung-toi`): Câu chuyện Phúc Sinh Mountain Hill, vị trí và đội ngũ.
- `src/pages/ContactPage.tsx` (`#/lien-he`): Thông tin liên hệ, chỉ dẫn lộ trình Hà Nội / Mộc Châu và form gửi lời nhắn nhanh.

## 5. Booking Overlay, Data & IT Handoff (`src/components/booking/`, `src/data/`, `src/services/`)
- `BookingDialog.tsx`: Native `<dialog>` hỗ trợ **2 tab đặt chỗ rõ ràng**: **Đặt phòng khách sạn (Room Stay)** (mặc định — nhận sẵn Check-in/Check-out, tự tính số đêm, chọn hạng phòng, số phòng, tùy chọn thêm Workshop/Đưa đón) và **Đặt gói Combo / Đoàn**, kèm **IT JSON Payload Inspector** khi gửi thành công.
- `src/components/article/ArticleRichBlocks.tsx`: Bộ renderer nội dung bài viết đầy đủ (`lead`, `p` hỗ trợ inline bold/italic/code/link, `h3`, `h4`, `quote`, `callout`, `ul`, `ol`, `image`, `imageGrid`, `imageWide`, `facts`, `divider`) — minh họa trực tiếp tại `/kham-pha/mau-bai-viet`.
- `src/components/ui/ChunkErrorBoundary.tsx`: Error boundary bắt lỗi stale chunk `404` sau mỗi lần deploy mới trên GitHub Pages — tự reload 1 lần duy nhất (kèm fallback nút "Tải lại trang" khi offline) để không bao giờ bị màn hình trắng.
- `src/components/ui/HeroElevationIntro.tsx`: Màn intro đường đồng mức địa hình (`TOPO_RIDGE_EAST` tự vẽ + đồng hồ độ cao `0m → 1,050m` + kéo mở rèm `clip-path`, chạy 1 lần/phiên qua `sessionStorage`, tự unmount khi xong, hỗ trợ `prefers-reduced-motion`).
- `src/data/types.ts`, `src/data/mountainhill.ts`, `src/services/bookingAdapter.ts`: Tầng dữ liệu song ngữ `vi`/`en` và mock adapter tách biệt 100% cho đội IT.
