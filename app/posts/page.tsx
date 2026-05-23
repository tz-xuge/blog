import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "文章"
};

type PostsPageProps = {
  searchParams?: {
    category?: string;
    tag?: string;
  };
};

export default function PostsPage({ searchParams }: PostsPageProps) {
  const category = searchParams?.category;
  const tag = searchParams?.tag;
  const posts = getAllPosts().filter((post) => {
    if (category && post.category !== category) {
      return false;
    }
    if (tag && !post.tags.includes(tag)) {
      return false;
    }
    return true;
  });

  const title = category ? `分类：${category}` : tag ? `标签：${tag}` : "全部文章";

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <div className="border-b border-line pb-8">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-clay">Archive</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-ink">{title}</h1>
        <p className="mt-3 text-ink/60">共 {posts.length} 篇文章。</p>
      </div>
      <div className="mt-4">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
        {posts.length === 0 ? <p className="py-12 text-ink/60">暂时没有匹配的文章。</p> : null}
      </div>
    </main>
  );
}
