import { SectionIntro } from "./section-intro";

const testimonials = [
  {
    name: "Client en urgence pénale",
    text: "J'ai obtenu une réponse très rapide, avec des explications claires dès le premier appel. Cela m'a immédiatement rassuré.",
  },
  {
    name: "Cliente en droit de la famille",
    text: "Le cabinet a su rester ferme, disponible et très précis pendant une période particulièrement difficile.",
  },
  {
    name: "Salarié accompagné",
    text: "Une approche sérieuse, directe et structurée. Je me suis senti défendu dès les premiers échanges.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-wrap mt-20 md:mt-28">
      <SectionIntro
        eyebrow="Avis clients"
        title="Une relation de confiance, sobre et efficace"
        description="Des retours qui mettent en avant la disponibilité du cabinet, la qualité de l'écoute et la clarté des conseils apportés dans les moments sensibles."
        align="center"
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="glass-panel rounded-[26px] p-6">
            <p className="text-4xl leading-none text-[color:var(--gold)]">"</p>
            <p className="mt-4 text-base leading-8 text-[color:var(--muted)]">{testimonial.text}</p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">
              {testimonial.name}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
