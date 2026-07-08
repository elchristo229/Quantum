const services = [
  {
    icon: 'fa-chart-line',
    title: 'Gestion Privée',
    description:
      'Stratégies d\'investissement sur mesure adaptées à votre profil de risque et à vos objectifs.',
  },
  {
    icon: 'fa-shield-halved',
    title: 'Asset Custody',
    description:
      'Solutions de garde sécurisées pour les actifs numériques et traditionnels de haute valeur.',
  },
  {
    icon: 'fa-building-columns',
    title: 'Conseil Institutionnel',
    description:
      'Accompagnement des banques et fonds d\'investissement dans leur transformation numérique.',
  },
  {
    icon: 'fa-hand-holding-dollar',
    title: 'Ingénierie Fiscale',
    description:
      'Optimisation de la structure de votre patrimoine pour une efficacité fiscale maximale.',
  },
]

export default function ServicesSection() {
  return (
    <section className="py-24 bg-surface" id="services">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary uppercase font-heading inline-block border-b-2 border-secondary pb-2">
            Nos Services
          </h2>
          <p className="mt-4 text-gray-500">Une expertise complète pour la gestion de votre futur financier</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white p-8 group hover:-translate-y-2 transition-all duration-300 shadow-sm border-b-4 border-transparent hover:border-secondary rounded-lg"
            >
              <div className="text-secondary text-4xl mb-6">
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h4 className="text-xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors">
                {service.title}
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}