# 📋 Kế hoạch thực hiện: Refactor src/ theo Convention Rules

## Tổng quan

Dự án `human-agri-global` hiện tại chỉ là **Vite + React boilerplate mặc định** (counter demo, CSS thuần, không có routing, state management, i18n, hay folder structure theo convention). Cần refactor toàn bộ `src/` để tuân thủ 11 quy ước đã định nghĩa trong `.agents/rules/`.

### Các vi phạm chính hiện tại:

| Rule | Hiện tại | Cần sửa |
|------|----------|---------|
| 01 - Folder Structure | Flat — chỉ có `App.tsx`, `main.tsx`, `App.css`, `index.css` | Tạo đầy đủ `api/`, `components/`, `features/`, `hooks/`, `i18n/`, `layouts/`, `router/`, `stores/`, `types/`, `utils/` |
| 02 - Naming | N/A (chưa có code thực) | Áp dụng khi tạo mới |
| 03 - Component Pattern | `App` dùng function declaration, CSS thuần | Chuyển sang arrow function + named export cho components, Tailwind classes |
| 04 - State Management | Chỉ dùng `useState` cho counter demo | Cài & setup Zustand, TanStack Query |
| 05 - API Pattern | Không có Axios client | Tạo `axiosClient.ts` singleton |
| 06 - Feature Module | Không có features/ | Tạo cấu trúc feature-based |
| 07 - Type Convention | Không có types/ | Tạo shared types (`api.ts`, `index.ts`) |
| 08 - i18n | Không có i18n | Cài & setup i18next + locale files |
| 09 - Utils & Hooks | Không có utils/ hay hooks/ | Tạo `cn.ts`, `format.ts`, `useDebounce.ts` |
| 10 - Styling | CSS thuần + CSS variables | Chuyển sang Tailwind CSS v4 + `cn()` helper |
| Config | Không có `@/` alias | Thêm path alias vào `vite.config.ts` + `tsconfig.app.json` |

---

## Danh sách công việc

### 1. Dependencies — Cài đặt thư viện cần thiết
> MODIFY

- [x] Cài production dependencies — `package.json`
  - `react-router-dom` (v6)
  - `@tanstack/react-query`
  - `zustand`
  - `axios`
  - `react-hook-form` + `zod` + `@hookform/resolvers`
  - `i18next` + `react-i18next` + `i18next-browser-languagedetector`
  - `clsx` + `tailwind-merge`
- [x] Cài dev dependencies — `package.json`
  - `tailwindcss` (v4) + `@tailwindcss/vite`

### 2. Config — Cấu hình build & path alias
> MODIFY

- [x] Thêm `@/` path alias — `vite.config.ts`
- [x] Thêm `paths` config cho TypeScript — `tsconfig.app.json`
- [x] Cấu hình Tailwind CSS v4 plugin — `vite.config.ts`

### 3. Global Styles — Chuyển sang Tailwind CSS v4
> MODIFY / DELETE

- [x] Viết lại `src/index.css` — import Tailwind v4 (`@import "tailwindcss"`) + custom CSS variables
- [x] Xoá `src/App.css` — không dùng CSS file riêng theo rule 10

### 4. Types & Interfaces — Shared types
> NEW

- [x] Tạo `src/types/api.ts` — `PaginatedResponse<T>`, `ApiResponse<T>`, `BaseEntity`
- [x] Tạo `src/types/index.ts` — barrel re-export

### 5. Utils — Pure helper functions
> NEW

- [x] Tạo `src/utils/cn.ts` — `cn()` helper (clsx + tailwind-merge)
- [x] Tạo `src/utils/format.ts` — `formatDate()`, `formatCurrency()`, `truncate()`
- [x] Tạo `src/utils/index.ts` — barrel re-export

### 6. API Layer — Axios singleton
> NEW

- [x] Tạo `src/api/axiosClient.ts` — Axios instance + interceptors (request: Bearer token, response: unwrap data + 401 handler)

### 7. Stores — Zustand client state
> NEW

- [x] Tạo `src/stores/authStore.ts` — `useAuthStore` (accessToken + localStorage sync)
- [x] Tạo `src/stores/uiStore.ts` — `useUIStore` (theme, sidebarOpen)

### 8. i18n — Internationalization
> NEW

- [x] Tạo `src/i18n/locales/vi.json` — tiếng Việt (namespace: common, home)
- [x] Tạo `src/i18n/locales/en.json` — tiếng Anh (namespace: common, home)
- [x] Tạo `src/i18n/config.ts` — i18next setup (LanguageDetector, fallbackLng: 'vi')

### 9. Shared Hooks — Custom hooks dùng chung
> NEW

- [x] Tạo `src/hooks/useDebounce.ts` — generic debounce hook
- [x] Tạo `src/hooks/index.ts` — barrel re-export

### 10. Shared Components
> NEW

- [x] Tạo `src/components/LanguageSwitcher.tsx` — toggle vi/en

### 11. Layouts — Page layout components
> NEW

- [x] Tạo `src/layouts/MainLayout.tsx` — header + main (Outlet) + footer, Tailwind classes

### 12. Router — React Router v6
> NEW

- [x] Tạo `src/router/routes.tsx` — `createBrowserRouter` với MainLayout wrapper + HomePage route

### 13. Features — Feature module mẫu (homepage)
> NEW

- [x] Tạo `src/features/homepage/components/HomePage.tsx` — trang chủ cơ bản, dùng i18n + Tailwind
- [x] Tạo `src/features/homepage/README.md` — mô tả feature

### 14. Entry Points — Cập nhật App.tsx & main.tsx
> MODIFY

- [x] Viết lại `src/main.tsx` — wrap `QueryClientProvider`, `RouterProvider`, import i18n config
- [x] Viết lại `src/App.tsx` — component cơ bản (hoặc xoá nếu router đã thay thế)

### 15. Cleanup — Dọn dẹp boilerplate
> DELETE

- [x] Xoá `src/assets/react.svg` — không còn dùng
- [x] Xoá `src/assets/vite.svg` — không còn dùng
- [x] Xoá `src/assets/hero.png` — không còn dùng (giữ lại `src/assets/` folder cho tương lai)

---

## Thứ tự thực hiện khuyến nghị

1. **Dependencies** → cài tất cả thư viện cần thiết
2. **Config** → path alias + Tailwind plugin
3. **Global Styles** → Tailwind v4 setup
4. **Types** → contract rõ ràng trước
5. **Utils** → `cn()`, format helpers
6. **API** → axiosClient singleton
7. **Stores** → Zustand (auth, UI)
8. **i18n** → config + locale files
9. **Shared Hooks** → useDebounce
10. **Components** → LanguageSwitcher
11. **Layouts** → MainLayout
12. **Router** → routes.tsx
13. **Features** → homepage module
14. **Entry Points** → main.tsx, App.tsx
15. **Cleanup** → xoá boilerplate cũ

---

## Ghi chú

- Dự án hiện tại **chưa có `strict: true`** trong tsconfig — rules yêu cầu strict mode, cần thêm.
- Chưa cài `shadcn/ui` — sẽ cài sau khi cần component cụ thể (`npx shadcn@latest add <component>`).
- `.env.example` nên được tạo với `VITE_API_BASE_URL=` để tuân thủ rule 05.
- Tailwind CSS v4 dùng `@import "tailwindcss"` thay vì `@tailwind base/components/utilities` cũ.
- Tất cả import sẽ dùng `@/` alias theo rule 01 (ví dụ: `import { cn } from '@/utils'`).
