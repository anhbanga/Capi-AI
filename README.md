# QCST Video Auto

Bảng điều khiển nhân bản theo phong cách dashboard "QCST Video Auto" — Next.js 14 + TypeScript + Tailwind, hỗ trợ chế độ sáng/tối.

## Tính năng

- **Sidebar workspace** với điều hướng (Tổng quan, Tạo video, Theo dõi job, Nhật ký log) và nhóm Hệ thống (Hướng dẫn nhanh, Cài đặt, Mở lại Onboarding). Card License hiển thị gói `Local Basic` cùng thanh tiến trình hết hạn.
- **Topbar** với breadcrumb, chỉ báo trạng thái (License, API, GPU Mode), bộ chuyển theme 3 chế độ (sáng / tối / hệ thống), chuông thông báo và CTA gradient "Bắt đầu tạo video".
- **Hero "Sẵn sàng tạo video"** với chip tóm tắt trạng thái và nút khởi tạo job.
- **4 stat card**: Link sẵn sàng, Video đã tạo, API Gemini, Preset máy.
- **Quy trình 4 bước**: Thêm link → Chọn xử lý → Tạo video → Nhận output.
- **Job gần nhất** liệt kê các batch mới nhất kèm trạng thái Hoàn tất / Lỗi.

## Stack

- Next.js 14 (App Router) + React 18
- TypeScript (strict)
- Tailwind CSS 3 với hệ token (HSL CSS variables) cho light/dark
- `next-themes` cho theme switching
- `lucide-react` cho icon

## Phát triển

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm start    # serve production build
pnpm lint
```

## Cấu trúc

```
src/
├── app/
│   ├── globals.css       # Tailwind layers + design tokens
│   ├── layout.tsx        # Root layout + ThemeProvider
│   └── page.tsx          # Dashboard "Tổng quan"
├── components/
│   ├── hero-banner.tsx
│   ├── recent-jobs.tsx
│   ├── sidebar.tsx
│   ├── stat-grid.tsx
│   ├── theme-provider.tsx
│   ├── topbar.tsx
│   └── workflow-card.tsx
└── lib/
    └── utils.ts          # cn() + formatViNumber()
```

Tất cả số liệu trong UI là dữ liệu mẫu (mock) để phục vụ trình diễn giao diện. Phần kết nối backend / API Gemini / quản lý license thực tế chưa nằm trong phạm vi của bản này.
