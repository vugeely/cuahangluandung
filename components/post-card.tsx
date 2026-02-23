import Link from "next/link";
import type { Post } from "@/types/post";
import { CalendarDays, ChevronRight, Tag } from "lucide-react";

interface Props {
  post: Post;
  compact?: boolean;
}

export function PostCard({ post, compact }: Props) {
  return (
    <article className="card group overflow-hidden">
      {post.imageUrl && (
        <div className="relative h-40 w-full overflow-hidden sm:h-48">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.imageUrl}
            alt={post.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
          <span className="badge flex items-center gap-1 bg-primary-50 text-primary-600">
            <Tag className="h-3 w-3" />
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3 w-3" />
            {new Date(post.createdAt).toLocaleDateString("vi-VN")}
          </span>
        </div>
        <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary-600">
            {post.title}
          </Link>
        </h3>
        {!compact && (
          <p className="line-clamp-3 text-sm text-slate-600">
            {post.content.replace(/\*\*/g, "").slice(0, 160)}...
          </p>
        )}
        <div className="mt-1 flex items-center justify-between">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700"
          >
            Đọc chi tiết
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}

