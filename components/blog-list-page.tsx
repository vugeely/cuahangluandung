"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { usePosts } from "@/components/posts-provider";
import { PostCard } from "@/components/post-card";
import { Filter } from "lucide-react";
import { useMemo, useState } from "react";

export function BlogListPage() {
  const { posts } = usePosts();
  const [category, setCategory] = useState<string>("all");

  const filtered = useMemo(
    () =>
      category === "all"
        ? posts
        : posts.filter((p) => p.category.toString() === category),
    [category, posts]
  );

  const categories = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category.toString()))),
    [posts]
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <div className="container-page flex-1 space-y-6 py-8 sm:py-10">
        <header className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Tin tức & Blog
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Cập nhật hoạt động cửa hàng, chương trình khuyến mãi và các mẹo sử
            dụng văn phòng phẩm hữu ích cho học tập và làm việc.
          </p>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white/80 p-3 text-xs text-slate-600">
          <div className="inline-flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-400" />
            <span>Lọc theo danh mục:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCategory("all")}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                category === "all"
                  ? "bg-primary-500 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Tất cả
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  category === c
                    ? "bg-primary-500 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-slate-500">
            Chưa có bài viết nào trong danh mục này. Hãy thử chọn danh mục khác
            hoặc tạo thêm bài viết ở phần quản trị.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {filtered.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

