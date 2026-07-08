import Image from 'next/image'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="bg-primary pt-20 pb-20 md:pt-32 md:pb-32 text-white overflow-hidden" id="home">
      <div className="container mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2 space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight font-heading">
            Des Solutions Patrimoniales d'Excellence
          </h1>
          <p className="text-xl text-white/70">
            Quantum TECHNOLOGY accompagne les institutions et les particuliers dans la sécurisation et la croissance de leurs actifs numériques et traditionnels.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#about"
              className="bg-secondary px-8 py-3 rounded-full text-lg font-medium hover:bg-opacity-90 transition-all shadow-lg btn-hover"
            >
              Commencer
            </Link>
            <Link href="#" className="flex items-center space-x-2 text-lg font-medium hover:text-secondary transition-colors">
              <span className="flex items-center justify-center w-10 h-10 border-2 border-white rounded-full hover:border-secondary transition-colors">
                <i className="fas fa-play text-sm"></i>
              </span>
              <span>Voir la Vidéo</span>
            </Link>
          </div>
        </div>
        <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center relative">
          <Image
            src="https://lh3.googleusercontent.com/aida/AP1WRLvZZu3BZ-0F0wQ2AwsD7KvAoCCQUBwYpFhoxYZfCF814lUBgtFGtcB5O2_jTxc4SNqSLyI9x2okHim78VU43hLPT4RmcYxf7hAmN4MviDeXOyD6FLsi_olF9aIGH8JR87Fp2pWDBfiNshwJFgOoLyWemIJHqd99wYAz0w0aY8sg21MdPG8fKdHT87ipYBsWkTiBZFIlHya2PecNtBm4n5yMxQWMxHFruqEXKm8GDPjNMLJUCDBjqQJT0TI"
            alt="Bâtiment Institutionnel Quantum TECHNOLOGY"
            width={600}
            height={400}
            className="max-w-full h-auto rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}