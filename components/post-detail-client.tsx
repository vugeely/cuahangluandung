"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { usePosts } from "@/components/posts-provider";
import { CalendarDays, Tag } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useMemo } from "react";

interface Props {
  slug: string;
}

export function PostDetailClient({ slug }: Props) {
  const { posts } = usePosts();

  const post = useMemo(
    () => posts.find((p) => p.slug === slug),
    [posts, slug]
  );

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50">
        <Navbar />
        <div className="container-page flex-1 py-10">
          <p className="text-sm text-slate-500">
            Không tìm thấy bài viết. Có thể bài đã được xóa hoặc đường dẫn không
            chính xác.
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <article className="container-page flex-1 space-y-6 py-8 sm:py-10">
        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="badge bg-primary-50 text-primary-600">
              <Tag className="mr-1 h-3 w-3" />
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3 w-3" />
              {new Date(post.createdAt).toLocaleDateString("vi-VN")}
            </span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {post.title}
          </h1>
        </header>

        {post.imageUrl && (
          <div className="card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.imageUrl}
              alt={post.title}
              className="h-60 w-full object-cover sm:h-72"
            />
          </div>
        )}

        <div className="card prose max-w-none p-5 prose-headings:text-slate-900 prose-p:text-slate-700 prose-strong:text-slate-900 prose-a:text-primary-600">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </article>
      <Footer />
    </div>
  );
}

