const stats = [
  { value: "+10", label: "ans d'expérience" },
  { value: "24h/24", label: "disponibilité" },
  { value: "<10 min", label: "délai de réponse" },
  { value: "4", label: "domaines d'expertise" },
];

export default function Experience() {
  return (
    <section id="cabinet" className="bg-[color:var(--ink)]">
      <div className="section-shell section-pad">
        <div className="grid gap-16 lg:grid-cols-[1.55fr_0.95fr] lg:gap-20">
          <div className="max-w-[52rem]">
            <p className="surtitle">Maître Acher Krief</p>
            <h2 className="mt-6 max-w-[12ch] font-[family:var(--font-display)] text-[44px] italic leading-[1.02] text-[color:var(--text-1)] md:text-[58px]">
              Plus de 10 ans au service de votre défense.
            </h2>
            <div className="mt-10 space-y-7">
              <p className="body-copy">
                Maître Krief plaide régulièrement devant l'ensemble des juridictions nationales :
                Paris, Lyon, Bordeaux, Nanterre, Créteil, Versailles, Aix-en-Provence, Pontoise.
              </p>
              <p className="body-copy">
                Son approche allie réactivité, humanité et combativité — trois qualités reconnues
                par ses clients dans des affaires aussi bien pénales que familiales ou sociales.
              </p>
              <p className="body-copy">
                Il intervient en conseil comme en contentieux, dès les premières heures de garde à
                vue jusqu'à l'audience finale.
              </p>
            </div>
            <a href="#contact" className="mt-10 inline-flex text-link underline" aria-label="Prendre rendez-vous">
              Prendre rendez-vous →
            </a>
          </div>

          <div className="border-l border-[color:var(--border)] pl-0 lg:pl-12">
            <div className="grid grid-cols-2 gap-x-8 gap-y-12">
              {stats.map((stat) => (
                <div key={stat.label} className="border-t border-[color:var(--border)] pt-5">
                  <p className="font-[family:var(--font-display)] text-[52px] italic leading-none text-[color:var(--gold)] md:text-[68px]">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[color:var(--text-2)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
