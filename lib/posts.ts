import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { z } from "zod";

const postsDirectory = path.join(process.cwd(), "content");

const frontmatterSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  published: z.boolean().default(true)
});

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  readingMinutes: number;
};

export type Post = PostMeta & {
  content: string;
  headings: Heading[];
};

export type Heading = {
  id: string;
  text: string;
  level: number;
};

export type SearchPost = PostMeta & {
  searchText: string;
};

function getPostFiles() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs.readdirSync(postsDirectory).filter((file) => /\.mdx?$/.test(file));
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function extractHeadings(content: string): Heading[] {
  return content
    .split("\n")
    .map((line) => {
      const match = /^(#{2,3})\s+(.+)$/.exec(line);
      if (!match) {
        return null;
      }

      const text = match[2].replace(/[#`*_]/g, "").trim();
      return {
        id: slugify(text),
        text,
        level: match[1].length
      };
    })
    .filter((heading): heading is Heading => Boolean(heading));
}

function readPostFile(file: string): Post | null {
  const fullPath = path.join(postsDirectory, file);
  const source = fs.readFileSync(fullPath, "utf8");
  const { content, data } = matter(source);
  const frontmatter = frontmatterSchema.parse(data);

  if (!frontmatter.published) {
    return null;
  }

  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: frontmatter.title,
    description: frontmatter.description,
    date: frontmatter.date.toISOString(),
    category: frontmatter.category,
    tags: frontmatter.tags,
    readingMinutes: Math.max(1, Math.ceil(readingTime(content).minutes)),
    content,
    headings: extractHeadings(content)
  };
}

export function getAllPosts(): PostMeta[] {
  return getPostFiles()
    .map(readPostFile)
    .filter((post): post is Post => Boolean(post))
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ content: _content, headings: _headings, ...meta }) => meta);
}

export function getAllSearchPosts(): SearchPost[] {
  return getPostFiles()
    .map(readPostFile)
    .filter((post): post is Post => Boolean(post))
    .map((post) => ({
      ...post,
      searchText: [post.title, post.description, post.category, ...post.tags, post.content].join(" ")
    }));
}

export function getPostBySlug(slug: string): Post | null {
  const file = getPostFiles().find((postFile) => postFile.replace(/\.mdx?$/, "") === slug);
  return file ? readPostFile(file) : null;
}

export function getCategories() {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }
  return Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name));
}

export function getTags() {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name));
}
