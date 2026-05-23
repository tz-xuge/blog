import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { Comments } from "@/components/comments";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

type PostPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug
  }));
}

export function generateMetadata({ params }: PostPageProps): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description
  };
}

export default function PostPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <article className="min-w-0">
        <header className="border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-2 text-sm text-ink/60">
            <time dateTime={post.date}>{new Intl.DateTimeFormat("zh-CN", { dateStyle: "long" }).format(new Date(post.date))}</time>
            <span>/</span>
            <span>{post.category}</span>
            <span>/</span>
            <span>{post.readingMinutes} 分钟读完</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">{post.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/70">{post.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-moss/10 px-3 py-1 text-sm text-moss">
                #{tag}
              </span>
            ))}
          </div>
        </header>

        <div className="prose prose-neutral mt-9 max-w-none prose-headings:font-serif prose-headings:text-ink prose-a:text-clay prose-p:leading-8 prose-li:leading-8">
          <MDXRemote
            source={post.content}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [
                  rehypeSlug,
                  [rehypeAutolinkHeadings, { behavior: "wrap" }],
                  [rehypePrettyCode, { theme: "github-dark" }]
                ]
              }
            }}
          />
        </div>

        <Comments slug={post.slug} />
      </article>

      <aside className="hidden lg:block">
        <div className="sticky top-24 rounded-lg border border-line bg-white/60 p-5">
          <h2 className="font-serif text-lg font-semibold text-ink">目录</h2>
          <nav className="mt-4 space-y-2 text-sm">
            {post.headings.map((heading) => (
              <a
                key={heading.id}
                href={`#${heading.id}`}
                className={heading.level === 3 ? "block pl-4 text-ink/60 hover:text-clay" : "block text-ink/70 hover:text-clay"}
              >
                {heading.text}
              </a>
            ))}
            {post.headings.length === 0 ? <p className="text-ink/50">这篇文章没有二级标题。</p> : null}
          </nav>
        </div>
      </aside>
    </main>
  );
}
