import Link from 'next/link'

export default function CallToAction() {
  return (
    <section className="cta-bg py-24 text-white">
      <div className="container mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="lg:w-3/4 text-center lg:text-left">
          <h3 className="text-4xl font-bold mb-4 font-heading text-secondary">
            Prêt à Sécuriser Votre Avenir ?
          </h3>
          <p className="text-lg opacity-90 max-w-2xl">
            Rejoignez Quantum TECHNOLOGY dès aujourd'hui et bénéficiez de l'expertise de nos conseillers pour la gestion de votre patrimoine.
          </p>
        </div>
        <div>
          <Link
            href="#contact"
            className="inline-block border-2 border-secondary text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-secondary transition-all shadow-lg btn-hover"
          >
            Appel à l'Action
          </Link>
        </div>
      </div>
    </section>
  )
}