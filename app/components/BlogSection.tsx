import Image from 'next/image'
import Link from 'next/link'

const blogPosts = [
  {
    title: "L'essor des fonds indiciels crypto",
    category: 'Marché',
    date: '12 Mai 2024',
    excerpt:
      "Analyse profonde de l'impact des ETF spot sur la volatilité globale du marché des actifs numériques...",
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNzrMC8HuBKlx5UkxxJrL4UovIm_0gw3_viKFHfnVsUO0z8koWQg6OyyatJhWl7L_RHb4Wzv0ZoNJe3I55qXdmxaW6mVCwVNePj2OUQUacprCds1HraBU1MwXhCJKQ9VpN40zndv3G96MqBZsUPM9KnPb7iiLpwppbvS54OiwGsqu4SszMcQoANE6gj8rXa6HLqwTpDytMxywH1nFj6UYouHycDcFFt4PaW8SNDfzgCwrxODeOnUDh',
  },
  {
    title: 'Réforme fiscale 2024 : ce qui change',
    category: 'Fiscalité',
    date: '08 Mai 2024',
    excerpt:
      'Comment les nouvelles directives européennes impactent la détention d\'actifs transfrontaliers...',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA-rJvHPh3sBFi1jsWCXYBfUqUxW0R0uukcyY753kvXmHpDB12VqIRHO5HniEW-LyDRzB9q_9zdspm68qy19WTuwLMMABYySuIoI6OV4XsPeGcccwTNBs7MQrtclreSgR-LmvK6N_qAUJZ9BUxriwjShylMjoGQQLjmsAyeJOd5vUZiBmO9a4M385jch9pbom0RQ0Oj1URuEh56zEc8nzBw3gJxB3hv3-4uQ4XePKESRvpw7fOzrtTY',
  },
  {
    title: 'Le futur de la garde d\'actifs',
    category: 'Sécurité',
    date: '02 Mai 2024',
    excerpt:
      'Découvrez comment le calcul multipartite (MPC) redéfinit les standards de sécurité institutionnelle...',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDnys9ZAoSOhj7RvfhE70voSjZ8cfYAnBBEIJgkTR_SobZAjHg6lXsvCZv8kCULOS5utS_hFaIMvdUTzugqbeAVo7wdSlbTPTXW_ya-hRP91avC6DU_XBMwTXMEpMwdQqNxYa_F3CfjMsY4VDBq5R2J_3QiUGXDrT-1ie_wYSjdmnH0r8snXru0VSEKXIjdGDuyx3bDKsgICyb7I4WhI7KhUgFJZhdUVZSuvasqPUXhK4wUYlZRGolS',
  },
]

export default function BlogSection() {
  return (
    <section className="py-24 bg-surface-container">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary uppercase font-heading inline-block border-b-2 border-secondary pb-2">
            Dernières Analyses
          </h2>
          <p className="mt-4 text-gray-500">Actualités financières et perspectives de marché par nos experts</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 group"
            >
              <div className="overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={400}
                  height={192}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-6">
                <div className="text-secondary text-xs font-bold uppercase mb-2">
                  {post.category} • {post.date}
                </div>
                <h4 className="text-xl font-bold text-primary mb-3 hover:text-secondary transition-colors cursor-pointer">
                  {post.title}
                </h4>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">{post.excerpt}</p>
                <Link
                  href="#"
                  className="text-primary font-bold text-sm hover:translate-x-2 inline-block transition-transform"
                >
                  Lire l'article <i className="fas fa-arrow-right ml-1"></i>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}