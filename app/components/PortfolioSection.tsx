'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface PortfolioItem {
  id: number
  title: string
  description: string
  category: 'all' | 'app' | 'card' | 'web'
  image: string
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "App d'Investissement v1",
    description: 'Gestion de patrimoine mobile',
    category: 'app',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDP4NAISmNExd3vFdN1pRpbnPKhihrMNtKylYjlMkAOpHaa4Iw4ADoj1w6obmuL4JFCLnXK6skzjQ46hHhoqEenuOt25gmtPqNMm_fXnJ9j_Nan1eWqB6eCxruUUI_LPWarafBvHq4uoBPElJhDqWg6TFTXGG7zYTYw4PiFxTmzaBgod-5TDT2-W8IANx8F9fyrIVqC-W3A2rABz9pzdL4AivI1Fbe8M97PJbKlA9ci5oY6RIGGnrhS',
  },
  {
    id: 2,
    title: 'Portail Client',
    description: 'Plateforme web institutionnelle',
    category: 'web',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAKAs0e0EBkI-sQMQlrqIYw7WWljeBFL929sZeE5osrFk89984bv7D1ml83njwYOpBFgr7ljsDKNWI4_EM-N2UvmRyUbApFJmDnBzqw2T4s2EXnEB4YWfrkIi6AcSMvaF1mLDzcEDzUd7D1nxrim53EhivJYjsDsNz6u9Uj2I8SA15r31tT0eQvCDXL6wunKhMSwcGdLQ0xcbMcKr1-GobXrwDnqgv8XWSfs34jC81jVA6Zt5-_sobB',
  },
  {
    id: 3,
    title: 'Sécurité Bio-métrique',
    description: 'Authentification avancée',
    category: 'app',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAddC7C7n9oQPcLryMP_mcQOSYcnlP5rO4aASqdWFCEM17e8F70qt5Ylfm7hFCVTTy72ewhXJr2Wn5fgvKGZjv4yDAwFgiVykYkhjW12y7-6DiPs-7NGpx5oXeGRpoLL6hpnfsAZ3WBSJkdnyBnYbrp8EnTR3PwKSOksN6BQVWQ5RSKmDFZkViczPjxiZjm3BVXeO-N243qA9FEEHHLP3CkczhEovDr5beuk-TwV7ksOIzGH7SgP-uE',
  },
  {
    id: 4,
    title: 'Carte Quantum Black',
    description: 'Service de conciergerie VIP',
    category: 'card',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuArm7bb6QK3asDesdPLoN8L2HSMbgU6iDbfYpWT5WMXgJoHwYHB78e7RH63aCEt2W4OVE-h1_Nix6c1Tr5YPwyTOWWrJZGnu3t_GmTwXv4NnxAXeKCPwUH6e5lSYdyxM4J9LwfX5Oggc-p67N6vcF_ecKOvnLRCa0tOWbb83mRIl0VrJEiDOBi8gBLRsL0RwpkgWDifafMaFXbt6RGD8P5DFOms1DPc8gpETkwFExd2lorPUvs_EPWo',
  },
  {
    id: 5,
    title: 'Analytics Dashboard',
    description: 'Suivi de performance en temps réel',
    category: 'web',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDyR7bmV39CywvLinbudJ57kgfvLrJ_usP3YbnXO_k9jyGrLDp5B_uq_4bSQvjk29WgBJDObc2Rlm3suO0P37jcP3hDm_i4nphfF8QVFvZF4verx35u4aJNxnxFq4j7ZuRL65vs_MSx90gCbLRJWlrhzIOyiYeup_wMzZU0M78iLDR1qIkB5d3LbwntaMfn90-CEp5JyVmdc2KqrF2GORBUy6IMga5VdFiebKaAobaPEj4XUm4DjO2H',
  },
  {
    id: 6,
    title: 'Crypto Gateway',
    description: "Intégration d'actifs numériques",
    category: 'app',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDe7GczPp5wNi78JSNa_BkBXGImhpImJljBx3G7Roqt-nan5vhxjvWKtgvoU-NASEbIOp1f8RnMK8tCf96BKfZ6WSUSZcgBkgEIWkLQaGprBi3NQURjPGjgQYyVnteKyQBQTjOB2ZkhPV0-DD9LSOqglwpcPnlZK5ibMoFmQ73oDxZTswjDCBP83qLibPP1nBwaqnOGd2c_jT_68eGK3o2hmg22kG5bRnCzhjUwGbs85xW9GfxnpkJ_',
  },
]

const categories = [
  { value: 'all', label: 'Tout' },
  { value: 'app', label: 'Applications' },
  { value: 'card', label: 'Cartes' },
  { value: 'web', label: 'Web' },
]

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'app' | 'card' | 'web'>('all')

  const filteredItems =
    activeCategory === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory)

  return (
    <section className="py-24 bg-surface" id="portfolio">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary uppercase font-heading inline-block border-b-2 border-secondary pb-2">
            Notre Portfolio
          </h2>
          <p className="mt-4 text-gray-500">Découvrez nos projets emblématiques et nos réussites institutionnelles</p>
        </div>

        {/* Filters */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.value}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === category.value
                  ? 'filter-active'
                  : 'bg-gray-100 hover:bg-secondary hover:text-white'
              }`}
              onClick={() => setActiveCategory(category.value as typeof activeCategory)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={400}
                height={256}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center text-white p-6">
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-sm mb-4">{item.description}</p>
                <div className="flex space-x-4">
                  <Link href="#" className="text-white hover:text-secondary text-xl">
                    <i className="fas fa-plus"></i>
                  </Link>
                  <Link href="#" className="text-white hover:text-secondary text-xl">
                    <i className="fas fa-link"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}