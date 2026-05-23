# 个人博客

基于 Next.js、Markdown/MDX 和 Supabase 的个人博客。访客可以公开阅读文章；登录用户可以用邮箱 magic link 登录后发表评论。

## 本地开发

1. 安装依赖：

```bash
npm install
```

2. 复制环境变量：

```bash
cp .env.example .env.local
```

3. 在 Supabase 中创建项目，运行 `supabase/schema.sql`，并填写：

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. 启动开发服务：

```bash
npm run dev
```

## 写文章

在 `content/` 下新增 `.md` 或 `.mdx` 文件。文件名会成为文章 slug。

```md
---
title: "文章标题"
description: "文章摘要"
date: "2026-05-23"
category: "技术"
tags:
  - Next.js
published: true
---
```

## Supabase Auth

在 Supabase Auth 的 URL Configuration 中添加本地和线上回调地址：

- `http://localhost:3000/auth/callback`
- `https://你的域名/auth/callback`

## 部署

推荐部署到 Vercel。连接 GitHub 仓库后，在 Vercel 项目中配置 `.env.example` 里的环境变量即可。
