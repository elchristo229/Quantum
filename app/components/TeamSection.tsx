import Image from 'next/image'
import Link from 'next/link'

const teamMembers = [
  {
    name: 'Walter White',
    role: 'Directeur Général (CEO)',
    image:
      'https://lh3.googleusercontent.com/aida/AP1WRLsaQOlM417FW3PXRDtnQclyjLKqcMYi3-PnaBvFTXy1RuxwEj64iEaktvaCQyFn6tEZ2EpR1tnV-PRYHwtqBwlGBgepGTqRXL-dLUhCQezYm6cfo7PSR5_s_4qIoXP2MSzJWBhRfBdSSuRjgxJIwxrN6GtfRwZ0CGzLJCeIpaBkxeGfp3MgpaKBDOaeGnHANrukliMLxTkBsfwfKikMnBwsMO4oPhI0aO3KzvSbmG7rzduu25x7ZxCetcY',
    social: ['linkedin', 'twitter'],
  },
  {
    name: 'Sarah Jhonson',
    role: 'Chef de Produit',
    image:
      'https://lh3.googleusercontent.com/aida/AP1WRLvp16_b18YGEkeDUHaXFZEycjETPjh1vrOlGPvneFX00G23XNdBAkdCbW10XbPJrrgzBOdtBI1zuGw0MAQqaL6TKCRnqxEPUC8tHm7gTtOw-3wcbOxT5dLfkLwa-YSue4iMIGk6iWl9wOt5G0J8Zx2EDvqGdNHVaDkbDeTpMT6akzY7nMmmu3O5Wt_rN-xgXFzaRYz8BYXOQv55vJ2KFx8cpuOGRHuKs_7MKfgw0Ynf0wWT4aiwoXpOghk',
    social: ['linkedin', 'twitter'],
  },
  {
    name: 'William Anderson',
    role: 'Directeur Technique (CTO)',
    image:
      'https://lh3.googleusercontent.com/aida/AP1WRLtcAsA8hy26HcXKvJlRU4jyCVQ_KXgkciIc61Mz8UdkH41_NFDKsMkI0SGbrPeEnEXdz582aHqg9zroLLAU3G4yabthbv4hjaw5E8iONeAR0IAZOOH149uXBWYhuWHyM861opzwis5PgOERjQaQ0-DoI_5_iFjEIUOAd9xIxZ5N1dbfJBkh-9bBlib1nDW1KOkmyKn3Unf10AjCbNHch8j2kJyahZxOXhXXcl_W2b-wsCc8j4UruChcQGo',
    social: ['linkedin'],
  },
  {
    name: 'Amanda Jepson',
    role: 'Expert-Comptable',
    image:
      'https://lh3.googleusercontent.com/aida/AP1WRLvTtcMeoyOwmMV-aOTd4G9NhgoDs2UjSbBgcUDZT4w7cxaLdHuoFml5KN32CuXw-jA3Q8LiCGHN2-4WpzQMh5hkTO8kz4ZuoWsslOnuK3J4tjCIqMy9KLvIwExzkSaeXvCrQX6aMnwiuqpjrgKR1O8oJNOiKFGKOeOre5pzUw6ksaTQNorAtNbZFtiKaJVQeLvZcUOXQIZxl51qaa6wr3TriaFwcdVnZD7TWAezh5xAd0ZY6zUZFgoDGA',
    social: ['linkedin'],
  },
]

export default function TeamSection() {
  return (
    <section className="py-24 bg-surface-container" id="team">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary uppercase font-heading inline-block border-b-2 border-secondary pb-2">
            Notre Équipe Dirigeante
          </h2>
          <p className="mt-4 text-gray-500">Des experts reconnus pour piloter votre stratégie</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center group hover:-translate-y-2 transition-all border border-gray-50"
            >
              <Image
                src={member.image}
                alt={member.name}
                width={128}
                height={128}
                className="w-32 h-32 rounded-full object-cover shadow-lg mb-6 border-4 border-surface"
              />
              <h4 className="text-xl font-bold text-primary font-heading">{member.name}</h4>
              <p className="text-secondary font-medium mb-4">{member.role}</p>
              <div className="flex space-x-3 text-gray-400">
                {member.social.includes('linkedin') && (
                  <Link href="#" className="hover:text-secondary transition-colors">
                    <i className="fab fa-linkedin-in"></i>
                  </Link>
                )}
                {member.social.includes('twitter') && (
                  <Link href="#" className="hover:text-secondary transition-colors">
                    <i className="fab fa-twitter"></i>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}