export type PostCategory =
  | "Tin cửa hàng"
  | "Khuyến mãi"
  | "Mẹo văn phòng"
  | "Sản phẩm mới";

export interface Post {
  id: string;
  slug: string;
  title: string;
  category: PostCategory | string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

