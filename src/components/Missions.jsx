import { missions } from "@/lib/content";

const MissionIcon = ({ id }) => {
  if (id === "api")
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    );
  if (id === "outil-metier")
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
      </svg>
    );
  if (id === "automatisation")
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
  );
};

export default function Missions() {
  const [featuredMission, ...otherMissions] = missions;

  return (
    <section id="missions" className="px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10">
          <p className="text-sm font-medium uppercase tracking-widest text-cobalt">
            Prestations
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-deep-blue sm:text-4xl">
            Ce que je construis pour vous
          </h2>
        </header>

        <div className="space-y-5">
          {/* Mission principale — full width, layout horizontal sur md+ */}
          <div className="rounded-xl border border-cobalt/20 bg-cobalt/[0.02] p-6 transition hover:border-cobalt/40 hover:shadow-sm sm:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-10">
              <div className="flex items-start gap-3 md:w-60 md:shrink-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt">
                  <MissionIcon id={featuredMission.id} />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold leading-snug text-deep-blue">
                    {featuredMission.title}
                  </h3>
                  <span className="mt-2 inline-block rounded-md bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                    {featuredMission.deliverable}
                  </span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted md:flex-1 md:pt-1">
                {featuredMission.description}
              </p>
            </div>
          </div>

          {/* Missions secondaires — 3 colonnes */}
          <div className="grid gap-5 sm:grid-cols-3">
            {otherMissions.map((m) => (
              <div
                key={m.id}
                className="flex flex-col rounded-xl border border-hairline bg-white p-6 transition hover:border-cobalt/40 hover:shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt">
                    <MissionIcon id={m.id} />
                  </span>
                  <h3 className="pt-1.5 font-display text-sm font-semibold leading-snug text-deep-blue">
                    {m.title}
                  </h3>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  {m.description}
                </p>
                <div className="mt-5">
                  <span className="inline-block rounded-md bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                    {m.deliverable}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
