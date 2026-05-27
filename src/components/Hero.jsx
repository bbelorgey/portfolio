import { hero } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden px-6 pt-20 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Dot pattern background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [background-image:radial-gradient(circle,#e2e8f0_1px,transparent_1px)] [background-size:28px_28px] opacity-50"
      />
      {/* Soft cobalt glow — top right */}
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-cobalt/5 blur-3xl"
      />
      {/* Fade bottom */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 -z-10 h-24 bg-gradient-to-t from-white"
      />

      <div className="mx-auto max-w-5xl">
        {/* Disponible badge */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {hero.availability}
          </span>
          <span className="text-sm text-muted">{hero.remote}</span>
        </div>

        <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-deep-blue sm:text-7xl">
          {hero.name}
        </h1>
        <p className="mt-5 font-display text-xl font-light text-ink/80 sm:text-2xl">
          {hero.title}
        </p>
        <p className="mt-3 text-base text-muted sm:text-lg">{hero.subtitle}</p>
        <p className="mt-8 max-w-2xl text-base font-medium text-deep-blue sm:text-lg">
          {hero.tagline}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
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
          <span className="text-xs text-muted sm:ml-1">↳ Réponse sous 24h</span>
        </div>
      </div>
    </section>
  );
}
