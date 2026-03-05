'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Eye, EyeOff, MapPin, BadgeCheck, Flag } from 'lucide-react';

// Placeholders basados en las búsquedas sugeridas (Unsplash "editorial sensual")
const mockListings = Array.from({ length: 8 }).map((_, i) => ({
    id: `lst-${i}`,
    name: `Perfil Premium ${i + 1}`,
    city: ['Madrid', 'Ibiza', 'Mallorca', 'Barcelona'][i % 4],
    isVerified: i % 2 !== 0,
    // Alternar imágenes oscuras Themed/Portraits
    image: i % 2 === 0
        ? 'https://images.unsplash.com/photo-1518104593124-ac2e82a5eb9d?auto=format&fit=crop&q=80&w=800'
        : 'https://images.unsplash.com/photo-1611558709798-e009c8fd7706?auto=format&fit=crop&q=80&w=800',
    heightClass: i % 3 === 0 ? 'h-96' : 'h-72', // Masonry-like simulation
}));

export function MarketplaceGrid() {
    const [blurExplicit, setBlurExplicit] = useState(true);

    return (
        <section className="relative py-24 bg-[var(--bg)] min-h-screen">
            <div className="flex flex-col md:flex-row px-4 mx-auto max-w-screen-xl sm:px-6 lg:px-8 gap-8">

                {/* Sidebar Facets (Extract based on Reference Analysis) */}
                <aside className="w-full md:w-64 shrink-0 space-y-8">
                    <div className="pb-6 border-b border-[var(--line)]">
                        <h3 className="flex items-center gap-2 mb-4 text-sm font-bold tracking-widest uppercase text-[var(--text-main)]">
                            <Filter className="w-4 h-4 text-[var(--accent)]" />
                            Filtros
                        </h3>
                        <div className="space-y-3 text-sm text-[var(--text-main)]/70">
                            <label className="flex items-center gap-3 cursor-pointer group hover:text-[var(--accent)] transition-colors">
                                <input type="checkbox" className="w-4 h-4 rounded border-[var(--line)] bg-[var(--surface)] text-[var(--accent)] focus:ring-[var(--accent)] focus:ring-offset-[var(--bg)]" />
                                Sólo Verificadas
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer group hover:text-[var(--accent)] transition-colors">
                                <input type="checkbox" className="w-4 h-4 rounded border-[var(--line)] bg-[var(--surface)] text-[var(--accent)] focus:ring-[var(--accent)] focus:ring-offset-[var(--bg)]" />
                                Agencias VIP
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer group hover:text-[var(--accent)] transition-colors">
                                <input type="checkbox" className="w-4 h-4 rounded border-[var(--line)] bg-[var(--surface)] text-[var(--accent)] focus:ring-[var(--accent)] focus:ring-offset-[var(--bg)]" />
                                Disponibilidad Hoy
                            </label>
                        </div>
                    </div>

                    <div className="pb-6 border-b border-[var(--line)]">
                        <h3 className="mb-4 text-xs font-bold tracking-widest uppercase text-[var(--text-main)]/60">Privacidad Global</h3>
                        <button
                            onClick={() => setBlurExplicit(!blurExplicit)}
                            className="flex items-center justify-between w-full px-4 py-2 text-xs rounded-md bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--accent)] transition-colors"
                        >
                            <span className="text-[var(--text-main)]/80">Ocultar/Mostrar Fotos</span>
                            {blurExplicit ? <EyeOff className="w-4 h-4 text-[var(--text-main)]/40" /> : <Eye className="w-4 h-4 text-[var(--accent)]" />}
                        </button>
                        <p className="mt-2 text-[10px] text-[var(--text-main)]/40">Cumplimiento de visualización discreta en pantalla.</p>
                    </div>
                </aside>

                {/* Masonry / Grid de 80/20 Thumbnails */}
                <div className="flex-1">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-max">
                        {mockListings.map((listing, idx) => (
                            <motion.article
                                key={listing.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "0px" }}
                                transition={{ duration: 0.5, delay: (idx % 4) * 0.1 }}
                                className="relative flex flex-col overflow-hidden bg-[var(--surface)] border border-[var(--line)] rounded-xl group hover:border-[var(--accent)]/50 transition-colors"
                            >
                                {/* Thumbnail Image (80%) */}
                                <div className={`relative w-full ${listing.heightClass} overflow-hidden bg-[#0A0B0E]`}>
                                    <img
                                        src={listing.image}
                                        alt={listing.name}
                                        className={`object-cover w-full h-full transition-all duration-700 ease-[cubic-bezier(.2,.9,.2,1)]
                      group-hover:scale-105 group-hover:opacity-90 
                      ${blurExplicit ? 'blur-xl scale-125' : 'blur-none'}
                    `}
                                    />
                                    {/* Overlay Gradiente de abajo */}
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--surface)] to-transparent" />

                                    {/* Badge VIP/Verificado */}
                                    {listing.isVerified && (
                                        <div className="absolute top-3 left-3 bg-[var(--bg)]/80 backdrop-blur-sm border border-[var(--line)] rounded-full px-2.5 py-1 flex items-center gap-1.5 shadow-lg">
                                            <BadgeCheck className="w-3.5 h-3.5 text-blue-400" />
                                            <span className="text-[10px] font-bold tracking-widest text-[var(--text-main)] uppercase">Verificada</span>
                                        </div>
                                    )}

                                    {/* Icono de Report (Regla estricta) revela solo en hover o tab focus */}
                                    <button className="absolute top-3 right-3 p-1.5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity bg-[var(--bg)]/80 backdrop-blur-sm rounded-full hover:text-[var(--accent)] text-[var(--text-main)]/60" aria-label="Reportar perfil">
                                        <Flag className="w-3.5 h-3.5" />
                                    </button>
                                </div>

                                {/* Details (20%) */}
                                <div className="relative z-10 p-4 bg-[var(--surface)] flex flex-col justify-end">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                        <h4 className="text-base font-bold font-serif text-[var(--text-main)] truncate group-hover:text-[var(--accent)] transition-colors">
                                            {listing.name}
                                        </h4>
                                    </div>
                                    <div className="flex items-center gap-1 mb-3 text-xs text-[var(--text-main)]/50">
                                        <MapPin className="w-3 h-3" />
                                        <span>{listing.city}</span>
                                    </div>

                                    {/* CTA Reveal On Hover */}
                                    <div className="w-full h-8 overflow-hidden rounded-md relative text-xs font-bold tracking-widest text-center uppercase border border-[var(--line)] bg-[var(--bg)] text-[var(--text-main)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
                                        <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 transform group-hover:-translate-y-full">
                                            Vista Previa
                                        </span>
                                        <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 transform translate-y-full group-hover:translate-y-0">
                                            Ver Perfil
                                        </span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    <div className="flex justify-center mt-12">
                        <button className="px-8 py-3 text-xs font-bold tracking-widest uppercase transition-colors rounded-full text-[var(--text-main)]/60 hover:text-[var(--text-main)] border border-[var(--line)] hover:border-[var(--text-main)]/40 hover-scale bg-[var(--surface)]">
                            Cargar Más Perfiles
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
