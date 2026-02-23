"use client";

import { usePathname } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { PostsProvider } from "@/components/posts-provider";
import { PageTransition } from "@/components/page-transition";

interface Props {
  children: ReactNode;
}

export function ClientRoot({ children }: Props) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <PostsProvider>
      <PageTransition key={pathname}>{children}</PageTransition>
    </PostsProvider>
  );
}

