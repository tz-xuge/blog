import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function SiteHeader() {
  const user = isSupabaseConfigured()
    ? (await createClient().auth.getUser()).data.user
    : null;

  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-serif text-xl font-semibold text-ink no-underline">
          徐哥的博客
        </Link>
        <nav className="flex items-center gap-4 text-sm text-ink/70">
          <Link className="hover:text-ink" href="/posts">
            文章
          </Link>
          {user ? (
            <form action="/auth/sign-out" method="post">
              <button className="rounded-full border border-line px-3 py-1.5 text-ink hover:border-moss hover:text-moss">
                退出
              </button>
            </form>
          ) : (
            <a className="rounded-full border border-line px-3 py-1.5 text-ink no-underline hover:border-moss hover:text-moss" href="#login">
              登录
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
