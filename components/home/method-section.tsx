import { SectionIntro } from "./section-intro";

const steps = [
  {
    step: "01",
    title: "Analyse immédiate",
    description:
      "La situation est cadrée dès le premier échange: urgence, niveau de risque, priorités, erreurs à éviter et premières marges de manoeuvre.",
  },
  {
    step: "02",
    title: "Stratégie",
    description:
      "Une ligne claire est définie pour savoir quoi dire, quoi produire, comment se présenter et à quel moment agir.",
  },
  {
    step: "03",
    title: "Défense active",
    description:
      "Le cabinet intervient, assiste, plaide et ajuste la stratégie à mesure que la procédure avance.",
  },
];

export function MethodSection() {
  return (
    <section className="section-wrap mt-24 md:mt-32">
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <div>
          <SectionIntro
            eyebrow="Méthode"
            title="Une méthode lisible pour garder le contrôle"
            description="Quand tout s'accélère, la méthode devient un repère. Le cabinet travaille avec un cadre clair, rapide et orienté décision."
          />
        </div>

        <div className="grid gap-px overflow-hidden rounded-[32px] border border-[color:var(--line)] bg-[color:var(--line)] md:grid-cols-3">
          {steps.map((item) => (
            <article key={item.step} className="bg-[color:var(--paper)] px-7 py-8 md:px-8 md:py-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--gold)]">{item.step}</p>
              <h3 className="mt-5 text-3xl font-semibold leading-tight text-[color:var(--ink)]">{item.title}</h3>
              <p className="mt-5 text-base leading-8 text-[color:var(--muted)]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
