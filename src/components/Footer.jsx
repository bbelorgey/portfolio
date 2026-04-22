import Separator from "./Separator";

export default function Footer() {
  return (
    <footer className="px-6 pb-10 pt-6">
      <div className="mx-auto max-w-5xl">
        <Separator className="mb-6" />
        <p className="text-center text-xs text-muted">
          Bruno Belorgey · 2026 · Construit avec Next.js &amp; Claude Code
        </p>
      </div>
    </footer>
  );
}
