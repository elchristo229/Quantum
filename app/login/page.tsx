'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulation d'authentification
    setTimeout(() => {
      setIsLoading(false)
      // Redirection vers la page d'accueil après connexion
      router.push('/')
    }, 1500)
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      {/* Top AppBar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile py-6 bg-surface">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAib5Xl5OoeabGjNTrIexbHOxREx_-tmDS2-Y-UyqMzviEIVTakMF10H-XmgQPaLDpmZGbtFReovD8euO93ol3KFD71F580R--TePy7TqX25pfSxhH9H25iiHSybVXCDytDfZPzw9DXL24CyDyRsaXEc63ZcYWkdc7BCq6qiSty8XtLBiifGRg8N0LSZOA3QZi8g9fEYriHwDcMTlDLnrnl99D9PJN93csNYomnFdK8YGmMpxa9Hc1CYVtntMRcnWH2yg"
            alt="Quantum TECHNOLOGY"
            width={32}
            height={32}
            className="h-8 w-auto"
          />
          <span className="text-headline-md font-headline-md text-primary">Quantum</span>
        </Link>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center px-margin-mobile pt-24 pb-12">
        {/* Welcome Section */}
        <div className="w-full max-w-md text-center mb-10">
          <div className="flex justify-center mb-4">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvGAdhAeLSLe4JnRgdmyU8Qw23nsHU8dBvHv_HdWfNQ8EP82QIzPjrDTxaPhwoGeyKE1e_Q0hGSChZd8bpX-54Evm4sWYeHKJC-CePmyRvkdqonjIPswbn0wrQoN4iixAoDffFqAoseRVdsyJeLYh-NOOtg8fsDGl1XCe-nhhl2UaQb9oUcZ5erwLDGqsQv-cwOXLCojzqGILYGhC52a49SJxMrnxFw0Zvz8gREwrMsX-RX7o8QpadSps28xfA5WDt5Q"
              alt="Quantum TECHNOLOGY"
              width={40}
              height={40}
              className="h-10 w-auto"
            />
          </div>
          <h2 className="text-headline-lg-mobile font-headline-lg-mobile text-primary mb-2">
            Espace Investisseur
          </h2>
          <p className="text-body-md font-body-md text-on-surface-variant">
            Accédez à votre patrimoine en toute sécurité.
          </p>
        </div>

        {/* Login Card */}
        <div className="w-full max-w-md bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-8 atmospheric-shadow">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="font-label-sm text-label-sm text-outline uppercase tracking-wider" htmlFor="email">
                Email Professionnel
              </label>
              <div className="relative flex items-center border border-outline-variant rounded-lg bg-white field-focus px-4 py-3 transition-all">
                <span className="material-symbols-outlined text-outline mr-3">mail</span>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="nom@institution.fr"
                  className="w-full bg-transparent border-none p-0 focus:ring-0 text-body-md font-body-md placeholder:text-outline-variant/60 outline-none"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="font-label-sm text-label-sm text-outline uppercase tracking-wider" htmlFor="password">
                  Mot de passe
                </label>
                <Link href="#" className="text-label-sm font-label-sm text-secondary hover:underline transition-all">
                  Oublié ?
                </Link>
              </div>
              <div className="relative flex items-center border border-outline-variant rounded-lg bg-white field-focus px-4 py-3 transition-all">
                <span className="material-symbols-outlined text-outline mr-3">lock</span>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-transparent border-none p-0 focus:ring-0 text-body-md font-body-md placeholder:text-outline-variant/60 outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-outline-variant hover:text-outline"
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-lg matte-gold-btn text-white font-headline-md text-headline-md flex items-center justify-center gap-2 shadow-lg disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  Authentification...
                </>
              ) : (
                <>
                  <span>Se connecter</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          {/* Biometric Prompt */}
          <div className="mt-8 pt-6 border-t border-outline-variant/20 flex flex-col items-center gap-4">
            <p className="text-label-sm font-label-sm text-outline">OU SE CONNECTER VIA</p>
            <div className="flex gap-6">
              <button className="p-3 rounded-full border border-outline-variant/40 hover:bg-surface-variant transition-colors">
                <span className="material-symbols-outlined text-primary text-[32px]">fingerprint</span>
              </button>
              <button className="p-3 rounded-full border border-outline-variant/40 hover:bg-surface-variant transition-colors">
                <span className="material-symbols-outlined text-primary text-[32px]">face</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer / Redirect */}
        <div className="mt-10 text-center">
          <p className="text-body-md font-body-md text-on-surface-variant">
            Pas encore de compte ? 
            <Link href="/register" className="text-primary font-bold hover:underline ml-1">
              Devenir client Quantum
            </Link>
          </p>
        </div>

        {/* Security Badge */}
        <div className="mt-auto pt-12 flex items-center justify-center gap-2 text-outline-variant">
          <span className="material-symbols-outlined text-[18px]">verified_user</span>
          <span className="text-label-sm font-label-sm">Chiffrement AES-256 de niveau bancaire</span>
        </div>
      </main>

      <style jsx>{`
        .matte-gold-btn {
          background-color: #D97706;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.2s ease-in-out;
        }
        .matte-gold-btn:active {
          transform: scale(0.98);
          opacity: 0.9;
        }
        .field-focus:focus-within {
          border-color: #003527;
        }
        .atmospheric-shadow {
          box-shadow: 0 10px 40px -10px rgba(0, 53, 39, 0.08);
        }
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
          vertical-align: middle;
        }
      `}</style>
    </div>
  )
}