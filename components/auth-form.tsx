"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function AuthForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    if (!isSupabaseConfigured()) {
      setIsSubmitting(false);
      setMessage("请先配置 Supabase 环境变量。");
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`
      }
    });

    setIsSubmitting(false);
    setMessage(error ? error.message : "登录链接已发送，请查看你的邮箱。");
  }

  return (
    <form id="login" onSubmit={handleSubmit} className="rounded-lg border border-line bg-white/70 p-5">
      <h2 className="font-serif text-xl font-semibold text-ink">邮箱登录</h2>
      <p className="mt-2 text-sm leading-6 text-ink/60">输入邮箱后会收到一次性登录链接，登录后即可发表评论。</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-md border border-line bg-paper px-4 py-3 outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
        />
        <button
          disabled={isSubmitting}
          className="rounded-md bg-ink px-5 py-3 font-medium text-white transition hover:bg-moss disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "发送中" : "发送登录链接"}
        </button>
      </div>
      {message ? <p className="mt-3 text-sm text-moss">{message}</p> : null}
    </form>
  );
}
