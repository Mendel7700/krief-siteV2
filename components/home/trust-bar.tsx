const trustItems = [
  {
    label: "Barreau de Paris",
    value: "Inscrite et engagée",
  },
  {
    label: "Disponible 24h/24",
    value: "Urgences pénales traitées en priorité",
  },
  {
    label: "Réponse rapide",
    value: "Premier retour en moins de 10 minutes",
  },
];

export function TrustBar() {
  return (
    <section className="section-wrap mt-8 md:mt-10">
      <div className="grid gap-px border-y border-[color:var(--line)] bg-[color:var(--line)] md:grid-cols-3">
        {trustItems.map((item) => (
          <div key={item.label} className="bg-[color:var(--paper)] px-6 py-6 md:px-8 md:py-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--gold)]">{item.label}</p>
            <p className="mt-3 text-lg leading-8 text-[color:var(--ink)]">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
