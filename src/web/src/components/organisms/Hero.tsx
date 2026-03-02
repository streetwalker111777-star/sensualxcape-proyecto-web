import { Button } from '../atoms/Button'

export const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-20 px-6 bg-black text-white overflow-hidden">
            {/* Background overlay / textures can go here */}
            <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1540638349517-3abd5afc5847?q=80&w=2000')] bg-cover bg-center" />

            <div className="relative z-10 max-w-5xl mx-auto text-center">
                <h1 className="text-5xl md:text-8xl font-serif leading-tight mb-8">
                    Maestría Tradicional para <br />
                    <span className="text-secondary italic">Espacios de Élite</span>
                </h1>

                <p className="text-lg md:text-xl font-sans font-light max-w-2xl mx-auto mb-10 text-gray-300">
                    Unimos la herencia artesanal con el diseño contemporáneo.
                    Soluciones de tapicería de alta gama para hoteles y residencias exclusivas.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" variant="secondary">
                        Explorar Catálogo
                    </Button>
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                        Solicitar Muestras
                    </Button>
                </div>
            </div>

            {/* Visual accent */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent opacity-10" />
        </section>
    )
}
