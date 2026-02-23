export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white/70">
      <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} VP Stationery. Thiết kế để dễ dàng deploy
          trên Vercel.
        </p>
        <p className="flex gap-2">
          <span>Hotline: 0900 000 000</span>
          <span className="hidden sm:inline-block">·</span>
          <span>Email: contact@vp-stationery.vn</span>
        </p>
      </div>
    </footer>
  );
}

