import { personalInfo, socialLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="mt-auto flex flex-col gap-2 pt-5 pb-9 meta sm:flex-row sm:items-center sm:justify-between">
      <span>
        © {personalInfo.portfolioYear} {personalInfo.name.first}{" "}
        {personalInfo.name.last}
      </span>
      <ul className="flex gap-5">
        {socialLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="inline-flex min-h-11 items-center"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
