import Image from "next/image";
import Reveal from "./Reveal";

const palaisImage =
  "https://commons.wikimedia.org/wiki/Special:FilePath/Palais%20Justice%20Paris.jpg";

export default function CabinetSection() {
  return (
    <section id="cabinet" className="relative overflow-hidden stone-surface text-[color:var(--navy)]">
      <div className="section-shell section-pad relative">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-24">
          <Reveal className="relative z-10">
            <p className="surtitle">Le cabinet</p>
            <h2 className="mt-6 heading-section-light">Maître Acher Krief, avocat en droit pénal à Paris</h2>
            <div className="mt-8 max-w-[46rem] space-y-6">
              <p className="body-light">
                Maître Acher Krief est avocat au barreau de Paris et intervient principalement en
                droit pénal. Son cabinet, situé au 48 rue du Général Foy dans le 8e arrondissement,
                accompagne des particuliers et des familles confrontés à des procédures pénales
                souvent vécues comme brutales et incompréhensibles.
              </p>
              <p className="body-light">
                Son approche repose sur trois principes : la réactivité, la rigueur et l&apos;écoute.
                Dès le premier contact, Maître Krief prend le temps d&apos;analyser votre situation avec
                précision, d&apos;identifier les enjeux réels de votre dossier et de définir une stratégie
                de défense adaptée, qu&apos;il s&apos;agisse d&apos;assister un client en garde à vue, de préparer
                une comparution immédiate ou de conduire une défense sur le long terme.
              </p>
              <p className="body-light">
                Maître Krief accorde une attention particulière à la dimension humaine de chaque
                affaire. Faire face à une procédure pénale, c&apos;est souvent traverser une période
                d&apos;incertitude et d&apos;anxiété intense. Son rôle est de vous protéger juridiquement,
                mais aussi de vous permettre d&apos;avancer avec clarté et sérénité.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="relative">
            <div className="relative min-h-[540px] overflow-hidden border border-[color:var(--border-light)] bg-[rgba(255,255,255,0.44)] md:min-h-[640px]">
              <Image
                src={palaisImage}
                alt="Architecture du palais de justice"
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover object-[center_26%] grayscale"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(243,237,227,0.08)_0%,rgba(243,237,227,0.4)_44%,rgba(243,237,227,0.82)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
                <div className="max-w-[25rem] bg-[rgba(243,237,227,0.6)] px-6 py-5 backdrop-blur-[2px] md:px-8 md:py-6">
                  <blockquote className="font-[family:var(--font-display)] text-[24px] leading-[1.28] text-[color:rgba(5,10,25,0.88)] md:text-[33px]">
                    “La défense pénale efficace commence dès les premières heures.”
                  </blockquote>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
