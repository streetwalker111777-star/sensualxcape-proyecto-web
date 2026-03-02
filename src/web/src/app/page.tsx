import { Navbar } from '@/components/organisms/Navbar'
import { Hero } from '@/components/organisms/Hero'
import { CatalogVisor } from '@/components/organisms/CatalogVisor'
import { LeadForm } from '@/components/organisms/LeadForm'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <CatalogVisor />
      
      {/* Featured Projects Strip */}
      <section id="proyectos" className="bg-black py-16 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-12 animate-infinite-scroll">
            <h2 className="text-white text-7xl md:text-9xl font-serif whitespace-nowrap opacity-10 leading-none">
              PROYECTOS_CONTRACT_RESIDENCIAL_EXCLUSIVOS_TRADICIÓN
            </h2>
          </div>
        </div>
      </section>

      <LeadForm />
      
      <footer className="py-12 px-6 border-t border-gray-100 text-center">
        <div className="text-xl font-serif font-bold tracking-tighter mb-4">
          TAPICERÍA<span className="text-secondary">PREMIUM</span>
        </div>
        <p className="text-xs text-muted uppercase tracking-widest">
            © 2024 Fabricación Tradicional de Alta Gama. Todos los derechos reservados.
        </p>
      </footer>
    </main>
  )
}
