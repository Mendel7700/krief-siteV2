const links = [
  { href: "#cabinet", label: "Le cabinet" },
  { href: "#defense", label: "Défense pénale" },
  { href: "#methode", label: "Méthode" },
  { href: "#media", label: "Interventions médiatiques" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[color:var(--dark)] text-[color:var(--ivory)]">
      <div className="h-px w-full bg-[color:var(--gold)]" />
      <div className="section-shell grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="font-[family:var(--font-display)] text-[28px]">Cabinet Krief</p>
          <p className="mt-3 text-[14px] leading-[1.8] text-[color:var(--text-soft)]">
            Avocat en droit pénal à Paris
          </p>
        </div>

        <div>
          <p className="text-[12px] uppercase tracking-[0.12em] text-[color:var(--gold)]">Navigation rapide</p>
          <div className="mt-4 flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] text-[color:var(--text-soft)] transition-colors duration-300 ease-in-out hover:text-[color:var(--gold)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[12px] uppercase tracking-[0.12em] text-[color:var(--gold)]">Coordonnées</p>
          <div className="mt-4 space-y-3 text-[14px] leading-[1.8] text-[color:var(--text-soft)]">
            <p>48 rue du Général Foy, 75008 Paris</p>
            <p>
              <a href="tel:0652424378" className="transition-colors duration-300 ease-in-out hover:text-[color:var(--gold)]">
                06.52.42.43.78
              </a>
            </p>
            <p>
              <a
                href="mailto:acher.krief@gmail.com"
                className="transition-colors duration-300 ease-in-out hover:text-[color:var(--gold)]"
              >
                acher.krief@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="section-shell border-t border-[color:var(--border-dark)] py-5 text-[12px] text-[color:var(--text-muted)] md:flex md:items-center md:justify-between">
        <p>© 2024 Cabinet Krief — Tous droits réservés</p>
        <div className="mt-3 flex gap-4 md:mt-0">
          <a href="#" className="transition-colors duration-300 ease-in-out hover:text-[color:var(--gold)]">
            Mentions légales
          </a>
          <a href="#" className="transition-colors duration-300 ease-in-out hover:text-[color:var(--gold)]">
            Politique de confidentialité
          </a>
        </div>
      </div>
    </footer>
  );
}
