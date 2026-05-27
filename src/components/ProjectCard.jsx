export default function ProjectCard({ project }) {
  const { title, description, stack, live, github, badge, impact, featured } = project;

  const badgeStyles =
    badge === "En production"
      ? "bg-accent/10 text-accent"
      : badge === "Open source"
      ? "bg-cobalt/10 text-cobalt"
      : "bg-deep-blue/10 text-deep-blue";

  return (
    <article
      className={`group relative flex flex-col rounded-xl border p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
        featured
          ? "border-cobalt/30 bg-cobalt/[0.02] hover:border-cobalt/60"
          : "border-hairline bg-white hover:border-cobalt/40"
      }`}
    >
      {featured && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 rounded-t-xl bg-cobalt"
        />
      )}

      <div className="flex items-center justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${badgeStyles}`}
        >
          {badge}
        </span>
        {featured && (
          <span className="text-xs font-medium text-cobalt">Projet phare</span>
        )}
      </div>

      <h3 className="mt-5 font-display text-xl font-semibold text-deep-blue">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
        {description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {stack.map((tag) => (
          <li
            key={tag}
            className="rounded-md bg-deep-blue/5 px-2.5 py-1 text-xs font-medium text-deep-blue"
          >
            {tag}
          </li>
        ))}
      </ul>

      {impact && (
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            {impact}
          </span>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
        {live ? (
          <a
            href={live}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 text-cobalt underline-offset-4 hover:underline"
          >
            Voir en ligne
            <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M6.22 8.72a.75.75 0 001.06 1.06l5.22-5.22v1.69a.75.75 0 001.5 0V3a.75.75 0 00-.75-.75H9.75a.75.75 0 000 1.5h1.69L6.22 8.72z"/>
              <path d="M3.5 6.75A.75.75 0 002 6.75V13a1 1 0 001 1h6.25a.75.75 0 000-1.5H3.5V6.75z"/>
            </svg>
          </a>
        ) : (
          <span className="text-muted/60">Pas de démo en ligne</span>
        )}
        <a
          href={github}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1 text-deep-blue underline-offset-4 hover:underline"
        >
          Code GitHub
          <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="M6.22 8.72a.75.75 0 001.06 1.06l5.22-5.22v1.69a.75.75 0 001.5 0V3a.75.75 0 00-.75-.75H9.75a.75.75 0 000 1.5h1.69L6.22 8.72z"/>
            <path d="M3.5 6.75A.75.75 0 002 6.75V13a1 1 0 001 1h6.25a.75.75 0 000-1.5H3.5V6.75z"/>
          </svg>
        </a>
      </div>
    </article>
  );
}
