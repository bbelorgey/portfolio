import { projects } from "@/lib/content";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projets" className="bg-warm-white px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10">
          <p className="text-sm font-medium uppercase tracking-widest text-cobalt">
            Projets
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-deep-blue sm:text-4xl">
            Quatre projets, tous déployés en production
          </h2>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
