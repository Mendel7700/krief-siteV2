import Reveal from "./Reveal";

const cards = [
  {
    title: "Vous êtes convoqué par la police",
    text: "Une convocation n'est pas anodine. Elle marque souvent le début d'une procédure pénale. Maître Krief analyse immédiatement le motif de la convocation, prépare votre audition et vous conseille sur la conduite à tenir. Ne vous présentez jamais seul sans avoir consulté un avocat.",
  },
  {
    title: "Vous êtes placé en garde à vue",
    text: "La garde à vue est un moment de vulnérabilité extrême. Maître Krief intervient dès la notification du placement, assiste aux auditions et défend vos droits face aux enquêteurs. Son intervention dès la première heure peut être déterminante pour la suite de la procédure.",
  },
  {
    title: "Vous comparaissez en comparution immédiate",
    text: "La comparution immédiate laisse peu de temps pour se préparer. Maître Krief maîtrise ces procédures d'urgence et sait construire une défense solide dans un délai très court, en s'appuyant sur les éléments essentiels de votre situation.",
  },
  {
    title: "Vous faites l'objet d'une enquête",
    text: "Être mis en cause dans une enquête pénale nécessite une réponse immédiate et stratégique. Maître Krief évalue le stade de la procédure, les risques juridiques et définit avec vous les meilleurs axes de défense.",
  },
  {
    title: "Vous êtes victime et souhaitez porter plainte",
    text: "Le cabinet assiste également les victimes dans le dépôt de plainte, la constitution de partie civile et le suivi de la procédure judiciaire, pour que vos droits soient pleinement défendus.",
  },
  {
    title: "Vous êtes convoqué devant le tribunal",
    text: "Maître Krief prépare votre défense en amont de l'audience, anticipe les arguments du ministère public et plaide avec clarté et conviction pour défendre vos intérêts.",
  },
];

export default function WhyClientsSection() {
  return (
    <section id="defense" className="dark-panel">
      <div className="section-shell section-pad">
        <Reveal className="max-w-3xl">
          <p className="surtitle">Situations traitées</p>
          <h2 className="mt-6 heading-section-dark">Dans quelle situation êtes-vous ?</h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.title} delayMs={index * 60}>
              <article className="h-full border-t border-[color:rgba(167,137,88,0.7)] bg-[rgba(255,255,255,0.03)] px-7 py-8 transition-all duration-300 ease-in-out hover:bg-[rgba(255,255,255,0.05)] hover:border-[color:var(--gold-bright)]">
                <h3 className="text-[20px] font-medium leading-[1.35] text-[color:var(--ivory)]">
                  {card.title}
                </h3>
                <p className="mt-5 body-dark">{card.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
