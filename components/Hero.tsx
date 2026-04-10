import Image from "next/image";
import Reveal from "./Reveal";

const palaisImage =
  "https://commons.wikimedia.org/wiki/Special:FilePath/Palais%20Justice%20Paris.jpg";

const trustItems = ["Contact confidentiel", "Réponse rapide", "Intervention en urgence"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--navy)] dark-panel architectural-columns">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 left-0 w-[75%] opacity-[0.68]">
          <Image
            src={palaisImage}
            alt=""
            fill
            sizes="75vw"
            className="object-cover object-[center_26%] grayscale"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,6,13,0.93)_0%,rgba(3,6,13,0.76)_28%,rgba(3,6,13,0.44)_60%,rgba(3,6,13,0.72)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,rgba(3,6,13,0)_0%,rgba(3,6,13,0.86)_100%)]" />
      </div>

      <div className="section-shell relative min-h-screen pt-[128px] md:pt-[148px]">
        <div className="grid min-h-[calc(100vh-128px)] items-center gap-12 py-10 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-0">
          <Reveal className="relative z-10 max-w-[51rem] pb-6 lg:pb-10">
            <div className="inline-flex items-center gap-4 pt-4">
              <p className="surtitle text-[color:var(--gold-bright)]">Cabinet Krief — Droit pénal</p>
            </div>

            <h1 className="mt-9 heading-primary max-w-[11ch]">
              Avocat en droit pénal à Paris — Défense pénale en urgence
            </h1>

            <p className="mt-10 max-w-[43rem] body-dark text-[16px] md:text-[17px]">
              Que vous fassiez l&apos;objet d&apos;une garde à vue, d&apos;une convocation par la police ou
              d&apos;une comparution immédiate, chaque heure compte. Maître Acher Krief, avocat en droit
              pénal à Paris, intervient en urgence pour analyser votre situation, défendre vos droits
              et construire une stratégie adaptée à votre cas. Disponible, rigoureux, discret,
              Cabinet Krief vous accompagne dès la première heure.
            </p>

            <div className="mt-12">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
                Ligne directe du cabinet
              </span>
              <a
                href="tel:0652424378"
                aria-label="Appeler le cabinet au 06.52.42.43.78"
                className="mt-3 block text-[40px] font-medium tracking-[0.05em] text-[color:var(--gold-bright)] md:text-[60px]"
              >
                06.52.42.43.78
              </a>
            </div>

            <div className="mt-11 flex flex-col items-start gap-5 md:flex-row md:items-center">
              <a
                href="tel:0652424378"
                className="legal-button-primary min-w-[318px] px-[44px] py-[19px]"
                aria-label="Parler à un avocat maintenant"
              >
                Parler à un avocat maintenant
              </a>
              <a
                href="#contact"
                className="inline-flex items-center border-b border-[color:var(--gold)]/45 pb-[6px] text-[12px] font-medium uppercase tracking-[0.15em] text-[color:var(--ivory)] transition-colors duration-300 ease-in-out hover:text-[color:var(--gold-bright)]"
                aria-label="Demander un rappel"
              >
                Demander un rappel
              </a>
            </div>

            <div className="mt-11 flex flex-wrap gap-x-6 gap-y-3 border-t border-[color:var(--border-dark)] pt-6">
              {trustItems.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-3 text-[12px] tracking-[0.05em] text-[color:var(--text-soft)]"
                >
                  <span className="h-[5px] w-[5px] rounded-full bg-[color:var(--gold)]" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="relative flex items-end justify-end lg:justify-center" delayMs={120}>
            <div className="relative h-[600px] w-full max-w-[640px] md:h-[740px] lg:h-[830px]">
              <div className="absolute inset-y-[10%] left-[1%] w-[60%] overflow-hidden opacity-[0.3]">
                <Image
                  src={palaisImage}
                  alt=""
                  fill
                  sizes="22vw"
                  className="object-cover object-[center_34%] grayscale"
                />
                <div className="absolute inset-0 bg-[rgba(5,10,25,0.5)]" />
              </div>

              <div className="absolute inset-y-0 right-0 w-[79%] overflow-hidden shadow-[0_42px_92px_rgba(0,0,0,0.22)]">
                <Image
                  src="/photo.png"
                  alt="Portrait de Maître Acher Krief, avocat en droit pénal à Paris"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[center_13%]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,25,0.03)_0%,rgba(5,10,25,0.14)_100%)] mix-blend-multiply" />
              </div>

              <div className="absolute bottom-0 right-0 w-[79%] bg-[linear-gradient(180deg,rgba(5,10,25,0)_0%,rgba(5,10,25,0.8)_100%)] px-6 pb-5 pt-14">
                <p className="text-[12px] italic tracking-[0.04em] text-[color:var(--text-soft)]">
                  Maître Acher Krief, avocat en droit pénal à Paris
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
