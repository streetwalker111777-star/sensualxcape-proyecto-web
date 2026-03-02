import { Button } from '../atoms/Button'

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
            <div className="text-2xl font-serif font-bold tracking-tighter">
                TAPICERÍA<span className="text-secondary">PREMIUM</span>
            </div>

            <div className="hidden md:flex items-center space-x-8 text-sm font-sans uppercase tracking-widest text-muted">
                <a href="#catalogo" className="hover:text-primary transition-colors">Catálogo</a>
                <a href="#proyectos" className="hover:text-primary transition-colors">Proyectos</a>
                <a href="#contacto" className="hover:text-primary transition-colors">Contacto</a>
            </div>

            <div className="flex items-center space-x-4">
                <a href="tel:+34000000000" className="hidden sm:block text-sm font-sans font-medium hover:text-secondary transition-colors">
                    +34 000 000 000
                </a>
                <Button variant="outline" size="sm" className="hidden sm:flex">
                    Presupuesto
                </Button>
            </div>
        </nav>
    )
}
