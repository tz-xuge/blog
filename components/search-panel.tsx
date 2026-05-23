"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { SearchPost } from "@/lib/posts";

export function SearchPanel({ posts }: { posts: SearchPost[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalizedQuery) {
      return posts.slice(0, 5);
    }
    return posts
      .filter((post) => post.searchText.toLowerCase().includes(normalizedQuery))
      .slice(0, 8);
  }, [normalizedQuery, posts]);

  return (
    <section className="rounded-lg border border-line bg-white/60 p-5 shadow-soft">
      <label htmlFor="search" className="text-sm font-medium text-ink/70">
        搜索笔记
      </label>
      <input
        id="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="输入标题、标签或正文关键词"
        className="mt-3 w-full rounded-md border border-line bg-paper px-4 py-3 text-base outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20"
      />
      <div className="mt-4 space-y-3">
        {results.map((post) => (
          <Link
            key={post.slug}
            href={`/posts/${post.slug}`}
            className="block rounded-md px-3 py-2 no-underline hover:bg-moss/10"
          >
            <span className="block font-medium text-ink">{post.title}</span>
            <span className="mt-1 block text-sm text-ink/60">{post.description}</span>
          </Link>
        ))}
        {results.length === 0 ? <p className="px-3 py-2 text-sm text-ink/60">没有找到匹配的文章。</p> : null}
      </div>
    </section>
  );
}
