import { AuthForm } from "@/components/auth-form";
import { CommentForm } from "@/components/comment-form";
import { createComment } from "@/app/posts/[slug]/actions";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

type CommentRow = {
  id: string;
  content: string;
  created_at: string;
  user_id: string;
};

export async function Comments({ slug }: { slug: string }) {
  if (!isSupabaseConfigured()) {
    return (
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink">评论</h2>
        <p className="mt-3 rounded-md border border-line bg-white/60 px-4 py-3 text-sm text-ink/60">
          配置 Supabase 环境变量并运行数据库脚本后，评论和邮箱登录会在这里启用。
        </p>
      </section>
    );
  }

  const supabase = createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  const { data: comments, error } = await supabase
    .from("comments")
    .select("id, content, created_at, user_id")
    .eq("post_slug", slug)
    .order("created_at", { ascending: false });

  const rows = (comments ?? []) as CommentRow[];
  const action = createComment.bind(null, slug);

  return (
    <section className="mt-14 border-t border-line pt-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-ink">评论</h2>
          <p className="mt-2 text-sm text-ink/60">最新评论优先显示。</p>
        </div>
        <span className="rounded-full bg-moss/10 px-3 py-1 text-sm text-moss">{rows.length} 条</span>
      </div>

      {error ? (
        <p className="mt-5 rounded-md border border-clay/30 bg-clay/10 px-4 py-3 text-sm text-clay">
          评论加载失败：{error.message}
        </p>
      ) : null}

      {user ? (
        <CommentForm action={action} />
      ) : (
        <div className="mt-5">
          <AuthForm />
        </div>
      )}

      <div className="mt-8 space-y-5">
        {rows.map((comment) => (
          <article key={comment.id} className="rounded-lg border border-line bg-white/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink/60">
              <span>读者 {comment.user_id.slice(0, 8)}</span>
              <time dateTime={comment.created_at}>
                {new Intl.DateTimeFormat("zh-CN", {
                  dateStyle: "medium",
                  timeStyle: "short"
                }).format(new Date(comment.created_at))}
              </time>
            </div>
            <p className="mt-3 whitespace-pre-wrap leading-7 text-ink/80">{comment.content}</p>
          </article>
        ))}
        {rows.length === 0 ? <p className="rounded-md border border-dashed border-line px-4 py-6 text-center text-ink/60">还没有评论。</p> : null}
      </div>
    </section>
  );
}
