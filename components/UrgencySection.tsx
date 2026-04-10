import Reveal from "./Reveal";

export default function UrgencySection() {
  return (
    <section className="bg-[color:var(--dark)]">
      <div className="section-shell section-pad">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="surtitle">Urgence</p>
          <h2 className="mt-6 heading-section-dark">En matière pénale, les premières heures sont décisives.</h2>
          <p className="mt-8 body-dark">
            Une garde à vue mal gérée, une audition sans préparation, une comparution immédiate sans
            avocat compétent : ces erreurs peuvent avoir des conséquences définitives sur l'issue d'une
            procédure pénale. Ne laissez pas le temps travailler contre vous. Contactez Maître Krief dès
            maintenant pour une première évaluation confidentielle de votre situation.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-col items-center gap-5 md:flex-row md:justify-center" delayMs={100}>
          <a
            href="tel:0652424378"
            className="legal-button-primary px-10 py-5"
            aria-label="Appeler maintenant le 06.52.42.43.78"
          >
            Appeler maintenant — 06.52.42.43.78
          </a>
          <a href="#contact" className="text-link-dark underline" aria-label="Demander un rappel">
            Demander un rappel
          </a>
        </Reveal>
      </div>
    </section>
  );
}
