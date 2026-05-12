import { contact } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" className="bg-deep-blue/[0.03] px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="text-sm font-medium uppercase tracking-widest text-cobalt">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-deep-blue sm:text-4xl">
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

        {/* CDI / Freelance */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-hairline bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-deep-blue">
              CDI
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink">{contact.cdi}</p>
          </div>
          <div className="rounded-xl border border-accent/25 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
              Freelance
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {contact.freelance}
            </p>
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
