import Image from "next/image";
import { SectionIntro } from "./section-intro";

const authorityPoints = [
  "Lecture rapide des enjeux procéduraux et humains du dossier.",
  "Stratégie de défense construite avec exigence et sens du tempo judiciaire.",
  "Présence active aux côtés du client dans les moments décisifs.",
];

export function AboutSection() {
  return (
    <section className="section-wrap mt-24 md:mt-32">
      <div className="grid gap-px overflow-hidden border border-[color:var(--line)] bg-[color:var(--line)] lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative overflow-hidden bg-[color:var(--navy)] px-8 py-10 text-white md:px-12 md:py-12">
          <div className="absolute inset-0">
            <Image
              src="/palais-justice.svg"
              alt="Architecture judiciaire en fond"
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover object-center opacity-[0.16]"
            />
          </div>

          <div className="relative">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--gold)]">Le cabinet</p>
            <h3 className="mt-6 text-4xl font-semibold leading-[1.02] md:text-5xl">Maître Krief</h3>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/76">
              Une défense rigoureuse, structurée et immédiatement mobilisable pour les dossiers qui exigent autorité, précision et réactivité.
            </p>
          </div>
        </div>

        <div className="bg-[color:var(--paper)] px-8 py-10 md:px-12 md:py-12">
          <SectionIntro
            eyebrow="Expérience, stratégie, défense"
            title="Une autorité calme, pensée pour les décisions qui engagent immédiatement votre situation"
            description="Le cabinet accompagne des personnes confrontées à une procédure, une convocation ou une audience qui appellent une défense sérieuse dès les premiers instants. Chaque dossier est traité avec maîtrise, sens de la mesure et précision stratégique."
          />

          <div className="mt-10 grid gap-5">
            {authorityPoints.map((point, index) => (
              <div key={point} className="flex gap-5 border-t border-[color:var(--line)] pt-5 first:border-t-0 first:pt-0">
                <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--gold)]">
                  0{index + 1}
                </div>
                <p className="max-w-2xl text-lg leading-8 text-[color:var(--ink)]">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
