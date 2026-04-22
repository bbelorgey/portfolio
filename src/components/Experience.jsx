import { experience, atypicalPath, atypicalConclusion } from "@/lib/content";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-deep-blue/[0.03] px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-12">
          <p className="text-sm font-medium uppercase tracking-widest text-cobalt">
            Expérience
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-deep-blue sm:text-4xl">
            7 ans à livrer en production
          </h2>
        </header>

        {/* Bloc DISPOFI */}
        <div className="rounded-xl border border-hairline bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-2xl font-semibold text-deep-blue">
              {experience.company}
            </h3>
            <p className="text-sm text-muted">
              {experience.period} · {experience.location}
            </p>
          </div>
          <p className="mt-1 text-base text-ink">
            {experience.role} —{" "}
            <span className="text-muted">{experience.context}</span>
          </p>

          {/* Dashboard chiffres-clés */}
          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {experience.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg bg-deep-blue/[0.04] p-4 text-center"
              >
                <dt className="sr-only">{m.label}</dt>
                <dd className="text-3xl font-semibold text-deep-blue">
                  {m.value}
                </dd>
                <p className="mt-1 text-xs font-medium text-muted">{m.label}</p>
              </div>
            ))}
          </dl>

          {/* Réalisations */}
          <ul className="mt-8 space-y-3">
            {experience.bullets.map((b) => (
              <li
                key={b}
                className="flex gap-3 text-sm leading-relaxed text-ink"
              >
                <span
                  aria-hidden
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <a
            href={experience.cvPdf}
            download
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-cobalt underline-offset-4 hover:underline"
          >
            Télécharger le CV complet (PDF) ↓
          </a>
        </div>

        {/* Parcours atypique */}
        <div className="mt-12 rounded-xl border border-hairline bg-white/60 p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-deep-blue">
            Parcours atypique
          </h3>
          <ol className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-3 text-sm">
            {atypicalPath.map((step, i) => (
              <li key={step.year} className="flex items-center gap-2">
                <span className="font-mono text-xs text-accent">
                  {step.year}
                </span>
                <span className="text-ink">{step.label}</span>
                {i < atypicalPath.length - 1 && (
                  <span aria-hidden className="mx-1 text-deep-blue/30">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm italic text-muted">
            {atypicalConclusion}
          </p>
        </div>
      </div>
    </section>
  );
}
