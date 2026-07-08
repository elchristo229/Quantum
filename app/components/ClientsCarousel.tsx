'use client'

import Image from 'next/image'

const partners = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA4aa5DQ5iyDSaHqfEXXX-XntF7egVMBR9avVI-CMiiMkQG8e5fwJY4Bbq9NWF-0-NCaw57ekTHbytJMxlwACo3FklCLxJ1dTG078Joq9VEo1LSmmOOSnV-BP83orwxAYg0uAQFbefaHaOYICKuCk3ZWnx-xjHkO4uG8iYsrYLqRLpfi8weUVMncQArRcAvkPwcBIBsSVzuz8heZNHNhXCR8KCI-RZPtBnmmJPZb5FHf_PzaDuo4v-a',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB1tcO1X8DT19WIfP1_LtUBcuua4wa9BPpoSzNOxlg22epibBFVlHmzfBLeVPvWVYucDPBsQ4hQSE_bCq9zSS6lpuXw19sJ6ry97YbP56xw2LRTGGN9c27pXxFYIAT3tmSMN6--UiiS-leFjdCg6zsJfZsv-b2Bcn5p1EmZKmAhTMmpHxAivs_j8hGWwVRPoZUAQUps_CAEa6xhlb3pvJRcQjNhnW7ngv2ku21ON-DUnu7JWzJD-zwI',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDw33aFsLM7b25ef7lDbwSIMnnt1SOmZIBEZKCs_Eqx39PNfqm9UOO_CLgl_MH7gxpZI0INpRhLJ_YRsra5zeqfWLJQE_iPKcx7liN_QTUzPJHaD1SgSd0Tmg3iwGXSxwhWEeerCgh_Nc8jt1o1YrxPwVl4Y8HgH1oxxynGdlISVWIqsV53Eh11TPejStdrdiQSVxvUbfC1v2nYmLHd8rggdIsr3rX1wORvLjLH4HK94fp3hKARzbN4',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCQle24bkQxTtqvgygYDbq2Slhclb-ReiTufyWGpM4eNIdiXtXdE_DYHcRlKQUT8y6LZk8ctt-y1r2tT820Q7ow4Kv0uxl6ka14Va2M688y-YRlmW7v6L1MAT7cc3RGBaPNRbIYI5G5L19qga4oUWJKDYpqAacDypgGloigKiAUwvZI8canWNqO3jv-E-3JmE1B0l23uTpOZgqR944an-wh4Pr-YX4m_PqkgUEo3SiyAzCxI2WvxUpT',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD0FL_HHjJPto_twzDtM1ZUA_Zqq1GPfw0ORXU7PWV0RsPTCXqc5QPTaoUoIUHQ375vq2j1YVzZYPAkKk0v_9RR_XkFga_7u226ul52VGdpRtiEDTBwwRPCaks8G3CIvb8qdV0A8gmVePoLgGRYBk6StGk9cBzVCuIRc8Jw-uzzuvig7RY3Ief-32pgHTfrnBXg0kRjeWiAKI4sAIISg13b8g1rxRgatqvvhrnkP8c1q28rMAirIeVq',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCyjkpoMs9vVhyv2T0N88EbhxkdB8vKTZCYVlEhtLKLYTkjbkTMiuZATeSDs66kja5cdB0ElGhATC60mkf4a_fIIHq1LsJU_gL3jx8WqgxOBS0n_S5-6sO0hEHzdDPQDEDpjvBwTzrBXtVlbXCWNmWanL35vT02Gixbf6ry1R2Kz4lgSnMbdco9KC_da3ouOw8OK1uXnDZrWHd-anFk2LyKENosAZT92XhgPua3xrNgPu8jnokB7Pil',
]

export default function ClientsCarousel() {
  return (
    <section className="py-8 bg-surface-bright overflow-hidden border-y border-gray-200">
      <div className="animate-carousel">
        <div className="flex items-center space-x-12 px-6 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
          {partners.map((src, index) => (
            <Image
              key={`carousel-1-${index}`}
              src={src}
              alt="Partenaire"
              width={120}
              height={32}
              className="h-8 w-auto"
            />
          ))}
        </div>
        <div className="flex items-center space-x-12 px-6 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
          {partners.map((src, index) => (
            <Image
              key={`carousel-2-${index}`}
              src={src}
              alt="Partenaire"
              width={120}
              height={32}
              className="h-8 w-auto"
            />
          ))}
        </div>
      </div>
    </section>
  )
}