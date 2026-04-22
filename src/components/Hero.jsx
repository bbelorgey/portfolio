import { hero } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative px-6 pt-24 pb-20 sm:pt-32 sm:pb-28"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium uppercase tracking-widest text-cobalt">
          Portfolio
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-deep-blue sm:text-6xl">
          {hero.name}
        </h1>
        <p className="mt-4 text-2xl font-light text-ink sm:text-3xl">
          {hero.title}
        </p>
        <p className="mt-3 text-base text-muted sm:text-lg">{hero.subtitle}</p>
        <p className="mt-8 max-w-2xl text-base font-medium text-deep-blue sm:text-lg">
          {hero.tagline}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projets"
            className="inline-flex items-center justify-center rounded-md bg-deep-blue px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-cobalt"
          >
            Voir mes projets
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md border border-deep-blue/20 px-6 py-3 text-sm font-medium text-deep-blue transition hover:border-deep-blue hover:bg-deep-blue/5"
          >
            Me contacter
          </a>
        </div>
      </div>
    </section>
  );
}
