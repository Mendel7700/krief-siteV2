import Reveal from "./Reveal";

const items = [
  "Intervention en urgence",
  "Réponse rapide garantie",
  "Défense dès la garde à vue",
  "Cabinet à Paris 8 — 75008",
  "Accompagnement rigoureux et stratégique",
];

export default function TrustBar() {
  return (
    <section className="border-y border-[color:var(--border-light)] bg-[var(--ivory)] text-[color:var(--navy)]">
      <div className="section-shell py-6 md:py-7">
        <Reveal className="grid gap-y-4 md:grid-cols-5 md:gap-0">
          {items.map((item, index) => (
            <div
              key={item}
              className={`flex items-center gap-4 px-2 md:px-4 ${
                index < items.length - 1 ? "md:border-r md:border-[color:rgba(171,140,89,0.22)]" : ""
              }`}
            >
              <span className="h-[6px] w-[6px] rounded-full bg-[color:var(--gold)]" />
              <span className="text-[15px] leading-[1.5] text-[color:var(--text-strong)] md:text-[16px]">
                {item}
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
