import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClientRoot } from "@/components/client-root";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Cửa hàng văn phòng phẩm | Tin tức & Blog",
  description:
    "Website giới thiệu văn phòng phẩm cùng khu vực tin tức/blog dễ quản lý dành cho chủ shop.",
  metadataBase: new URL("https://example.com")
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className={inter.className}>
        <ClientRoot>{children}</ClientRoot>
      </body>
    </html>
  );
}

