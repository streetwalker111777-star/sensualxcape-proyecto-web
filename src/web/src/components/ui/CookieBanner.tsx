'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function CookieBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Basic check if cookies are already accepted
        const hasConsented = localStorage.getItem('sx_cookie_consent');
        if (!hasConsented) {
            setTimeout(() => setIsVisible(true), 2000); // Wait 2 seconds before showing
        }
    }, []);

    const acceptCookies = () => {
        localStorage.setItem('sx_cookie_consent', 'true');
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 150, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 150, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="fixed bottom-0 inset-x-0 z-[100] px-4 pb-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
                >
                    <div className="flex flex-col items-center justify-between p-4 shadow-2xl sm:p-6 sm:flex-row bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-black/50">
                        <div className="flex-1 mb-4 sm:mb-0 sm:pr-8">
                            <h3 className="text-sm font-bold tracking-tight text-[var(--text-main)]">
                                Tu privacidad y control son prioridad
                            </h3>
                            <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
                                Utilizamos cookies estrictamente necesarias para el funcionamiento del Age Gate y sesiones seguras.
                                También empleamos analíticas anonimizadas limitadas para la mejora de rendimiento.
                                Sujeto a TOS y Política de Privacidad de SensualXcape.
                            </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                            <button
                                onClick={() => setIsVisible(false)}
                                className="px-4 py-2 text-xs font-semibold transition-colors bg-transparent border rounded-md text-[var(--text-muted)] border-[var(--line)] hover:text-[var(--text-main)] hover:bg-[var(--bg)]"
                            >
                                Solo Necesarias
                            </button>
                            <button
                                onClick={acceptCookies}
                                className="px-4 py-2 text-xs font-bold text-white uppercase transition-colors rounded-md bg-[var(--accent)] hover:bg-[var(--accent-deep)]"
                            >
                                Aceptar Todas
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
