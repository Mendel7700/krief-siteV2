import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="dark-panel">
      <div className="section-shell section-pad">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <p className="surtitle">Contact</p>
            <h2 className="mt-6 heading-section-dark">Prendre contact avec le cabinet</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[color:var(--text-soft)]">
              Premier échange confidentiel — Réponse rapide
            </p>

            <form className="mt-10 grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="full-name"
                    className="mb-2 block text-[11px] uppercase tracking-[0.12em] text-[color:var(--gold)]"
                  >
                    Prénom / Nom
                  </label>
                  <input
                    id="full-name"
                    name="full-name"
                    type="text"
                    aria-label="Prénom et nom"
                    className="w-full border border-[color:var(--border-dark)] bg-transparent px-4 py-3 text-[15px] text-[color:var(--ivory)] outline-none transition-colors duration-300 ease-in-out focus:border-[color:var(--gold)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-[11px] uppercase tracking-[0.12em] text-[color:var(--gold)]"
                  >
                    Téléphone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    aria-label="Téléphone"
                    className="w-full border border-[color:var(--border-dark)] bg-transparent px-4 py-3 text-[15px] text-[color:var(--ivory)] outline-none transition-colors duration-300 ease-in-out focus:border-[color:var(--gold)]"
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[11px] uppercase tracking-[0.12em] text-[color:var(--gold)]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    aria-label="Email"
                    className="w-full border border-[color:var(--border-dark)] bg-transparent px-4 py-3 text-[15px] text-[color:var(--ivory)] outline-none transition-colors duration-300 ease-in-out focus:border-[color:var(--gold)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-[11px] uppercase tracking-[0.12em] text-[color:var(--gold)]"
                  >
                    Objet
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    aria-label="Objet de la demande"
                    className="w-full border border-[color:var(--border-dark)] bg-[color:var(--navy)] px-4 py-3 text-[15px] text-[color:var(--ivory)] outline-none transition-colors duration-300 ease-in-out focus:border-[color:var(--gold)]"
                  >
                    <option>Garde à vue</option>
                    <option>Convocation</option>
                    <option>Comparution immédiate</option>
                    <option>Autre</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-[11px] uppercase tracking-[0.12em] text-[color:var(--gold)]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  aria-label="Message"
                  className="w-full border border-[color:var(--border-dark)] bg-transparent px-4 py-3 text-[15px] text-[color:var(--ivory)] outline-none transition-colors duration-300 ease-in-out focus:border-[color:var(--gold)]"
                />
              </div>

              <label className="flex items-start gap-3 text-[13px] leading-[1.7] text-[color:var(--text-soft)]">
                <input type="checkbox" className="mt-1" aria-label="Consentement données personnelles" />
                <span>
                  J&apos;accepte que mes données soient utilisées pour traiter ma demande, conformément à la
                  politique de confidentialité.
                </span>
              </label>

              <button type="submit" className="legal-button-primary w-full md:w-auto" aria-label="Envoyer ma demande">
                Envoyer ma demande
              </button>

              <p className="text-[13px] leading-[1.8] text-[color:var(--text-muted)]">
                Vos informations sont strictement confidentielles et ne sont jamais partagées.
              </p>
            </form>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="border border-[color:var(--border-dark)] bg-[rgba(255,255,255,0.025)] p-8">
              <p className="text-[34px] leading-[1.1] text-[color:var(--gold-bright)] md:text-[40px]">
                <a href="tel:0652424378" aria-label="Appeler le cabinet">
                  06.52.42.43.78
                </a>
              </p>
              <div className="mt-8 space-y-5 text-[15px] leading-[1.85] text-[color:var(--text-soft)]">
                <p>
                  Email{" "}
                  <a href="mailto:acher.krief@gmail.com" className="underline underline-offset-4">
                    acher.krief@gmail.com
                  </a>
                </p>
                <p>Adresse 48 rue du Général Foy, 75008 Paris</p>
                <p>Horaires Lundi–Vendredi, 9h–19h | Urgences : disponible hors horaires</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Contact confidentiel", "Réponse sous 24h", "Premier échange sans engagement"].map((item) => (
                  <span
                    key={item}
                    className="border border-[color:var(--border-dark)] px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-[color:var(--text-soft)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
