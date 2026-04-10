import Reveal from "./Reveal";

export default function LocalSeoSection() {
  return (
    <section className="bg-[var(--ivory)] text-[color:var(--navy)]">
      <div className="section-shell section-pad">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.88fr] lg:gap-16">
          <Reveal>
            <p className="surtitle">Ancrage local</p>
            <h2 className="mt-6 heading-section-light">Votre avocat pénal à Paris 8</h2>
            <div className="mt-8 space-y-6">
              <p className="body-light">
                Cabinet Krief est situé au 48 rue du Général Foy, dans le 8e arrondissement de Paris,
                à proximité immédiate des principaux tribunaux parisiens. Maître Acher Krief intervient
                régulièrement devant le tribunal correctionnel de Paris, la cour d'appel de Paris et
                dans les commissariats et locaux de garde à vue de la capitale.
              </p>
              <p className="body-light">
                Cette implantation au cœur de Paris 8 permet une réactivité maximale pour les situations
                d'urgence pénale. Que vous soyez à Paris intra-muros ou en Île-de-France, Cabinet Krief
                est en mesure d'intervenir rapidement pour vous assister et défendre vos droits.
              </p>
              <p className="body-light">
                Chaque dossier est traité avec la même rigueur, qu'il s'agisse d'une simple audition ou
                d'une affaire complexe nécessitant plusieurs mois d'accompagnement.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="bg-[color:var(--navy)] p-8 text-[color:var(--ivory)]">
              <div className="space-y-5">
                <p className="text-[15px] leading-[1.8]">
                  <span className="text-[color:var(--gold)]">📍</span> 48 rue du Général Foy, 75008 Paris
                </p>
                <p className="text-[15px] leading-[1.8]">
                  <span className="text-[color:var(--gold)]">📞</span>{" "}
                  <a href="tel:0652424378" className="underline underline-offset-4">
                    06.52.42.43.78
                  </a>
                </p>
                <p className="text-[15px] leading-[1.8]">
                  <span className="text-[color:var(--gold)]">✉️</span>{" "}
                  <a href="mailto:acher.krief@gmail.com" className="underline underline-offset-4">
                    acher.krief@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
