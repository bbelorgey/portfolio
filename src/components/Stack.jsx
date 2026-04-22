import { stack } from "@/lib/content";

export default function Stack() {
  return (
    <section id="stack" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12">
          <p className="text-sm font-medium uppercase tracking-widest text-cobalt">
            Stack
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-deep-blue sm:text-4xl">
            Les outils que j&apos;utilise au quotidien
          </h2>
        </header>

        <div className="grid gap-8 sm:grid-cols-3">
          {Object.entries(stack).map(([group, tags]) => (
            <div key={group}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                {group}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-deep-blue/15 bg-white px-3 py-1.5 text-sm text-deep-blue"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
