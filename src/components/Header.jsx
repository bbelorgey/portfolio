export default function Header() {
  const navLinks = [
    { href: "#manifesto", label: "Valeurs" },
    { href: "#missions", label: "Prestations" },
    { href: "#projets", label: "Projets" },
    { href: "#experience", label: "Expérience" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-white/95 px-6 py-3 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <a
          href="#accueil"
          className="font-display text-sm font-semibold text-deep-blue transition hover:text-cobalt"
        >
          Bruno Belorgey
        </a>

        <div className="flex items-center gap-3">
          {/* Nav desktop */}
          <nav aria-label="Navigation principale" className="hidden sm:block">
            <ul className="flex items-center gap-6">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-muted transition hover:text-cobalt"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA — visible desktop et mobile */}
          <a
            href="#contact"
            className="rounded-md bg-cobalt px-4 py-1.5 text-xs font-medium text-white transition hover:bg-deep-blue"
          >
            Me contacter
          </a>
        </div>
      </div>
    </header>
  );
}
