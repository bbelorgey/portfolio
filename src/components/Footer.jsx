import { contact } from "@/lib/content";
import Separator from "./Separator";

export default function Footer() {
  return (
    <footer className="px-6 pb-10 pt-6">
      <div className="mx-auto max-w-5xl">
        <Separator className="mb-6" />
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-xs text-muted">
            Bruno Belorgey · 2026 · Construit avec Next.js &amp; Claude Code
          </p>
          <ul className="flex items-center gap-5">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="text-xs text-muted transition hover:text-cobalt"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="text-xs text-muted transition hover:text-cobalt"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer noopener"
                className="text-xs text-muted transition hover:text-cobalt"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
