import Reveal from "./Reveal";

export default function MediaSection() {
  return (
    <section id="media" className="bg-[color:var(--navy)]">
      <div className="section-shell section-pad">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="surtitle">Interventions médiatiques</p>
          <h2 className="mt-6 heading-section-dark">Maître Krief prend régulièrement la parole dans les médias pour éclairer le public sur les enjeux du droit pénal.</h2>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-[800px]" delayMs={120}>
          <div className="overflow-hidden rounded-[4px] border border-[color:var(--border-dark)] shadow-[0_14px_36px_rgba(0,0,0,0.24)]">
            <div className="aspect-video">
              <iframe
                title="Maître Acher Krief — Intervention médiatique"
                src="https://www.youtube.com/embed/4odfR5m7kaw"
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
          <p className="mt-4 text-center text-[14px] italic text-[color:var(--text-soft)]">
            Maître Acher Krief — Intervention médiatique
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-8 max-w-4xl text-center" delayMs={180}>
          <p className="body-dark">
            La présence médiatique de Maître Krief témoigne de son engagement à vulgariser le droit
            pénal et à défendre une conception exigeante de la justice. Ces interventions publiques
            reflètent sa maîtrise technique, sa clarté d'expression et sa capacité à traiter des sujets
            juridiques sensibles avec pédagogie et mesure.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
