import { SectionIntro } from "./section-intro";

export function ContactSection() {
  return (
    <section id="contact" className="section-wrap mt-20 md:mt-28">
      <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr]">
        <div className="glass-panel rounded-[30px] bg-[linear-gradient(180deg,rgba(11,25,48,0.98)_0%,rgba(18,52,86,0.94)_100%)] p-7 text-white md:p-8">
          <p className="eyebrow text-[color:var(--gold)]">Contact rapide</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight">Un échange rapide peut tout changer</h2>
          <p className="mt-5 text-base leading-8 text-white/78">
            En cas d'urgence, l'appel téléphonique reste la voie la plus rapide. Le formulaire permet également une prise de contact simple pour être rappelé rapidement.
          </p>

          <div className="mt-8 space-y-5 rounded-[24px] border border-white/12 bg-white/6 p-5">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">Téléphone</p>
              <a href="tel:+33652424378" className="mt-2 block text-3xl font-semibold text-white">
                06 52 42 43 78
              </a>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">Adresse</p>
              <p className="mt-2 text-lg text-white/88">89 avenue de Villiers, 75017 Paris</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">Disponibilité</p>
              <p className="mt-2 text-lg text-white/88">24h/24 pour les urgences pénales</p>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-[30px] p-7 md:p-8">
          <SectionIntro
            eyebrow="Être rappelé"
            title="Décrivez brièvement votre situation"
            description="Laissez vos coordonnées et l'objet de votre demande. Le cabinet revient vers vous rapidement pour un premier échange confidentiel."
          />

          <form action="mailto:acher.krief@gmail.com" method="post" encType="text/plain" className="mt-8 grid gap-5">
            <label className="grid gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
              Nom
              <input
                type="text"
                name="Nom"
                required
                className="rounded-2xl border border-[color:var(--border)] bg-white px-4 py-4 text-base font-normal text-[color:var(--text)] outline-none transition focus:border-[color:var(--gold)]"
                placeholder="Votre nom"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
              Téléphone
              <input
                type="tel"
                name="Telephone"
                required
                className="rounded-2xl border border-[color:var(--border)] bg-white px-4 py-4 text-base font-normal text-[color:var(--text)] outline-none transition focus:border-[color:var(--gold)]"
                placeholder="06 00 00 00 00"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
              Message
              <textarea
                name="Message"
                rows={5}
                required
                className="rounded-2xl border border-[color:var(--border)] bg-white px-4 py-4 text-base font-normal text-[color:var(--text)] outline-none transition focus:border-[color:var(--gold)]"
                placeholder="Expliquez votre situation en quelques lignes."
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-[color:var(--accent-strong)] px-7 py-4 text-base font-semibold text-white transition hover:bg-[color:var(--accent)]"
            >
              Être rappelé rapidement
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
