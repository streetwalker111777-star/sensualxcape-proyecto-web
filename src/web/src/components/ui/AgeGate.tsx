'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function AgeGate() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Verificar si ya aceptó previamente
        const hasAccepted = localStorage.getItem('sx_age_verified');
        if (!hasAccepted) {
            // Pequeño delay para que no aparezca de golpe bruto
            setTimeout(() => setIsOpen(true), 100);
            document.body.style.overflow = 'hidden';
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('sx_age_verified', 'true');
        setIsOpen(false);
        document.body.style.overflow = 'auto';
    };

    const handleReject = () => {
        window.location.href = 'https://www.google.com';
    };

    if (!mounted) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg)]/95 backdrop-blur-md">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ duration: 0.4, ease: [0.2, 0.9, 0.2, 1] }}
                        className="relative w-full max-w-lg p-8 mx-4 overflow-hidden text-center border shadow-2xl card-surface border-[var(--line)]/30 isolate"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="age-gate-title"
                    >
                        {/* Sutil resplandor de fondo en la tarjeta */}
                        <div className="absolute inset-0 z-[-1] bg-gradient-to-tr from-[var(--bg)] via-[var(--surface)] to-[var(--bg)] opacity-50" />
                        <div className="absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full bg-[var(--accent)]/10" />

                        <h1 id="age-gate-title" className="mb-2 text-3xl font-bold tracking-tight md:text-4xl text-[var(--accent)] drop-shadow-sm font-serif">
                            Acceso Restringido
                        </h1>

                        <p className="mb-8 text-sm md:text-base leading-relaxed text-[var(--text-main)]/80 font-sans">
                            SensualXcape es una plataforma para adultos. Debes ser <strong>mayor de dieciocho (18) años</strong> para acceder.
                            Verifica tu edad para continuar y certifica que estás de acuerdo con nuestros términos y condiciones de uso.
                        </p>

                        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                            <button
                                onClick={handleReject}
                                className="px-6 py-3 font-semibold tracking-wide uppercase transition-colors rounded-full text-xs hover-scale border-highlight text-[var(--text-main)]/60 hover:text-[var(--text-main)] disabled:opacity-50"
                            >
                                Salir
                            </button>

                            <button
                                onClick={handleAccept}
                                className="px-8 py-3 text-sm font-bold tracking-wide uppercase text-white shadow-lg rounded-full shrink-0 group hover-scale bg-[var(--accent)] hover:bg-[var(--accent-deep)] transition-colors focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--bg)]"
                            >
                                <span className="relative flex items-center gap-2">
                                    Entrar — Soy Mayor
                                    <span className="block w-2 h-2 rounded-full bg-white/40 group-hover:bg-white animate-pulse" />
                                </span>
                            </button>
                        </div>

                        <p className="mt-8 text-xs text-[var(--text-main)]/40 font-sans">
                            Al hacer clic en "Entrar", confirmas tu edad legal para consumir este contenido y aceptas el uso de cookies para tu sesión y el modelo de negocio.
                        </p>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
