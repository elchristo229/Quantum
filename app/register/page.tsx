'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas')
      return
    }

    if (!formData.terms) {
      alert('Veuillez accepter les conditions générales')
      return
    }

    setIsLoading(true)
    
    // Simulation d'inscription
    setTimeout(() => {
      setIsLoading(false)
      // Redirection vers la page de connexion après inscription
      router.push('/login')
    }, 1500)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header / Brand Section */}
      <header className="w-full flex justify-center pt-12 pb-8 px-margin-mobile">
        <Link href="/" className="flex flex-col items-center gap-4 hover:opacity-90 transition-all">
          <div className="h-12 flex items-center justify-center">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbJzpbOgktQ4-cay_GJlL3wraROJaqSATqxE9i2-9YkMNBcKRyLKLN0zk-5NU0xByIsaANbi7ymQtbLkiLVR1vvBuNINPdyY-UTZZOJ04pJKHK47PpDHpmyBHI1IyRTpuTxEBNEdWR4kMlZhfSqKfB9qiUV0SoU3dpEzhEko9TI8Gyskz8RYFY1etXKhnVzFBP1YMkSgg5us31ebdueyZGOIVbhvI7ZwLOFSJxAkiMAboSHfWgZZUUVHFWIb0eXjbntQ"
              alt="Quantum TECHNOLOGY"
              width={48}
              height={48}
              className="h-full w-auto object-contain"
            />
          </div>
          <span className="text-primary font-headline-md text-headline-md tracking-tight">
            Quantum TECHNOLOGY
          </span>
        </Link>
      </header>

      {/* Main Registration Container */}
      <main className="w-full max-w-md mx-auto px-margin-mobile flex-grow flex flex-col items-center">
        {/* Welcome Text */}
        <div className="w-full text-center mb-8">
          <h2 className="text-primary font-headline-lg-mobile text-headline-lg-mobile">
            Créer un compte
          </h2>
          <p className="text-on-surface-variant font-body-md mt-2">
            Rejoignez l'excellence du patrimoine financier.
          </p>
        </div>

        {/* Form Card */}
        <div className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Nom Complet */}
            <div className="flex flex-col gap-1.5">
              <label className="font-label-sm text-label-sm text-outline uppercase tracking-widest" htmlFor="full_name">
                Nom complet
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">
                  person
                </span>
                <input
                  id="full_name"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Jean Dupont"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-outline-variant rounded-lg font-body-md input-focus-ring transition-all placeholder:text-outline-variant outline-none"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="font-label-sm text-label-sm text-outline uppercase tracking-widest" htmlFor="email">
                Email professionnel
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">
                  mail
                </span>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contact@exemple.fr"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-outline-variant rounded-lg font-body-md input-focus-ring transition-all placeholder:text-outline-variant outline-none"
                  required
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div className="flex flex-col gap-1.5">
              <label className="font-label-sm text-label-sm text-outline uppercase tracking-widest" htmlFor="password">
                Mot de passe
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">
                  lock
                </span>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-3 bg-white border border-outline-variant rounded-lg font-body-md input-focus-ring transition-all placeholder:text-outline-variant outline-none"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Confirmer le mot de passe */}
            <div className="flex flex-col gap-1.5">
              <label className="font-label-sm text-label-sm text-outline uppercase tracking-widest" htmlFor="confirm_password">
                Confirmer le mot de passe
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">
                  lock_reset
                </span>
                <input
                  id="confirm_password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-outline-variant rounded-lg font-body-md input-focus-ring transition-all placeholder:text-outline-variant outline-none"
                  required
                />
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start gap-3 py-2">
              <input
                id="terms"
                type="checkbox"
                checked={formData.terms}
                onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
                className="mt-1 w-5 h-5 rounded border-outline-variant text-secondary-container focus:ring-secondary-container bg-white"
                required
              />
              <label className="text-on-surface-variant text-sm font-body-md leading-tight" htmlFor="terms">
                J'accepte les{' '}
                <Link href="#" className="text-primary font-semibold underline underline-offset-2">
                  Conditions Générales
                </Link>
                {' '}et la politique de confidentialité de Quantum TECHNOLOGY.
              </label>
            </div>

            {/* Main CTA */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-secondary-container text-white font-headline-md py-4 rounded-xl btn-minted hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  Création en cours...
                </>
              ) : (
                <>
                  <span>Créer un compte</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer / Login Redirect */}
        <div className="w-full text-center mt-10 mb-12">
          <p className="text-on-surface-variant font-body-md">
            Vous avez déjà un compte ? 
            <Link href="/login" className="text-primary font-bold ml-1 hover:underline underline-offset-4">
              Se connecter
            </Link>
          </p>
        </div>
      </main>

      {/* Visual Element / Atmospheric Background Decor */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[200%] h-[30vh] pointer-events-none -z-10 opacity-20">
        <div className="w-full h-full bg-gradient-to-t from-primary/10 to-transparent"></div>
      </div>

      <style jsx>{`
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
        }
        .btn-minted {
          box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.3);
        }
        .input-focus-ring:focus {
          outline: none;
          border-color: #003527;
          box-shadow: 0 0 0 1px #003527;
        }
      `}</style>
    </div>
  )
}