import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { PostCard } from "@/components/post-card";
import { SearchPanel } from "@/components/search-panel";
import { getAllPosts, getAllSearchPosts, getCategories, getTags } from "@/lib/posts";

export default function HomePage() {
  const posts = getAllPosts();
  const latestPosts = posts.slice(0, 5);
  const categories = getCategories();
  const tags = getTags();

  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-clay">Personal Notes</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            徐哥的个人博客
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/70">
            这里记录技术实践、阅读摘记和日常思考。文章公开阅读，想参与讨论时可以用邮箱登录后发表评论。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/posts" className="rounded-md bg-ink px-5 py-3 font-medium text-white no-underline hover:bg-moss">
              浏览全部文章
            </Link>
            <a href="#login" className="rounded-md border border-line px-5 py-3 font-medium text-ink no-underline hover:border-moss hover:text-moss">
              邮箱登录
            </a>
          </div>
        </div>
        <SearchPanel posts={getAllSearchPosts()} />
      </section>

      <section className="border-y border-line bg-white/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink">分类</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={`/posts?category=${encodeURIComponent(category.name)}`}
                  className="rounded-full border border-line px-4 py-2 text-sm text-ink no-underline hover:border-moss hover:text-moss"
                >
                  {category.name} · {category.count}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink">标签</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Link
                  key={tag.name}
                  href={`/posts?tag=${encodeURIComponent(tag.name)}`}
                  className="rounded-full bg-brass/10 px-4 py-2 text-sm text-ink no-underline hover:bg-brass/20"
                >
                  #{tag.name} · {tag.count}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-ink">最新文章</h2>
            <p className="mt-2 text-ink/60">最近更新的公开笔记。</p>
          </div>
          <Link href="/posts" className="text-sm font-medium text-moss hover:text-clay">
            查看全部
          </Link>
        </div>
        <div className="mt-4">
          {latestPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-16">
        <AuthForm />
      </section>
    </main>
  );
}
