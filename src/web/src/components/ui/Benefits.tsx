'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Video, LockKeyhole } from 'lucide-react';

const benefits = [
    {
        icon: ShieldCheck,
        title: 'Privacidad Estricta',
        description: 'Tus datos son tuyos. Cumplimos normas rigurosas de anonimato y contamos con robustos borrados permanentes.'
    },
    {
        icon: Video,
        title: 'Multimedia Premium',
        description: 'Sube y gestiona contenido de alta fidelidad con opciones de revelación progresiva y control de visualización.'
    },
    {
        icon: LockKeyhole,
        title: 'Control Total',
        description: 'Bloqueos regionales, capas de seguridad por PIN y flujos de moderación para que decidas qué y a quién mostrar.'
    }
];

export function Benefits() {
    return (
        <section className="relative py-24 bg-[var(--bg)] border-b border-[var(--line)] overflow-hidden">
            {/* Luz de fondo sutil */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[var(--accent-deep)]/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="px-4 mx-auto max-w-screen-xl sm:px-6 lg:px-8">

                <div className="max-w-2xl mx-auto mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl font-bold font-serif md:text-4xl text-[var(--text-main)] mb-4"
                    >
                        ¿Qué es <span className="text-[var(--accent)]">SensualXcape</span>?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-[var(--text-main)]/70 text-lg leading-relaxed max-w-xl mx-auto"
                    >
                        Un universo de conexiones auténticas y elegantes. Construido bajo pilares inviolables de seguridad y cumplimiento legal.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {benefits.map((benefit, idx) => (
                        <motion.div
                            key={benefit.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: idx * 0.15 }}
                            className="flex flex-col items-center p-8 text-center transition-colors rounded-2xl group hover:bg-[var(--surface)] hover:border-[var(--line)] border border-transparent"
                        >
                            <div className="flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[var(--accent)] group-hover:scale-110 transition-transform duration-300">
                                <benefit.icon strokeWidth={1.5} className="w-8 h-8" />
                            </div>
                            <h3 className="mb-3 text-xl font-bold font-serif text-[var(--text-main)]">{benefit.title}</h3>
                            <p className="text-sm leading-relaxed text-[var(--text-main)]/60">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
