import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { highlight } from "sugar-high";

import { CopyCode } from "@/components/copy-code";

const components = {
  a: ({ href, children, ...props }: ComponentPropsWithoutRef<"a">) => {
    if (href?.startsWith("/")) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  },
  code: ({
    children,
    className,
    ...props
  }: ComponentPropsWithoutRef<"code">) => {
    if (className?.includes("language-") && typeof children === "string") {
      return (
        <code
          className={className}
          dangerouslySetInnerHTML={{ __html: highlight(children) }}
          {...props}
        />
      );
    }
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  },
  Table: ({ data }: { data: { headers: string[]; rows: string[][] } }) => (
    <table>
      <thead>
        <tr>
          {data.headers.map((header) => (
            <th key={header}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
  Code: ({ children }: { children: ReactNode }) => (
    <figure className="my-6">{children}</figure>
  ),
  CodeHeader: ({
    children,
    copyButton,
  }: {
    children: ReactNode;
    copyButton?: boolean;
  }) => (
    <figcaption className="meta flex items-center justify-between gap-4">
      {children}
      {copyButton && <CopyCode />}
    </figcaption>
  ),
  CodeBlock: ({ lang }: { lang: string }) => (
    <span className="sr-only">Example in {lang}</span>
  ),
  CodeBody: ({ children }: { children: string }) => (
    <pre className="mt-1">
      <code dangerouslySetInnerHTML={{ __html: highlight(children) }} />
    </pre>
  ),
};

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
declare global {
  type MDXProvidedComponents = typeof components;
}
