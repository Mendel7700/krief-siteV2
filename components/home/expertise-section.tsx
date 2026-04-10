import { SectionIntro } from "./section-intro";

const expertiseCards = [
  {
    title: "Droit pénal",
    description:
      "Défense à chaque étape de la procédure, avec une lecture stratégique immédiate des risques et des marges d'action.",
    href: "#contact",
    cta: "Parler à un avocat",
  },
  {
    title: "Garde à vue et urgence pénale",
    description:
      "Intervention rapide pour protéger les droits du client, encadrer les premières déclarations et préparer la défense.",
    href: "tel:+33652424378",
    cta: "Appeler immédiatement",
  },
  {
    title: "Droit de la famille",
    description:
      "Divorce, garde d'enfants, contentieux sensibles et décisions qui exigent fermeté, précision et équilibre.",
    href: "#contact",
    cta: "Être conseillé",
  },
  {
    title: "Droit du travail",
    description:
      "Convocation, licenciement, faute grave ou rupture, avec une approche claire, protectrice et immédiatement lisible.",
    href: "#contact",
    cta: "Prendre contact",
  },
];

export function ExpertiseSection() {
  return (
    <section className="section-wrap mt-24 md:mt-32">
      <SectionIntro
        eyebrow="Domaines d'intervention"
        title="Une défense précise, pensée pour les situations sensibles"
        description="Le cabinet intervient dans des contentieux où la qualité de la décision prise au bon moment change tout. Le droit pénal demeure le coeur de l'activité."
      />

      <div className="mt-12 grid gap-px overflow-hidden border border-[color:var(--line)] bg-[color:var(--line)] lg:grid-cols-[0.92fr_1.08fr]">
        <div className="bg-[color:var(--navy)] px-8 py-10 text-white md:px-12 md:py-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--gold)]">Priorité du cabinet</p>
          <h3 className="mt-6 max-w-md text-4xl font-semibold leading-[1.02] md:text-5xl">
            Droit pénal et urgences pénales.
          </h3>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/74">
            Une prise en charge rapide, une défense structurée et un accompagnement immédiat face aux procédures qui engagent la liberté, la réputation ou l'avenir.
          </p>
          <a
            href="tel:+33652424378"
            className="mt-8 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-white"
          >
            Appeler maintenant
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="grid gap-px bg-[color:var(--line)] md:grid-cols-2">
          {expertiseCards.map((card) => (
            <article key={card.title} className="bg-[color:var(--paper)] px-7 py-8 md:px-9 md:py-10">
              <h3 className="text-3xl font-semibold leading-tight text-[color:var(--ink)]">{card.title}</h3>
              <p className="mt-5 text-base leading-8 text-[color:var(--muted)]">{card.description}</p>
              <a
                href={card.href}
                className="mt-7 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--navy)]"
              >
                {card.cta}
                <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
