import Image from 'next/image'
import Link from 'next/link'

export default function AboutSection() {
  return (
    <section className="py-24 bg-surface-container" id="about">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary uppercase font-heading inline-block border-b-2 border-secondary pb-2">
            À Propos de Nous
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-6 text-gray-600">
            <h3 className="text-2xl font-bold text-primary">Un héritage de confiance et d'innovation</h3>
            <p>
              Chez Quantum TECHNOLOGY, nous fusionnons l'expertise financière traditionnelle avec les technologies de pointe pour offrir une gestion d'actifs sans précédent.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <i className="fas fa-check-double text-secondary mr-3 mt-1"></i>
                Gestion de portefeuille personnalisée et diversifiée.
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-double text-secondary mr-3 mt-1"></i>
                Intégrité absolue et transparence institutionnelle.
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-double text-secondary mr-3 mt-1"></i>
                Solutions de garde hautement sécurisées pour actifs numériques.
              </li>
            </ul>
            <Link
              href="#"
              className="inline-block border-2 border-secondary text-secondary px-8 py-3 rounded font-medium hover:bg-secondary hover:text-white transition-all btn-hover"
            >
              En Savoir Plus <i className="fas fa-arrow-right ml-2"></i>
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <Image
              src="https://lh3.googleusercontent.com/aida/AP1WRLsnMTMmiBHrVQi-YM_vAh7jzTmMC8VpvmPuz8EEHg-nGYgkMGL9e57MRAIyE6MZ-HoaqJEgnodGdclR8WqOuSerfDj7jLb-AMfdBzBHk_carcSsRgy-D5m5fH598X1wskPKIwJipK04sD5bnInbdvdUXk4HyGuyQyLC23LN5ADghJsg9fzl73xQXNagd4hgF2L4EnFGuG8K4Rz-glL1lnGj7QGdtc4FPgBRY-Eo-Zq71xWaVB9k4vPkQQ"
              alt="Équipe Quantum TECHNOLOGY en salle de conseil"
              width={600}
              height={400}
              className="w-full h-auto rounded-xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}