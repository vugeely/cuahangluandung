# VP Stationery – Website văn phòng phẩm & blog (Next.js + App Router)

Website demo cho cửa hàng văn phòng phẩm với 2 phần chính:

- **Trang public**: giới thiệu sản phẩm + khu vực tin tức/blog
- **Trang quản trị `/admin`**: tạo / sửa / xóa bài viết, lưu bằng `localStorage` (không cần backend)

## Công nghệ

- **Next.js 14 (App Router)**
- **React 18**
- **Tailwind CSS** cho UI
- **lucide-react** cho icon
- **react-markdown** để hiển thị nội dung Markdown
- **framer-motion** cho hiệu ứng chuyển trang mượt

## Cấu trúc chính

- `app/layout.tsx`: layout gốc, import `ClientRoot` (provider + transition)
- `app/page.tsx`: trang Home (giới thiệu sản phẩm + blog mới nhất)
- `app/blog/page.tsx`: danh sách bài viết
- `app/blog/[slug]/page.tsx`: chi tiết bài viết + SEO meta cơ bản
- `app/admin/page.tsx`: trang quản trị (đăng nhập bằng mật khẩu đơn giản)
- `components/posts-provider.tsx`: context lưu bài viết với `localStorage`
- `lib/initial-posts.ts`: dữ liệu bài viết mẫu ban đầu
- `types/post.ts`: kiểu TypeScript cho bài viết

## Chức năng chính

- **Lưu bài viết bằng localStorage**
  - Lần đầu load sẽ dùng dữ liệu mẫu trong `lib/initial-posts.ts`
  - Khi bạn tạo/sửa/xóa trong `/admin`, danh sách bài viết cập nhật ngay trên UI
  - Dữ liệu được lưu trong trình duyệt, không phụ thuộc server

- **Trang quản trị `/admin`**
  - Đăng nhập bằng mật khẩu đơn giản: `vanphongpham`
  - Form gồm: Tiêu đề, Danh mục, Nội dung (Markdown), Ảnh URL
  - Danh sách bài viết có nút **Chỉnh sửa** và **Xóa**

- **SEO cơ bản cho bài viết**
  - Các bài viết mẫu (trong `initial-posts`) có meta title/description khi build
  - Bài viết tạo mới sau này vẫn hiển thị bình thường, nhưng meta sẽ ở mức cơ bản (do không có backend)

## Cách chạy trên máy

```bash
cd stationery-blog
npm install
npm run dev
```

Sau đó mở trình duyệt tại `http://localhost:3000`.

## Deploy lên Vercel

- Repo này đã sẵn sàng cho Vercel (không cần cấu hình đặc biệt)
- Chỉ cần push lên GitHub/git khác rồi **Import Project** trong Vercel
- Build command: `npm run build`
- Output: mặc định của Next.js (`.next`)

## Ghi chú

- Nếu muốn đổi mật khẩu admin, sửa hằng số `ADMIN_PASSWORD` trong `app/admin/page.tsx`
- Nếu muốn thêm bài viết mặc định (build-time), chỉnh file `lib/initial-posts.ts`

