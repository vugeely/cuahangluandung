"use client";

import { Sparkles, NotebookPen, PenTool, Ruler, PencilRuler } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { usePosts } from "@/components/posts-provider";
import { PostCard } from "@/components/post-card";
import Link from "next/link";

const FEATURED_PRODUCTS = [
  {
    name: "Combo sổ tay & bút ký cao cấp",
    description: "Hoàn hảo cho doanh nhân, ghi chú cuộc họp và ký hợp đồng.",
    badge: "Bán chạy",
    icon: NotebookPen
  },
  {
    name: "Set bút highlight pastel",
    description: "Màu nhẹ mắt, không lem chữ – phù hợp cho ghi chú và bullet journal.",
    badge: "Mới về",
    icon: Sparkles
  },
  {
    name: "Thước, compa & bộ vẽ kỹ thuật",
    description: "Đồng hành cùng học sinh, sinh viên ngành kiến trúc, kỹ thuật.",
    badge: "Ưu đãi",
    icon: Ruler
  }
];

export function HomeContent() {
  const { posts } = usePosts();
  const latestPosts = posts.slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-50 via-slate-50 to-slate-100">
      <Navbar />
      <div className="container-page flex-1 space-y-10 py-8 sm:py-10">
        {/* Hero */}
        <section className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 ring-1 ring-primary-100">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Giải pháp văn phòng phẩm cho cửa hàng nhỏ</span>
            </span>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Quản lý{" "}
              <span className="text-primary-600">văn phòng phẩm & tin tức</span>{" "}
              trong một nơi.
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Giới thiệu sản phẩm, chia sẻ mẹo sử dụng và cập nhật chương trình
              khuyến mãi – tất cả trên một website dễ triển khai, tối ưu cho
              Vercel và thân thiện trên di động.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/blog" className="btn-primary">
                Xem tin tức & blog
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-primary-600"
              >
                <PenTool className="h-4 w-4" />
                <span>Thêm bài viết mới (dành cho chủ shop)</span>
              </Link>
            </div>
          </div>
          <div className="card relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.18),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(96,165,250,0.18),_transparent_55%)]" />
            <div className="relative grid gap-4 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Thống kê hôm nay
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-slate-900">
                    128 đơn hàng
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-500 text-white shadow-soft">
                  <PencilRuler className="h-5 w-5" />
                </span>
              </div>
              <div className="grid gap-3 text-xs text-slate-600 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/80 p-3 ring-1 ring-slate-100">
                  <p className="text-[11px] uppercase tracking-wide text-slate-400">
                    Sổ tay & bút
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">
                    +32% tuần này
                  </p>
                </div>
                <div className="rounded-2xl bg-white/80 p-3 ring-1 ring-slate-100">
                  <p className="text-[11px] uppercase tracking-wide text-slate-400">
                    Văn phòng phẩm khác
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">
                    +18% tuần này
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                Dữ liệu chỉ minh họa cho giao diện quản trị – bạn có thể dễ
                dàng tùy chỉnh theo nhu cầu.
              </p>
            </div>
          </div>
        </section>

        {/* Featured products */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
              Sản phẩm nổi bật
            </h2>
            <p className="text-xs text-slate-500">
              Thiết kế tối giản, dễ nhìn trên mọi thiết bị.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {FEATURED_PRODUCTS.map((item) => (
              <div key={item.name} className="card flex flex-col gap-3 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <span className="badge bg-emerald-50 text-emerald-600">
                    {item.badge}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Blog preview */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
              Tin tức & Blog
            </h2>
            <Link
              href="/blog"
              className="text-xs font-medium text-primary-600 hover:text-primary-700"
            >
              Xem tất cả bài viết
            </Link>
          </div>
          {latestPosts.length === 0 ? (
            <p className="text-sm text-slate-500">
              Chưa có bài viết nào. Hãy vào mục quản trị để tạo bài đầu tiên.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {latestPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </div>
      <Footer />
    </div>
  );
}

