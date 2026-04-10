import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "Maître Krief est intervenu en quelques heures lors de la garde à vue de mon fils. Son calme, sa précision et sa réactivité ont fait toute la différence. Je lui fais entièrement confiance.",
    author: "Famille d'un client, Paris",
  },
  {
    quote:
      "J'ai contacté le cabinet la veille d'une comparution immédiate. Maître Krief a pris le dossier en main immédiatement, m'a expliqué clairement la situation et a plaidé avec conviction. Le résultat a dépassé mes attentes.",
    author: "Client, Île-de-France",
  },
  {
    quote:
      "Ce qui m'a frappé, c'est son écoute. Il prend vraiment le temps de comprendre votre situation avant d'agir. Un professionnel sérieux, disponible et humain.",
    author: "Cliente, Paris 8",
  },
  {
    quote:
      "Une plaidoirie remarquable dans un dossier complexe. Maître Krief maîtrise parfaitement les rouages de la procédure pénale et sait défendre ses clients avec finesse et efficacité.",
    author: "Client, Paris",
  },
];

export default function Temoignages() {
  return (
    <section className="stone-surface text-[color:var(--navy)]">
      <div className="section-shell section-pad">
        <Reveal className="max-w-3xl">
          <p className="surtitle">Témoignages</p>
          <h2 className="mt-6 heading-section-light">Ce que disent nos clients</h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <Reveal key={item.author} delayMs={index * 70}>
              <article className="h-full border border-[color:var(--border-light)] bg-[rgba(255,255,255,0.58)] p-8 transition-all duration-300 ease-in-out hover:bg-[rgba(255,255,255,0.72)]">
                <div className="border-l border-[color:var(--gold)]/75 pl-5">
                  <p className="body-light">{item.quote}</p>
                  <p className="mt-5 text-[12px] uppercase tracking-[0.12em] text-[color:rgba(5,10,25,0.66)]">
                    {item.author}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
