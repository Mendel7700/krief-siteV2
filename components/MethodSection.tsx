import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Premier contact et évaluation",
    text: "Dès votre prise de contact, Maître Krief écoute votre situation, pose les questions essentielles et évalue immédiatement les risques et les enjeux juridiques de votre dossier.",
  },
  {
    number: "02",
    title: "Analyse approfondie des faits",
    text: "Chaque affaire pénale est unique. Le cabinet analyse avec précision les éléments de fait et de droit, identifie les failles de l'accusation et les arguments de défense disponibles.",
  },
  {
    number: "03",
    title: "Construction de la stratégie",
    text: "Sur la base de cette analyse, une stratégie de défense claire et cohérente est définie, adaptée à vos objectifs, à votre situation personnelle et aux réalités de la procédure.",
  },
  {
    number: "04",
    title: "Accompagnement jusqu'à l'audience",
    text: "Maître Krief vous accompagne à chaque étape : auditions, confrontations, instruction, audience de jugement. Vous n'êtes jamais seul face à la procédure.",
  },
];

export default function MethodSection() {
  return (
    <section id="methode" className="dark-panel relative overflow-hidden">
      <div className="section-shell section-pad">
        <Reveal className="max-w-3xl">
          <p className="surtitle">Méthode</p>
          <h2 className="mt-6 heading-section-dark">Une défense pénale structurée, réactive et rigoureuse</h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.number} delayMs={index * 70}>
              <article className="relative h-full border-t border-[color:var(--gold)]/75 bg-[rgba(255,255,255,0.025)] px-6 pb-8 pt-7">
                <div className="border-l border-[color:rgba(255,255,255,0.08)] pl-5">
                  <p className="font-[family:var(--font-display)] text-[24px] text-[color:var(--gold-bright)]">
                    {step.number}
                  </p>
                  <h3 className="mt-5 text-[22px] font-medium leading-[1.35] text-[color:var(--ivory)]">
                    {step.title}
                  </h3>
                  <p className="mt-4 body-dark">{step.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
