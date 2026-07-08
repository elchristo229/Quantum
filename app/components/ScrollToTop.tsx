'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  if (!isVisible) return null

  return (
    <Link
      href="#home"
      className="fixed bottom-6 right-6 w-10 h-10 bg-secondary text-white rounded flex items-center justify-center hover:bg-opacity-90 shadow-lg z-50 transition-all btn-hover"
    >
      <i className="fas fa-arrow-up"></i>
    </Link>
  )
}