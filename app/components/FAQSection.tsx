'use client'

import { useState } from 'react'

const faqs = [
  {
    question: 'Comment Quantum sécurise mes actifs numériques ?',
    answer:
      'Nous utilisons une technologie de garde à froid (cold storage) combinée à un chiffrement multi-signatures et des audits de sécurité trimestriels par des tiers indépendants.',
  },
  {
    question: 'Quels sont les frais de gestion pratiqués ?',
    answer:
      'Nos frais varient en fonction de l\'offre choisie et du volume d\'actifs sous gestion. Nous pratiquons une politique de frais transparents, sans frais cachés à l\'entrée ou à la sortie.',
  },
  {
    question: 'Puis-je retirer mes fonds à tout moment ?',
    answer:
      'Oui, pour la majorité de nos solutions de gestion liquide. Certains produits structurés ou investissements à long terme peuvent comporter des périodes d\'engagement spécifiques.',
  },
  {
    question: 'Accompagnez-vous les entreprises dans leur trésorerie crypto ?',
    answer:
      'Absolument. Notre département Institutionnel aide les entreprises à intégrer les actifs numériques dans leur bilan de manière sécurisée et conforme.',
  },
]

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section className="py-24 bg-surface" id="faq">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary uppercase font-heading inline-block border-b-2 border-secondary pb-2">
            Foire Aux Questions
          </h2>
          <p className="mt-4 text-gray-500">Réponses aux questions les plus fréquentes sur nos services</p>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white border border-gray-100 rounded-lg overflow-hidden transition-all ${
                activeIndex === index ? 'accordion-active' : ''
              }`}
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left font-medium text-primary hover:text-secondary"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                <span>{faq.question}</span>
                <i
                  className={`fas fa-chevron-down transition-transform ${
                    activeIndex === index ? 'rotate-180' : ''
                  }`}
                ></i>
              </button>
              <div className="accordion-content px-6 pb-6 text-gray-500">{faq.answer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}