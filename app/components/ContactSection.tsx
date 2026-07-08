import Link from 'next/link'
import Image from 'next/image'

export default function ContactSection() {
  return (
    <section className="py-24 bg-surface" id="contact">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary uppercase font-heading inline-block border-b-2 border-secondary pb-2">
            Contactez-nous
          </h2>
          <p className="mt-4 text-gray-500">Prenez contact avec nos bureaux pour une consultation personnalisée</p>
        </div>
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 bg-white p-8 shadow-md rounded-lg border-t-4 border-secondary space-y-10">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-full flex items-center justify-center text-xl shrink-0">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary mb-1 font-heading">Adresse</h4>
                <p className="text-gray-500 text-sm">Agla,les Pylônes, Cotonou, Bénin</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-full flex items-center justify-center text-xl shrink-0">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary mb-1 font-heading">Email</h4>
                <p className="text-gray-500 text-sm">info@quantumafrique.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-full flex items-center justify-center text-xl shrink-0">
                <i className="fas fa-phone"></i>
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary mb-1 font-heading">Téléphone</h4>
                <p className="text-gray-500 text-sm">+229 51 36 36 36</p>
              </div>
            </div>
            <div className="h-64 rounded-lg overflow-hidden border border-gray-100">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOmkh7f2Paz4DLcoUpWvKji5A4nc1ipnDrXlyKnKwcLP_N0aylsNxVfBq3Dkdy3RKAqqtcoPO6UmFmUyoV3AdFL4Pd1ts4LJe4y_s6i1RPavAdphqWK6jYufydErebVv-sTZBOFQOaKBK6F_DIHg5DcJ0x2w56Jgro1wUIWfIYcJl00_aPhJu7w1XtL5ArFgKSstSv5Ln3Z7lyz5DAPWi_Xuip_3sQBqexaoM98F6vlUxB_QyocACx"
                alt="Plan de localisation"
                width={400}
                height={256}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-white p-8 shadow-md rounded-lg border-t-4 border-secondary">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Votre Nom</label>
                  <input
                    type="text"
                    placeholder="Ex: Gille Christ"
                    className="w-full border-gray-200 rounded p-3 focus:ring-secondary focus:border-secondary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Votre Email</label>
                  <input
                    type="email"
                    placeholder="Ex: gille@mail.fr"
                    className="w-full border-gray-200 rounded p-3 focus:ring-secondary focus:border-secondary"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                <input
                  type="text"
                  placeholder="Ex: Demande de gestion privée"
                  className="w-full border-gray-200 rounded p-3 focus:ring-secondary focus:border-secondary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  placeholder="Comment pouvons-nous vous aider ?"
                  rows={6}
                  className="w-full border-gray-200 rounded p-3 focus:ring-secondary focus:border-secondary"
                ></textarea>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-secondary text-white px-10 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-md btn-hover"
                >
                  Envoyer le Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}