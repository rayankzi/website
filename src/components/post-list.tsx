import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { formatDate } from "@/lib/utils";
import type { MDXItem } from "@/types";

export function PostList({ posts }: { posts: MDXItem[] }) {
  return (
    <ul className="space-y-7">
      {posts.map(({ href, title, date, readTime }) => (
        <li key={href}>
          <Link href={href} className="flex items-start justify-between gap-4">
            <span className="flex flex-col gap-1">
              <span className="font-bold leading-snug tracking-tight">
                {title}
              </span>
              <span className="meta">
                {formatDate(date)}
                {readTime && ` · ${readTime} read`}
              </span>
            </span>
            <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
