import { contact } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" className="bg-deep-blue/[0.03] px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="text-sm font-medium uppercase tracking-widest text-cobalt">
            Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-deep-blue sm:text-4xl">
            Parlons de votre projet
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted">{contact.intro}</p>
        </header>

        {/* CTA principal */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center justify-center rounded-md bg-cobalt px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-deep-blue"
          >
            Écrire un email
          </a>
          <span className="text-sm text-muted">{contact.responseTime}</span>
        </div>

        {/* Freelance */}
        <div className="mt-10 space-y-4">
          <div className="rounded-xl border border-accent/25 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
                Freelance
              </h3>
              <span className="rounded-md bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
                {contact.tjm}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink">
              {contact.freelance}
            </p>
          </div>

          {/* Signal ESS — bloc visible */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-sm leading-relaxed text-emerald-800">
                {contact.impact}
              </p>
            </div>
          </div>
        </div>

        {/* Liens */}
        <ul className="mt-8 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-x-8">
          <li>
            <a
              href={`mailto:${contact.email}`}
              className="font-medium text-cobalt underline-offset-4 hover:underline"
            >
              {contact.email}
            </a>
          </li>
          <li>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-cobalt underline-offset-4 hover:underline"
            >
              {contact.linkedinLabel}
            </a>
          </li>
          <li>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-cobalt underline-offset-4 hover:underline"
            >
              {contact.githubLabel}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
