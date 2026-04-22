import { projects } from "@/lib/content";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projets" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12">
          <p className="text-sm font-medium uppercase tracking-widest text-cobalt">
            Projets
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-deep-blue sm:text-4xl">
            Trois projets qui parlent plus qu&apos;un CV
          </h2>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
