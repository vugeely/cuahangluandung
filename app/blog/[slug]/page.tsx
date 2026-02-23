import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { findInitialPostBySlug } from "@/lib/initial-posts";
import { PostDetailClient } from "@/components/post-detail-client";

interface Props {
  params: { slug: string };
}

export async function generateMetadata(
  { params }: Props,
  _parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = params;
  const baseTitle = "Bài viết | Blog văn phòng phẩm";
  const initial = findInitialPostBySlug(slug);

  if (!initial) {
    return {
      title: baseTitle,
      description:
        "Bài viết trên blog văn phòng phẩm – chia sẻ mẹo sử dụng và cập nhật tin cửa hàng."
    };
  }

  const plainContent = initial.content.replace(/\*\*/g, "");
  const desc =
    plainContent.length > 150
      ? `${plainContent.slice(0, 150)}...`
      : plainContent;

  return {
    title: `${initial.title} | Blog văn phòng phẩm`,
    description: desc,
    openGraph: {
      title: `${initial.title} | Blog văn phòng phẩm`,
      description: desc,
      images: initial.imageUrl ? [initial.imageUrl] : undefined,
      type: "article"
    }
  };
}

export default function Page({ params }: Props) {
  const { slug } = params;
  if (!slug) notFound();
  return <PostDetailClient slug={slug} />;
}

