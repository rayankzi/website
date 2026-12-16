import { getMDXMetadata } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import fs from "fs/promises";
import { JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import path from "path";
import { PostList } from "@/components/post-list";

const codeFont = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

function calculateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min`;
}

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), "src", "content", "blog");

  try {
    const files = await fs.readdir(dir);
    return files
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => ({
        slug: file.replace(".mdx", ""),
      }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const filePath = path.join(
    process.cwd(),
    "src",
    "content",
    "blog",
    `${slug}.mdx`,
  );

  const exists = await fs
    .access(filePath)
    .then(() => true)
    .catch(() => false);

  if (!exists) {
    return { title: "Blog Post" };
  }

  const { metadata } = await import(`@/content/blog/${slug}.mdx`);
  return { title: metadata.title };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = await getMDXMetadata("blog");

  const filePath = path.join(
    process.cwd(),
    "src",
    "content",
    "blog",
    `${slug}.mdx`,
  );

  const fileContent = await fs.readFile(filePath, "utf-8").catch(() => null);

  if (fileContent === null) {
    notFound();
  }

  const { default: Post, metadata } = await import(
    `@/content/blog/${slug}.mdx`
  );

  const readTime = calculateReadTime(fileContent);

  const relatedPosts = posts
    .filter((post) => !post.href.endsWith(`/${slug}`))
    .slice(0, 3);

  return (
    <article className="min-w-0 pb-20">
      <Link href="/blog" className="text-link">
        <ArrowLeft aria-hidden="true" className="size-4" />
        All writing
      </Link>
      <header className="mt-6 mb-10">
        <h1 className="section-heading sm:text-display sm:leading-[1.1] sm:tracking-[-0.055em]">
          {metadata.title}
        </h1>
        <p className="meta mt-4">
          {formatDate(metadata.date)} · {readTime} read
        </p>
      </header>
      <div className={`prose ${codeFont.variable}`}>
        <Post />
      </div>
      {relatedPosts.length > 0 && (
        <section className="mt-16">
          <h2 className="section-heading mb-7">More writing</h2>
          <PostList posts={relatedPosts} />
        </section>
      )}
    </article>
  );
}
