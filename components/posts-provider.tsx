"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Post } from "@/types/post";
import { INITIAL_POSTS } from "@/lib/initial-posts";

interface PostsContextValue {
  posts: Post[];
  createPost: (data: Omit<Post, "id" | "slug" | "createdAt" | "updatedAt">) => void;
  updatePost: (id: string, data: Partial<Omit<Post, "id" | "slug">>) => void;
  deletePost: (id: string) => void;
}

const PostsContext = createContext<PostsContextValue | undefined>(undefined);

const STORAGE_KEY = "stationery-blog-posts";

function generateSlug(title: string) {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function PostsProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const isBrowser = typeof window !== "undefined";

  useEffect(() => {
    if (!isBrowser) return;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Post[];
        setPosts(parsed);
        return;
      } catch {
        // ignore
      }
    }
    setPosts(INITIAL_POSTS);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_POSTS));
  }, [isBrowser]);

  useEffect(() => {
    if (!isBrowser) return;
    if (!posts.length) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts, isBrowser]);

  const value = useMemo<PostsContextValue>(
    () => ({
      posts,
      createPost: (data) => {
        const now = new Date().toISOString();
        const slugBase = generateSlug(data.title || "bai-viet-moi");
        const slug =
          posts.some((p) => p.slug === slugBase)
            ? `${slugBase}-${posts.length + 1}`
            : slugBase;
        const newPost: Post = {
          ...data,
          id: crypto.randomUUID(),
          slug,
          createdAt: now,
          updatedAt: now
        };
        setPosts((prev) => [newPost, ...prev]);
      },
      updatePost: (id, data) => {
        setPosts((prev) =>
          prev.map((p) =>
            p.id === id
              ? {
                  ...p,
                  ...data,
                  updatedAt: new Date().toISOString()
                }
              : p
          )
        );
      },
      deletePost: (id) => {
        setPosts((prev) => prev.filter((p) => p.id !== id));
      }
    }),
    [posts]
  );

  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error("usePosts must be used within PostsProvider");
  return ctx;
}

