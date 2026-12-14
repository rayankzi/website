import { Rss } from "lucide-react";

import { PostList } from "@/components/post-list";
import { getMDXMetadata } from "@/lib/mdx";

export const metadata = {
  title: "Writing",
};

export default async function BlogPage() {
  const posts = await getMDXMetadata("blog");

  return (
    <section className="pt-6 pb-20">
      <div className="mb-12 flex items-center justify-between">
        <h1 className="page-heading">Writing</h1>
        <a href="/rss.xml" className="text-link">
          <Rss aria-hidden="true" className="size-4" /> RSS
        </a>
      </div>
      <PostList posts={posts} />
    </section>
  );
}
