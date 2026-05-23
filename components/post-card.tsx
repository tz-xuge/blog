import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="border-b border-line py-7 last:border-b-0">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-ink/60">
        <time dateTime={post.date}>{new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" }).format(new Date(post.date))}</time>
        <span>/</span>
        <Link href={`/posts?category=${encodeURIComponent(post.category)}`} className="text-moss hover:text-clay">
          {post.category}
        </Link>
        <span>/</span>
        <span>{post.readingMinutes} 分钟读完</span>
      </div>
      <h2 className="font-serif text-2xl font-semibold leading-tight text-ink">
        <Link href={`/posts/${post.slug}`} className="no-underline hover:text-clay">
          {post.title}
        </Link>
      </h2>
      <p className="mt-3 max-w-3xl leading-7 text-ink/70">{post.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Link
            key={tag}
            href={`/posts?tag=${encodeURIComponent(tag)}`}
            className="rounded-full bg-moss/10 px-3 py-1 text-sm text-moss no-underline hover:bg-moss/20"
          >
            #{tag}
          </Link>
        ))}
      </div>
    </article>
  );
}
