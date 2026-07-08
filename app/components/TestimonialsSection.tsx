'use client'

import Image from 'next/image'

const testimonials = [
  {
    quote:
      "Quantum TECHNOLOGY a transformé notre approche de la garde d'actifs numériques avec une sécurité inégalée.",
    author: 'Jean Dupont',
    role: 'CEO, Finance Invest',
    rating: 5,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDVRteTtaiWjgVjn2aEo_8vtH_p35U-AxpdR9EM6CfAkgY7Ve0o8d3j7QdOyt7t-GKBf6qLwfmCi471bo3pSCTX9bDQgYYfrGpOrYDgJPZnZ0F6PUQEvsduemAplphwInfWE2iv0XzKg7tW-PGckAb7myMuZY43bwFvo5Dk-0_uGuAcpjiqDqryA0AMfiHwZcDx_cJiE1AU64D8S1pb0g2BbBbEj9faUz1btIgM5fOgoLxi2lSxjDI4',
  },
  {
    quote:
      "Un service client d'exception. Mon conseiller est toujours disponible pour optimiser ma stratégie fiscale.",
    author: 'Marie Laurent',
    role: 'Investisseur Privé',
    rating: 5,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuANIl3Ly8jM5rx9snjjkirYC2yUy7kUT79OWsfEiRRnfUE9Hdmx4PxHN-oaO25GWHoMUai94GxMx_KznEqX5v2WPwM-5ZQrwI-1PQkX-s5UY_xrNo7D3eiW6N8iPICQbJ0aCTX0YyJiCAr2Pbm5TdCQ8jRbd7GlW5DOafzZ5kdqDgVAl4CaJIW4Q0WJoqnNmGw_S_1ywHu9i_oFbVj133Zi7ODNVJlpY_5gBXfcRPENyHRE0rT0ClHw',
  },
  {
    quote:
      'La plateforme web est intuitive et les rapports sont d\'une clarté exemplaire pour nos audits.',
    author: 'Robert Morel',
    role: 'Directeur Financier, TechCorp',
    rating: 4.5,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBUltp1jp_VJ95RfasjGLlExJuzbQlxHLSfjYzpGe9ccaCpkWmZbBvyUU6xKleyn2aFG3wtLmEnZbGb85-YXIO7ujn_gEOFPVv93xLRDPVcMNgtIfGG3A226P_WWE91VXlwH2wIACG1kXYv573JsuI-iwzl2T8vPLSwiK_vrTaahFjYPFEgzW4ic2hW2cVK-4bDOKQkkEhAYVi4KjZGNu80ljOhi2l6hkVDm5QXC5ZfwKFZtKOhMUpb',
  },
  {
    quote:
      'Leur expertise en ingénierie fiscale nous a permis de sécuriser notre transmission de patrimoine.',
    author: 'Sophie Bernard',
    role: 'Family Office Manager',
    rating: 5,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBRhDApMcs95k2w0xWK4-g0GrE88GWIMnUXYSqtRchYuUnSXroOLF_9S7h0m2jHc7dulV5_eW8GCbrhN04cvpCuQ4lJhYozLE_KglPNq157x7swNuPIChwKzdkcn0qXYoHb5m_KdWBYMZIHron4g4EbrpAnC7wqWWvGE8iYB1KMkUOCTPu6e1rPTb1MYanvv2zEnDXg8ozHYGlWojdU_9C41b3neWYgmOnmNO5CtcAoI6P2UqgVnxGC',
  },
  {
    quote: 'Une vision futuriste de la banque. Quantum est résolument en avance sur son temps.',
    author: 'Luc Simon',
    role: 'Entrepreneur',
    rating: 5,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAstz6O0PfcYQG7xKIkJ4I5l_z6h_tdxvPQ0iQ47Mogp7hKZl3YeNTTdTZbbw8t9IfVL4W9Fp95JOOr9M-Gt54hBNopKRmL0ZE7wtkqfJm9KBecv-vtWzBYff6i51a05X-oxcQzWwHteq6Cecz4a4y3gJMKujBo_FQb073new4pccPNStXty47Bidy0aTLgvi0w-cStxeUaf3I4iVoEbDP5GC21BM5PCcOKooD0u4VI5B8iroiQs17y',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-surface-container overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary uppercase font-heading inline-block border-b-2 border-secondary pb-2">
            Témoignages
          </h2>
          <p className="mt-4 text-gray-500">Ce que nos clients institutionnels et privés disent de nous</p>
        </div>
        <div className="flex space-x-8 animate-carousel hover:animation-pause">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="min-w-[350px] bg-white p-8 rounded-xl shadow-sm border border-gray-50"
            >
              <div className="flex text-secondary mb-4">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className={`fas fa-star ${i + 1 <= Math.floor(testimonial.rating) ? '' : 'text-gray-300'}`}
                  ></i>
                ))}
                {!Number.isInteger(testimonial.rating) && (
                  <i className="fas fa-star-half-alt"></i>
                )}
              </div>
              <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <Image
                  src={testimonial.image}
                  alt={testimonial.author}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h5 className="font-bold text-primary">{testimonial.author}</h5>
                  <p className="text-xs text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}