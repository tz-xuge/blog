"use client";

import { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import type { CommentActionState } from "@/app/posts/[slug]/actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-ink px-5 py-3 font-medium text-white transition hover:bg-moss disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "发布中" : "发表评论"}
    </button>
  );
}

export function CommentForm({
  action
}: {
  action: (_state: CommentActionState, formData: FormData) => Promise<CommentActionState>;
}) {
  const [state, formAction] = useFormState(action, { ok: false, message: "" });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) {
      formRef.current?.reset();
    }
  }, [state.ok]);

  return (
    <form ref={formRef} action={formAction} className="mt-5 space-y-3">
      <textarea
        name="content"
        required
        minLength={2}
        maxLength={1000}
        rows={5}
        placeholder="写下你的想法"
        className="w-full resize-y rounded-md border border-line bg-paper px-4 py-3 leading-7 outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={state.ok ? "text-sm text-moss" : "text-sm text-clay"}>{state.message}</p>
        <SubmitButton />
      </div>
    </form>
  );
}
