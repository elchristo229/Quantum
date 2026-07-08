import Link from 'next/link'

export default function ClientSpaceBar() {
  return (
    <section className="mt-[72px] bg-secondary/10 py-3 border-b border-secondary/20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-4 text-primary text-sm font-medium">
        <span className="flex items-center">
          <i className="fas fa-vault mr-2"></i>
          Accédez à vos outils de gestion de patrimoine en temps réel.
        </span>
        <Link href="/login" className="text-secondary font-bold hover:underline flex items-center">
          Accéder à l'Espace Client <i className="fas fa-arrow-right ml-2 text-xs"></i>
        </Link>
      </div>
    </section>
  )
}