import { manifesto } from "@/lib/content";

export default function Manifesto() {
  return (
    <section id="manifesto" className="bg-deep-blue px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <p className="font-display text-3xl font-light leading-tight text-white sm:text-4xl lg:text-5xl">
          {manifesto.headline}
        </p>
        <ul className="mt-8 space-y-5 border-t border-white/10 pt-8">
          {manifesto.lines.map((line, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-2 h-1 w-4 shrink-0 bg-white/30" aria-hidden="true" />
              <span className="text-base leading-relaxed text-white/70 sm:text-lg">
                {line}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
