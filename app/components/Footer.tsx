import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white pt-20 border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-6 pb-12">
        <div className="grid md:grid-cols-4 gap-12 text-center md:text-left">
          {/* Company Info */}
          <div className="space-y-6 flex flex-col items-center md:items-start">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0tCkCp9wJYNbb6zk3ZvHJrj8Lh1HRkEgpNz7A_48XeP26nk7xfOxrS5Jvc1AJVETzSsh0tjF_VH-efyf22yz9ouJSCpR8qnym4XrdTiGjyMQWD7TN_a1rfm8EuQvSVcMYQA_YjX4x21pKfKCkvv5jkulcwT4T6CiELur1Xmb5WLhx3SqH3f7647X3qH_DmFpuWjAHqDV4EjwPUrHJgAqOo4sJeNpXv8clj38p4Co3N0VkNoB4u2YWT6LolKS8LpJEwQ"
              alt="Quantum TECHNOLOGY"
              width={120}
              height={40}
              className="h-10 w-auto mb-6"
            />
            <p className="text-sm text-gray-500 leading-relaxed">
              les Pylônes, Immeuble HOUEDAN Symphorien, C/3466
              <br />
              Cotonou, Bénin
              <br />
              <br />
              <strong className="text-primary">Téléphone:</strong> +229 51 36 36 36
              <br />
              <strong className="text-primary">Email:</strong> info@quantumafrique.com
            </p>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-lg font-bold text-primary mb-6 font-heading">Liens Utiles</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {['Accueil', 'À Propos', 'Services', 'Mentions Légales'].map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-center md:justify-start hover:text-secondary transition-colors cursor-pointer"
                >
                  <i className="fas fa-chevron-right text-secondary text-[10px] mr-2"></i>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold text-primary mb-6 font-heading">Nos Services</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {['Gestion Privée', 'Asset Custody', 'Conseil Institutionnel', 'Fiscalité'].map(
                (item) => (
                  <li
                    key={item}
                    className="flex items-center justify-center md:justify-start hover:text-secondary transition-colors cursor-pointer"
                  >
                    <i className="fas fa-chevron-right text-secondary text-[10px] mr-2"></i>
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-bold text-primary mb-6 font-heading">Suivez-nous</h4>
            <p className="text-sm text-gray-500 mb-6">Rejoignez notre communauté sur les réseaux sociaux.</p>
            <div className="flex justify-center md:justify-start space-x-3">
              {['twitter', 'facebook-f', 'instagram', 'linkedin-in'].map((social) => (
                <Link
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-primary hover:bg-secondary hover:border-secondary hover:text-white transition-all shadow-sm"
                >
                  <i className={`fab fa-${social}`}></i>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-surface py-8 border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6 text-center text-sm text-gray-500">
          <p>
            © Tous Droits Réservés <strong className="text-primary">Quantum TECHNOLOGY</strong> 2026
          </p>
        </div>
      </div>
    </footer>
  )
}