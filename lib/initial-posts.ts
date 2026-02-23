import type { Post } from "@/types/post";

export const INITIAL_POSTS: Post[] = [
  {
    id: "1",
    slug: "khai-truong-uu-dai-20",
    title: "Khai trương cửa hàng – Ưu đãi đến 20%",
    category: "Tin cửa hàng",
    content:
      "Chào mừng bạn đến với cửa hàng văn phòng phẩm của chúng tôi! 🎉\n\nTrong tuần khai trương, **giảm ngay 20%** cho tất cả đơn hàng tại cửa hàng và online.\n\n- Sổ tay, bút máy, bút gel\n- Phụ kiện trang trí bullet journal\n- Đồ dùng học sinh & văn phòng\n\n> Áp dụng đến hết ngày 30/04. Đừng bỏ lỡ nhé!",
    imageUrl:
      "https://images.pexels.com/photos/4196351/pexels-photo-4196351.jpeg?auto=compress&cs=tinysrgb&w=1200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "2",
    slug: "goi-y-5-loai-but-cho-dan-van-phong",
    title: "Gợi ý 5 loại bút không thể thiếu cho dân văn phòng",
    category: "Mẹo văn phòng",
    content:
      "Việc chọn đúng loại bút giúp bạn viết thoải mái hơn trong suốt ngày dài làm việc.\n\n1. Bút gel nét 0.5mm – ký hồ sơ, ghi chú nhanh\n2. Bút bi dầu – viết trên nhiều loại giấy\n3. Bút highlight pastel – đánh dấu nhưng vẫn dễ đọc\n4. Bút dạ quang loại mực khô nhanh\n5. Bút kỹ thuật – phù hợp cho vẽ sơ đồ, sketch ý tưởng\n\nBạn có thể tìm tất cả các loại trên ngay tại cửa hàng của chúng tôi.",
    imageUrl:
      "https://images.pexels.com/photos/159644/pens-notes-paper-office-159644.jpeg?auto=compress&cs=tinysrgb&w=1200",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export function findInitialPostBySlug(slug: string) {
  return INITIAL_POSTS.find((p) => p.slug === slug);
}

