// Carte projet individuelle — rendue depuis le tableau `projects` de content.js
export default function ProjectCard({ project }) {
  const { title, description, stack, live, github, badge, featured } = project;

  const badgeStyles =
    badge === "En production"
      ? "bg-accent/10 text-accent"
      : badge === "Open source"
      ? "bg-cobalt/10 text-cobalt"
      : "bg-deep-blue/10 text-deep-blue";

  return (
    <article className="group relative flex flex-col rounded-xl border border-hairline bg-white p-6 transition hover:border-cobalt/40 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${badgeStyles}`}
        >
          {badge}
        </span>
        {featured && (
          <span className="text-xs font-medium text-accent">★ Projet phare</span>
        )}
      </div>

      <h3 className="mt-5 text-xl font-semibold text-deep-blue">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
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

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
        {live ? (
          <a
            href={live}
            target="_blank"
            rel="noreferrer noopener"
            className="text-cobalt underline-offset-4 hover:underline"
          >
            Voir en ligne →
          </a>
        ) : (
          <span className="text-muted/60">Pas de démo en ligne</span>
        )}
        <a
          href={github}
          target="_blank"
          rel="noreferrer noopener"
          className="text-deep-blue underline-offset-4 hover:underline"
        >
          Code GitHub →
        </a>
      </div>
    </article>
  );
}
