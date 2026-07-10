# Giá Tốt — Landing Page

Landing page giới thiệu app **Giá Tốt (DealMate)** — trợ lý săn sale tổng hợp hot deal từ các sàn TMĐT Việt Nam.

## Tech stack

- **Next.js 15** (App Router) với `output: 'export'` → xuất ra static site
- **React 19** + **TypeScript** (strict)
- **Tailwind CSS 3.4** — bảng màu đồng bộ với app mobile (`constants/theme.ts`)
- **next/font** (Inter, có subset tiếng Việt)

Không cần JavaScript phía client cho tính năng cơ bản: navigation dùng anchor, FAQ dùng `<details>` — hoạt động cả khi tắt JS.

## Cấu trúc

```
deal-mate-landingpage/
├── app/
│   ├── layout.tsx                  # Root layout + metadata SEO + font
│   ├── globals.css                 # Tailwind + style cho trang pháp lý
│   ├── page.tsx                    # Landing page (/)
│   ├── privacy/page.tsx            # Chính sách bảo mật (/privacy)
│   └── terms-of-services/page.tsx  # Điều khoản dịch vụ (/terms-of-services)
├── components/
│   ├── Header.tsx / Footer.tsx / Logo.tsx
│   ├── Hero.tsx / PhoneMockup.tsx / StoreButtons.tsx
│   ├── Features.tsx / Sources.tsx / HowItWorks.tsx / Faq.tsx / CTA.tsx
│   └── LegalPage.tsx               # Layout dùng chung cho privacy + terms
├── lib/
│   └── site.ts                     # Cấu hình dùng chung (tên, email, link store, nguồn deal)
├── public/                         # robots.txt, static assets
├── next.config.mjs                 # output: 'export', trailingSlash
├── tailwind.config.ts
└── package.json
```

## Chạy local

```bash
cd deal-mate-landingpage
bun install          # hoặc npm install
bun run dev          # http://localhost:3000
```

## Build static

```bash
bun run build
# Kết quả nằm trong ./out — deploy thẳng lên bất kỳ static host nào
```

## Deploy (Cloudflare Pages — đồng bộ với backend)

Backend đã chạy trên Cloudflare Workers, nên landing page hợp lý nhất là **Cloudflare Pages**:

- **Build command**: `bun run build` (hoặc `npm run build`)
- **Build output directory**: `out`
- **Framework preset**: None / Static

Cũng deploy được lên Vercel / Netlify / GitHub Pages không cần chỉnh gì.

## Tuỳ chỉnh nội dung

Hầu hết thông tin dùng lại được tập trung ở [`lib/site.ts`](lib/site.ts):

- `appStoreUrl`, `playStoreUrl` — hiện là `#`, thay bằng link store thật khi lên app.
- `email`, `domain` — thông tin liên hệ.
- `legalUpdatedAt` — ngày cập nhật văn bản pháp lý.
- `sources` — danh sách nguồn TMĐT hiển thị ở section "Nguồn deal".

## Trang pháp lý

- `/privacy` — Chính sách bảo mật (đã soạn theo thực tế: không cần tài khoản, dùng device ID ẩn danh, push token, tracking click ẩn danh, liên kết affiliate, AdMob).
- `/terms-of-services` — Điều khoản dịch vụ (app chỉ tổng hợp/giới thiệu deal, không bán hàng; giao dịch diễn ra tại nhà bán lẻ).

### Lưu ý khi dùng văn bản pháp lý

Bản thân nội dung này **không có gì phạm luật** — đây là template thông lệ chung,
dùng thoải mái ở giai đoạn dev/beta. Điểm cần chú ý **không phải câu chữ**, mà là
**văn bản phải khớp với hành vi thật của app**:

- Text được viết dựa trên _giả định_ về cách app xử lý dữ liệu (device ID, push
  token, tracking click ẩn danh, affiliate, AdMob…). Trước khi submit store, hãy
  đối chiếu lại: app thực tế thu thập/chia sẻ gì thì privacy policy phải khai đúng
  y như vậy — App Store & Google Play sẽ reject nếu bảng khai báo dữ liệu (Data
  Safety / Privacy Label) không khớp policy.
- Rủi ro pháp lý thật của loại app này nằm ở **mô hình**, không ở landing page:
  scraping HTML các sàn (nên ưu tiên feed affiliate chính thức qua AccessTrade),
  dùng tên/logo nhà bán lẻ, và công bố quan hệ affiliate. Xem thêm mục
  "Scraping best practices" trong `deal-mate-backend/README.md`.
- Việt Nam có Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân (device ID/push
  token có thể được xem là dữ liệu cá nhân) — nên rà theo yêu cầu của nghị định
  này khi scale lớn.

→ Chỉ cần nhờ người có chuyên môn pháp lý rà soát **trước khi phát hành chính thức
lên store**, tập trung vào việc _khớp policy với hành vi thật_. Ở giai đoạn hiện
tại thì chưa cần.
