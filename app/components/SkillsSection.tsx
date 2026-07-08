'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

const skills = [
  { label: 'STRATÉGIE FINANCIÈRE', value: 100 },
  { label: 'SÉCURITÉ BLOCKCHAIN', value: 90 },
  { label: 'ANALYSE DE DONNÉES', value: 75 },
  { label: 'CONFORMITÉ INTERNATIONALE', value: 55 },
]

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-surface-container">
      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPRS4hVleWXhGQxNyI2Hm7MKxMcfxtLRtK47Zt78Z4-AhAT5gmgJLGJBrKeFeVg6v72x3fScpIGTsDut8xSFVrfNgvzhIilt9rZPW_r5e1a1fs__7nuuFT0fqeWKbMsfyZKXNwIQU0l6x5LIbstIq6QpO1ML2CnXDMIRyLRrrwGIq1MiliCkLLvcktN8v8konawWj2kqZxieFDTSNxlNg0dB5Ke26ntaa-he9sDCGVLudKfvVcoA3D"
            alt="Skills Illustration"
            width={500}
            height={400}
            className="w-full h-auto"
          />
        </div>
        <div>
          <h3 className="text-3xl font-bold text-primary mb-6">Notre Maîtrise Technique</h3>
          <p className="text-gray-500 mb-8 italic">
            Nous exploitons les technologies les plus robustes pour bâtir l'infrastructure de demain.
          </p>
          <div className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.label}>
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-primary">{skill.label}</span>
                  <span className="text-primary">{skill.value}%</span>
                </div>
                <div className="w-full bg-gray-200 h-2.5 rounded-full">
                  <div
                    className="bg-secondary h-2.5 rounded-full transition-all duration-1000"
                    style={{
                      width: isVisible ? `${skill.value}%` : '0%',
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}