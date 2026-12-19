import { cn } from "@/lib/utils";

// Preserve emphasis from the career bank without rendering raw HTML.
export function formatBullet(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith("**")) {
      return (
        <strong key={index} className="font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

export function ResumeBullets({
  bullets,
  className,
}: {
  bullets: string[];
  className?: string;
}) {
  return (
    <ul className={cn("list-disc space-y-3 pl-5 marker:text-ember", className)}>
      {bullets.map((bullet) => (
        <li key={bullet}>{formatBullet(bullet)}</li>
      ))}
    </ul>
  );
}
