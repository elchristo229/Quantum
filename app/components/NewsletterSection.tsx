'use client'

import { useState } from 'react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email)
    setEmail('')
  }

  return (
    <section className="py-16 bg-surface-container border-y border-gray-100">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h3 className="text-2xl font-bold text-primary mb-2">Restez informé</h3>
        <p className="text-gray-500 mb-8 max-w-xl mx-auto">
          Inscrivez-vous à notre newsletter pour recevoir nos dernières analyses de marché et actualités institutionnelles.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row max-w-lg mx-auto gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre adresse email"
            className="flex-grow border-gray-200 rounded-full px-6 py-3 focus:ring-secondary focus:border-secondary"
            required
          />
          <button
            type="submit"
            className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-secondary transition-all shadow-md"
          >
            S'abonner
          </button>
        </form>
      </div>
    </section>
  )
}