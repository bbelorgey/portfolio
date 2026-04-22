import { contact } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" className="bg-deep-blue/[0.03] px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12">
          <p className="text-sm font-medium uppercase tracking-widest text-cobalt">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-deep-blue sm:text-4xl">
            Travaillons ensemble
          </h2>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-hairline bg-white p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-deep-blue">CDI</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {contact.cdi}
            </p>
          </div>
          <div className="rounded-xl border border-accent/30 bg-white p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-accent">Freelance</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {contact.freelance}
            </p>
          </div>
        </div>

        <ul className="mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-x-8">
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
