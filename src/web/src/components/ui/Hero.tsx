'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';

export function Hero() {
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    // Parallax background image (0.05x speed per prompt instructions)
    const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <section
            ref={ref}
            className="relative flex items-center justify-center w-full min-h-screen pt-20 overflow-hidden isolate"
            aria-label="Introducción a SensualXcape"
        >
            {/* Background Parallax */}
            <motion.div
                style={{ y: yBg, opacity }}
                className="absolute inset-0 z-[-1]"
            >
                {/* Placeholder base de imagen editorial sensual (No explícita) tomada de descripciones */}
                <div
                    className="absolute inset-0 bg-center bg-cover"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1549488344-c01bbdb2e796?auto=format&fit=crop&q=80')",
                        filter: "brightness(0.6) contrast(1.1)"
                    }}
                />
                {/* Gradiente sutil Dark->Transparent->Dark (split focus) */}
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/80 to-transparent" />
                <div className="absolute inset-0 bg-[var(--bg)]/30 backdrop-blur-[2px]" />
            </motion.div>

            {/* Hero Content */}
            <div className="flex flex-col items-center justify-center w-full max-w-5xl px-4 mx-auto text-center md:flex-row md:text-left md:justify-between sm:px-6 lg:px-8">

                {/* Text Col */}
                <div className="flex flex-col items-center md:items-start max-w-xl z-10 pt-10 pb-20 mt-10 space-y-8 origin-left">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.2, 0.9, 0.2, 1] }}
                    >
                        <div className="mb-8 w-48 sm:w-64 max-w-full origin-left">
                            <BrandLogo variant="full" />
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight text-[var(--text-main)] mb-4 text-balance shadow-black drop-shadow-lg">
                            Explora deseo. <br />
                            <span className="italic font-light opacity-90">Comparte momentos.</span><br />
                            <span className="text-[var(--accent)] drop-shadow-[0_0_15px_rgba(225,6,42,0.4)]">Encuentra tu escape.</span>
                        </h1>
                        <p className="max-w-md text-lg md:text-xl text-[var(--text-main)]/80 font-sans leading-relaxed drop-shadow-md">
                            Plataforma para adultos — privacidad, control y conexión auténtica.
                        </p>
                    </motion.div>

                    <motion.div
                        className="flex flex-col gap-4 sm:flex-row"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.2, 0.9, 0.2, 1] }}
                    >
                        <Link
                            href="/register"
                            className="px-8 py-3.5 text-sm font-bold tracking-widest uppercase text-white shadow-xl shadow-[var(--accent-deep)]/20 rounded-full hover-scale bg-[var(--accent)] hover:bg-[var(--accent-deep)] focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--bg)]"
                        >
                            Crear perfil
                        </Link>
                        <Link
                            href="#explore"
                            className="px-8 py-3.5 text-sm font-bold tracking-widest uppercase transition-colors rounded-full border border-[var(--line)] bg-[var(--surface)]/50 backdrop-blur-sm text-[var(--text-main)] hover:bg-[var(--surface)] hover:border-[var(--accent)]/50 hover-scale"
                        >
                            Ver preview
                        </Link>
                    </motion.div>

                </div>

            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-[var(--text-main)] to-transparent" />
            </motion.div>
        </section>
    );
}
