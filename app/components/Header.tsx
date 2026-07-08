'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

interface HeaderProps {
  isScrolled: boolean
}

const navLinks = [
  { href: '#home', label: 'Accueil' },
  { href: '#about', label: 'À Propos' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#team', label: 'Équipe' },
  { href: '#pricing', label: 'Tarifs' },
  { href: '#contact', label: 'Contact' },
]

export default function Header({ isScrolled }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md transition-all duration-300 border-b border-white/10 ${
        isScrolled ? 'py-2 shadow-xl' : 'py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZlM0QfMosfIIjBYR7ZZiu2Pm9CzKQlkq_hUMDKkF--HrytvpfXavkpzOJt8OUTVFTS__Zcx9t69Co7Dcvw_bDiv9Wm_1Agfy0hrdbQwTFUWkLm-it7BbjHRKWjtiAMs_MoyTqmBw2U8WrSFXsKlFtuVObeU15n_3Hi8HYCW9OsO5GtIPPykOcyyPY6rqgBv250iFmVDsLmx_bJk4cWwOeKVR7ZNJciLnxiintG3ZY6sDxQUUgh5H1CgOTVGez8KBR-A"
            alt="Quantum TECHNOLOGY Logo"
            width={40}
            height={40}
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-white/90 font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-secondary transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center space-x-3 ml-6 border-l border-white/20 pl-6">
            <Link
              href="/login"
              className="border border-white/30 text-white px-5 py-2 rounded-full text-sm hover:bg-white hover:text-primary transition-all btn-hover"
            >
              Connexion
            </Link>
            <Link
              href="/register"
              className="bg-secondary text-white px-5 py-2 rounded-full text-sm hover:bg-opacity-90 transition-all btn-hover shadow-md"
            >
              S'inscrire
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white text-2xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-primary/95 backdrop-blur-md border-t border-white/10 py-4">
          <div className="container mx-auto px-4 flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white hover:text-secondary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col space-y-2 pt-4 border-t border-white/20">
              <Link
                href="/login"
                className="border border-white/30 text-white px-5 py-2 rounded-full text-sm hover:bg-white hover:text-primary transition-all text-center"
              >
                Connexion
              </Link>
              <Link
                href="/register"
                className="bg-secondary text-white px-5 py-2 rounded-full text-sm hover:bg-opacity-90 transition-all text-center"
              >
                S'inscrire
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}