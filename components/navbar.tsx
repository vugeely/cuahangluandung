import Link from "next/link";
import { PenLine, ShoppingBag, Shield } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/80 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
            <PenLine className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-slate-900">
              VP Stationery
            </span>
            <span className="text-xs text-slate-500">
              Văn phòng phẩm & Blog
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="/"
            className="hidden text-slate-600 transition hover:text-primary-600 sm:inline-block"
          >
            Sản phẩm
          </Link>
          <Link
            href="/blog"
            className="text-slate-600 transition hover:text-primary-600"
          >
            Tin tức & Blog
          </Link>
          <Link
            href="/admin"
            className="hidden items-center gap-1 rounded-full border border-dashed border-slate-200 px-3 py-1 text-xs font-medium text-slate-500 transition hover:border-primary-200 hover:text-primary-600 sm:inline-flex"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Quản trị</span>
          </Link>
          <button className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-primary-200 hover:text-primary-700">
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Giỏ hàng</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

