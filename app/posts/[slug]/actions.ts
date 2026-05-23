"use server";

import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export type CommentActionState = {
  message: string;
  ok: boolean;
};

export async function createComment(
  slug: string,
  _previousState: CommentActionState,
  formData: FormData
): Promise<CommentActionState> {
  const content = String(formData.get("content") ?? "").trim();

  if (content.length < 2) {
    return { ok: false, message: "评论至少需要 2 个字。" };
  }

  if (content.length > 1000) {
    return { ok: false, message: "评论请控制在 1000 字以内。" };
  }

  if (!isSupabaseConfigured()) {
    return { ok: false, message: "请先配置 Supabase 环境变量。" };
  }

  const supabase = createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, message: "请先用邮箱登录后再发表评论。" };
  }

  const { error } = await supabase.from("comments").insert({
    post_slug: slug,
    user_id: user.id,
    content
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath(`/posts/${slug}`);
  return { ok: true, message: "评论已发布。" };
}
