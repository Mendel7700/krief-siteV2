"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const items = [
  {
    question: "Pourquoi contacter un avocat dès la garde à vue ?",
    answer:
      "La garde à vue est une phase critique où vos déclarations peuvent influencer durablement la suite de la procédure. Un avocat présent dès cette étape peut limiter les risques, vous conseiller sur ce qu'il est opportun de dire ou de ne pas dire, et veiller au respect de vos droits fondamentaux.",
  },
  {
    question: "Que faire en cas de convocation par la police ?",
    answer:
      "Ne pas y répondre sans avoir consulté un avocat. La convocation indique que vous êtes potentiellement mis en cause dans une affaire. Maître Krief analysera le motif de la convocation et préparera avec vous votre audition pour éviter toute déclaration préjudiciable.",
  },
  {
    question: "Un avocat pénal peut-il intervenir en urgence à Paris ?",
    answer:
      "Oui. Cabinet Krief est disponible pour des interventions en urgence à Paris et en Île-de-France, notamment lors de gardes à vue, de comparutions immédiates ou de situations nécessitant une réponse juridique rapide.",
  },
  {
    question: "Comment choisir un bon avocat pénal ?",
    answer:
      "Choisissez un avocat intervenant principalement en droit pénal, disponible, clair dans sa communication et capable de définir une stratégie adaptée à votre situation spécifique. L'expérience des procédures d'urgence est un critère déterminant.",
  },
  {
    question: "À quel moment préparer sa défense ?",
    answer:
      "Le plus tôt possible. Idéalement dès la convocation ou le placement en garde à vue. Plus la défense est préparée tôt, plus elle est solide. Attendre l'audience est souvent une erreur stratégique.",
  },
  {
    question: "Intervenez-vous à Paris et en Île-de-France ?",
    answer:
      "Oui. Le cabinet, situé au 48 rue du Général Foy dans le 8e arrondissement de Paris, intervient sur l'ensemble du ressort parisien et en Île-de-France selon les besoins du dossier.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="dark-panel">
      <div className="section-shell section-pad">
        <Reveal className="mx-auto max-w-[920px]">
          <p className="surtitle">Questions fréquentes</p>
          <h2 className="mt-6 heading-section-dark">Questions fréquentes</h2>
        </Reveal>

        <div className="mx-auto mt-12 max-w-[920px]">
          {items.map((item, index) => {
            const isOpen = index === openIndex;
            return (
              <Reveal key={item.question} delayMs={index * 50}>
                <div className="border-b border-[color:var(--border-dark)] py-5">
                  <button
                    type="button"
                    aria-label={`Afficher la réponse à la question ${item.question}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-start justify-between gap-6 text-left"
                  >
                    <span className="text-[16px] font-medium text-[color:var(--ivory)]">
                      {item.question}
                    </span>
                    <span className="text-[color:var(--gold-bright)] transition-transform duration-300 ease-in-out">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen ? <p className="mt-4 max-w-[720px] body-dark">{item.answer}</p> : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
