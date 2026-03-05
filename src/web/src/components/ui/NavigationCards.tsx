'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

// Tipos de navegación basados en el "Cómo Funciona" / Preferencias
const navCards = [
    { id: 'h-m', title: 'Hombres a Mujeres', description: 'Encuentra perfiles femeninos verificados', tag: 'H→M' },
    { id: 'm-h', title: 'Mujeres a Hombres', description: 'Encuentra perfiles masculinos y parejas', tag: 'M→H' },
    { id: 'm-m', title: 'Solo Mujeres', description: 'Conexiones exclusivas f-f', tag: 'M→M' },
    { id: 'h-h', title: 'Solo Hombres', description: 'Conexiones exclusivas m-m', tag: 'H→H' },
    { id: 'no-tags', title: 'Sin Etiquetas', description: 'Explora fluidez, fiestas y tríos', tag: 'Libre' },
];

export function NavigationCards() {
    return (
        <section id="explore" className="relative py-24 bg-[var(--surface)] border-b border-[var(--line)]">
            <div className="px-4 mx-auto max-w-screen-xl sm:px-6 lg:px-8">

                <div className="mb-12">
                    <h2 className="text-3xl font-bold font-serif md:text-4xl text-[var(--text-main)] mb-2">
                        Tipos de Conexión
                    </h2>
                    <p className="text-[var(--text-main)]/60 text-base max-w-xl">
                        Explora de acuerdo a tus intereses. Todas las categorías mantienen el estricto protocolo de privacidad y pre-verificación visual.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {navCards.map((card, idx) => (
                        <Link key={card.id} href={`/explore?category=${card.id}`}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                className="relative flex flex-col justify-between h-48 p-6 overflow-hidden bg-[var(--bg)] border border-[var(--line)] rounded-xl group hover-lift transition-all"
                            >
                                {/* Micro hover highlight border */}
                                <div className="absolute inset-0 transition-opacity opacity-0 bg-gradient-to-tr from-transparent via-transparent to-[var(--accent)]/10 group-hover:opacity-100" />

                                <div>
                                    <span className="inline-block px-2.5 py-1 mb-4 text-[10px] font-bold tracking-widest uppercase rounded bg-[var(--surface)] text-[var(--accent)] border border-[var(--line)]">
                                        {card.tag}
                                    </span>
                                    <h3 className="mb-2 text-lg font-bold font-serif text-[var(--text-main)] transition-colors group-hover:text-[var(--accent)]">
                                        {card.title}
                                    </h3>
                                    <p className="text-xs leading-relaxed text-[var(--text-main)]/50">
                                        {card.description}
                                    </p>
                                </div>

                                {/* Arrow icon that moves on hover */}
                                <div className="flex justify-end">
                                    <svg
                                        className="w-5 h-5 transition-transform duration-300 transform text-[var(--text-main)]/30 group-hover:text-[var(--accent)] group-hover:translate-x-1"
                                        fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}
