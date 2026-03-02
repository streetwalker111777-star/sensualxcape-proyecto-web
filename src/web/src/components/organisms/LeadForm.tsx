import { Button } from '../atoms/Button'

export const LeadForm = () => {
    return (
        <section id="contacto" className="py-24 px-6 bg-surface">
            <div className="max-w-4xl mx-auto bg-white shadow-2xl flex flex-col md:flex-row overflow-hidden border border-gray-100">
                <div className="flex-1 p-12 bg-black text-white flex flex-col justify-between">
                    <div>
                        <h2 className="text-4xl font-serif mb-6">Iniciar Proyecto_</h2>
                        <p className="text-gray-400 font-sans font-light leading-relaxed">
                            Estamos especializados en proyectos contract y residencias de alto nivel.
                            Cuéntenos sus necesidades y nos pondremos en contacto en menos de 24h.
                        </p>
                    </div>

                    <div className="mt-12 space-y-4">
                        <div className="flex items-center space-x-4">
                            <span className="text-secondary text-2xl font-serif italic">01.</span>
                            <span className="text-sm uppercase tracking-widest">Asesoramiento personal</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-secondary text-2xl font-serif italic">02.</span>
                            <span className="text-sm uppercase tracking-widest">Muestrario de telas</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-secondary text-2xl font-serif italic">03.</span>
                            <span className="text-sm uppercase tracking-widest">Presupuesto sin compromiso</span>
                        </div>
                    </div>
                </div>

                <div className="flex-[1.2] p-12">
                    <form className="space-y-6">
                        <div className="space-y-1">
                            <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-muted font-bold">Nombre Completo</label>
                            <input
                                type="text"
                                id="name"
                                placeholder="Juan Pérez"
                                className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-secondary transition-colors font-sans"
                            />
                        </div>

                        <div className="space-y-1">
                            <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-muted font-bold">Email de contacto</label>
                            <input
                                type="email"
                                id="email"
                                placeholder="juan@hotel-lujo.com"
                                className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-secondary transition-colors font-sans"
                            />
                        </div>

                        <div className="space-y-1">
                            <label htmlFor="type" className="text-[10px] uppercase tracking-widest text-muted font-bold">Tipo de Cliente</label>
                            <select
                                id="type"
                                className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-secondary transition-colors font-sans bg-transparent"
                            >
                                <option value="B2B">Hotel / Interiorista (B2B)</option>
                                <option value="B2C">Particular / Residencia (B2C)</option>
                            </select>
                        </div>

                        <div className="space-y-1">
                            <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-muted font-bold">Mensaje (Opcional)</label>
                            <textarea
                                id="message"
                                rows={3}
                                placeholder="Describa brevemente su proyecto..."
                                className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-secondary transition-colors font-sans resize-none"
                            ></textarea>
                        </div>

                        <Button size="lg" className="w-full mt-6">
                            Enviar Solicitud
                        </Button>

                        <p className="text-[10px] text-muted text-center italic mt-4 font-sans leading-tight">
                            Al enviar este formulario acepta nuestra política de privacidad y el tratamiento de sus datos.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    )
}
