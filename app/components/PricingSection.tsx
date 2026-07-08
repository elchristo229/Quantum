import Link from 'next/link'

const pricingPlans = [
  {
    name: 'Offre Découverte',
    price: '0€',
    period: '/ mois',
    features: [
      'Accès au portail de base',
      "Suivi d'actifs traditionnels",
      'Newsletter mensuelle',
    ],
    notIncluded: [
      "Gestion d'actifs numériques",
      'Conseiller dédié',
    ],
    cta: 'Commencer Gratuitement',
    ctaLink: '#',
    isPopular: false,
  },
  {
    name: 'Business Premium',
    price: '199€',
    period: '/ mois',
    features: [
      'Tous les avantages Découverte',
      "Gestion d'actifs hybrides",
      'Rapports fiscaux automatisés',
      'Support prioritaire 24/7',
    ],
    notIncluded: ['Gestion de fortune complète'],
    cta: 'Choisir Business',
    ctaLink: '#',
    isPopular: true,
  },
  {
    name: 'Developer / Wealth',
    price: '499€',
    period: '/ mois',
    features: [
      'Accès API institutionnel',
      'Gestion multi-juridiction',
      'Conseiller patrimonial dédié',
      'Ingénierie fiscale complexe',
      'Solutions de garde blanche',
    ],
    notIncluded: [],
    cta: 'Nous Contacter',
    ctaLink: '#',
    isPopular: false,
  },
]

export default function PricingSection() {
  return (
    <section className="py-24 bg-surface" id="pricing">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary uppercase font-heading inline-block border-b-2 border-secondary pb-2">
            Tarification
          </h2>
          <p className="mt-4 text-gray-500">
            Des solutions adaptées à chaque étape de votre croissance patrimoniale
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`p-8 rounded-2xl shadow-md border flex flex-col relative ${
                plan.isPopular
                  ? 'bg-primary border-2 border-secondary scale-105 z-10'
                  : 'bg-white border-gray-100'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-secondary text-white text-[10px] uppercase font-bold px-3 py-1 rounded-bl-lg">
                  Populaire
                </div>
              )}
              <h4
                className={`text-xl font-bold mb-4 ${
                  plan.isPopular ? 'text-white' : 'text-primary'
                }`}
              >
                {plan.name}
              </h4>
              <div className="mb-6">
                <span
                  className={`text-4xl font-bold ${
                    plan.isPopular ? 'text-white' : 'text-primary'
                  }`}
                >
                  {plan.price}
                </span>
                <span className={plan.isPopular ? 'text-white/60' : 'text-gray-400'}>
                  {plan.period}
                </span>
              </div>
              <ul
                className={`space-y-4 mb-8 text-sm grow ${
                  plan.isPopular ? 'text-white/80' : 'text-gray-500'
                }`}
              >
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <i className="fas fa-check text-secondary mr-2"></i>
                    {feature}
                  </li>
                ))}
                {plan.notIncluded.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-center ${
                      plan.isPopular ? 'text-white/40' : 'text-gray-300'
                    }`}
                  >
                    <i className="fas fa-xmark mr-2"></i>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.ctaLink}
                className={`text-center py-3 rounded-full font-bold transition-all ${
                  plan.isPopular
                    ? 'bg-secondary text-white hover:bg-opacity-90 shadow-lg'
                    : 'border-2 border-secondary text-secondary hover:bg-secondary hover:text-white'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}