"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { usePosts } from "@/components/posts-provider";
import type { Post } from "@/types/post";
import { Eye, EyeOff, Lock, PlusCircle, Trash2, PencilLine } from "lucide-react";

const ADMIN_PASSWORD = "vanphongpham";

interface FormState {
  title: string;
  category: string;
  content: string;
  imageUrl: string;
}

export default function AdminPage() {
  const { posts, createPost, updatePost, deletePost } = usePosts();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({
    title: "",
    category: "Tin cửa hàng",
    content: "",
    imageUrl: ""
  });

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setLoggedIn(true);
      setError("");
    } else {
      setError("Mật khẩu không đúng. Vui lòng thử lại.");
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      category: "Tin cửa hàng",
      content: "",
      imageUrl: ""
    });
  };

  const handleEdit = (post: Post) => {
    setEditingId(post.id);
    setForm({
      title: post.title,
      category: post.category.toString(),
      content: post.content,
      imageUrl: post.imageUrl ?? ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Vui lòng nhập tiêu đề bài viết.");
      return;
    }
    if (!form.content.trim()) {
      setError("Nội dung không được để trống.");
      return;
    }
    setError("");

    if (editingId) {
      updatePost(editingId, {
        title: form.title.trim(),
        category: form.category.trim(),
        content: form.content,
        imageUrl: form.imageUrl || undefined
      });
    } else {
      createPost({
        title: form.title.trim(),
        category: form.category.trim(),
        content: form.content,
        imageUrl: form.imageUrl || undefined
      });
    }

    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
      deletePost(id);
      if (editingId === id) resetForm();
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <div className="container-page flex-1 space-y-6 py-8 sm:py-10">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Khu vực quản trị
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Trang này chỉ dành cho chủ shop để tạo, sửa và xóa bài viết. Toàn bộ
            dữ liệu được lưu trong trình duyệt bằng localStorage, không cần
            backend.
          </p>
        </header>

        {!loggedIn ? (
          <section className="card max-w-md space-y-4 p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Đăng nhập quản trị
            </h2>
            <div className="space-y-2 text-xs text-slate-600">
              <p>
                Mật khẩu mặc định:{" "}
                <span className="font-mono text-slate-900">
                  {ADMIN_PASSWORD}
                </span>
              </p>
              <p>
                Bạn có thể chỉnh sửa chuỗi này trong file{" "}
                <span className="font-mono text-[11px]">
                  app/admin/page.tsx
                </span>{" "}
                trước khi deploy.
              </p>
            </div>
            <div className="space-y-3">
              <label className="block text-xs font-medium text-slate-700">
                Mật khẩu
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <span className="pointer-events-none absolute inset-y-0 left-3 inline-flex items-center text-slate-400">
                    <Lock className="h-4 w-4" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-full border border-slate-200 bg-white px-9 py-2 text-sm text-slate-900 shadow-sm outline-none ring-primary-100 placeholder:text-slate-400 focus:border-primary-300 focus:ring"
                    placeholder="Nhập mật khẩu quản trị…"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute inset-y-0 right-3 inline-flex items-center text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleLogin}
                  className="btn-primary whitespace-nowrap px-4 text-xs"
                >
                  Đăng nhập
                </button>
              </div>
              {error && <p className="text-xs text-red-500">{error}</p>}
            </div>
          </section>
        ) : (
          <>
            <section className="card space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    {editingId
                      ? "Chỉnh sửa bài viết"
                      : "Tạo bài viết mới cho blog"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Hỗ trợ **Markdown** cho nội dung: tiêu đề, đậm, trích dẫn,
                    danh sách...
                  </p>
                </div>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-xs font-medium text-slate-500 hover:text-primary-600"
                  >
                    Hủy chỉnh sửa
                  </button>
                )}
              </div>

              {error && (
                <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">
                  {error}
                </p>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-700">
                    Tiêu đề bài viết
                  </label>
                  <input
                    value={form.title}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, title: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none ring-primary-100 placeholder:text-slate-400 focus:border-primary-300 focus:ring"
                    placeholder="VD: Khai trương cửa hàng – Ưu đãi đến 20%"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)]">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700">
                      Danh mục
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, category: e.target.value }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none ring-primary-100 focus:border-primary-300 focus:ring"
                    >
                      <option value="Tin cửa hàng">Tin cửa hàng</option>
                      <option value="Khuyến mãi">Khuyến mãi</option>
                      <option value="Mẹo văn phòng">Mẹo văn phòng</option>
                      <option value="Sản phẩm mới">Sản phẩm mới</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-slate-700">
                      Ảnh đại diện (URL)
                    </label>
                    <input
                      value={form.imageUrl}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, imageUrl: e.target.value }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none ring-primary-100 placeholder:text-slate-400 focus:border-primary-300 focus:ring"
                      placeholder="Dán link ảnh (từ Pexels, Unsplash...)"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-700">
                    Nội dung (hỗ trợ Markdown)
                  </label>
                  <textarea
                    value={form.content}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, content: e.target.value }))
                    }
                    rows={8}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none ring-primary-100 placeholder:text-slate-400 focus:border-primary-300 focus:ring"
                    placeholder={"VD:\n\n**Tiêu đề phụ**\n\n- Gạch đầu dòng 1\n- Gạch đầu dòng 2\n\n> Ghi chú quan trọng..."}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button type="submit" className="btn-primary inline-flex gap-2">
                    {editingId ? (
                      <>
                        <PencilLine className="h-4 w-4" />
                        <span>Lưu thay đổi</span>
                      </>
                    ) : (
                      <>
                        <PlusCircle className="h-4 w-4" />
                        <span>Đăng bài viết</span>
                      </>
                    )}
                  </button>
                  <p className="text-xs text-slate-500">
                    Sau khi lưu, bài viết sẽ hiển thị ngay ở trang Home và trang
                    Blog.
                  </p>
                </div>
              </form>
            </section>

            <section className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-slate-900">
                  Danh sách bài viết ({posts.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Sắp xếp mới nhất ở trên cùng.
                </p>
              </div>

              {posts.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Chưa có bài viết nào. Hãy tạo bài đầu tiên ở form phía trên.
                </p>
              ) : (
                <div className="space-y-3">
                  {posts.map((post) => (
                    <div
                      key={post.id}
                      className="card flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {post.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {post.category} ·{" "}
                          {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(post)}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-primary-200 hover:text-primary-700"
                        >
                          <PencilLine className="h-3.5 w-3.5" />
                          <span>Chỉnh sửa</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(post.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-red-100 px-3 py-1.5 text-xs font-medium text-red-600 hover:border-red-200 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Xóa</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}

