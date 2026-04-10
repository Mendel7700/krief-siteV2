import Reveal from "./Reveal";

const domaines = [
  {
    title: "Droit pénal général",
    text: "Cabinet Krief intervient dans l'ensemble des procédures pénales, de l'enquête préliminaire au jugement, pour défendre les personnes mises en cause comme les victimes.",
  },
  {
    title: "Garde à vue",
    text: "Assistance immédiate lors du placement en garde à vue à Paris et en Île-de-France. Maître Krief intervient dès la notification pour protéger vos droits dès la première heure.",
  },
  {
    title: "Comparution immédiate",
    text: "Défense d'urgence lors des comparutions immédiates devant le tribunal correctionnel. Une préparation rapide, ciblée, efficace.",
  },
  {
    title: "Audition libre",
    text: "Assistance lors des auditions libres pour éviter toute déclaration préjudiciable à votre défense.",
  },
  {
    title: "Violences volontaires",
    text: "Défense dans les affaires de violences simples ou aggravées, avec une approche stratégique adaptée au contexte et aux circonstances.",
  },
  {
    title: "Infractions financières",
    text: "Accompagnement dans les dossiers d'abus de biens sociaux, fraude, escroquerie ou blanchiment.",
  },
  {
    title: "Instruction pénale",
    text: "Assistance devant le juge d'instruction pour les affaires les plus complexes nécessitant une défense sur la durée.",
  },
  {
    title: "Défense de la victime",
    text: "Accompagnement des victimes dans la constitution de partie civile, le suivi de la procédure et la défense de leurs intérêts devant la juridiction pénale.",
  },
];

export default function Domaines() {
  return (
    <section className="stone-surface text-[color:var(--navy)]">
      <div className="section-shell section-pad">
        <Reveal className="max-w-3xl">
          <p className="surtitle">Domaines d&apos;intervention</p>
          <h2 className="mt-6 heading-section-light">Domaines d&apos;intervention</h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {domaines.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 50}>
              <article className="group h-full border border-[color:var(--border-light)] bg-[rgba(255,255,255,0.52)] px-6 py-8 transition-all duration-300 ease-in-out hover:border-[color:rgba(171,140,89,0.5)] hover:bg-[rgba(255,255,255,0.72)]">
                <div className="h-px w-14 bg-[color:var(--gold)]/65 transition-all duration-300 ease-in-out group-hover:w-20" />
                <h3 className="mt-6 text-[19px] font-medium leading-[1.35] text-[color:var(--navy)]">
                  {item.title}
                </h3>
                <p className="mt-4 body-light">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
