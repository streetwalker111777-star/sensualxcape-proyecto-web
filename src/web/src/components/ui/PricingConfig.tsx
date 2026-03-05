'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
    {
        tier: 'Standard Slot',
        price: '150€',
        period: '/mes',
        description: 'Perfecto para visibilidad en el grid general de ciudad.',
        features: [
            'Posicionamiento estándar en Marketplace',
            'Hasta 5 fotos alta resolución',
            'Verificación de perfil (Blue Badge)',
            'Soporte estándar'
        ],
        highlight: false,
        cta: 'Seleccionar'
    },
    {
        tier: 'Premium Slot',
        price: '300€',
        period: '/mes',
        description: 'Destaca en la cabecera de la sección y cards más grandes.',
        features: [
            'Posicionamiento Prioritario (Primeras filas)',
            'Hasta 15 fotos + 2 videos HD',
            'Etiqueta VIP',
            'Soporte Prioritario 24/7'
        ],
        highlight: true,
        cta: 'Alquilar Slot VIP'
    },
    {
        tier: 'Hero Slot',
        price: '850€',
        period: '/mes',
        description: 'Dominación visual. Espacio rotativo en el Landing Hero.',
        features: [
            'Aparición en Hero principal',
            'Galería ilimitada',
            'Diseño editorial por SensualXcape',
            'Botón directo a contacto'
        ],
        highlight: false,
        cta: 'Contactar Sales'
    }
];

export function PricingConfig() {
    return (
        <section className="relative py-24 bg-[var(--surface)] border-b border-[var(--line)]">
            <div className="px-4 mx-auto max-w-screen-xl sm:px-6 lg:px-8">

                <div className="max-w-3xl mx-auto mb-16 text-center">
                    <h2 className="text-3xl font-bold font-serif md:text-5xl text-[var(--text-main)] mb-6">
                        Alquila tu Espacio Exclusivo
                    </h2>
                    <p className="text-[var(--text-main)]/60 text-base md:text-lg">
                        SensualXcape funciona bajo un modelo de espacios (slots) limitados por región.
                        Asegura el tuyo y mantén el control total de tu exposición.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={plan.tier}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "0px" }}
                            transition={{ duration: 0.5, delay: idx * 0.15 }}
                            className={`relative flex flex-col p-8 rounded-2xl border transition-colors ${plan.highlight
                                ? 'bg-[var(--bg)] border-[var(--accent)] shadow-2xl shadow-[var(--accent)]/10 scale-105 z-10'
                                : 'bg-[var(--bg)] border-[var(--line)] hover:border-[var(--text-main)]/30'
                                }`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 px-3 py-1 text-[10px] font-bold tracking-widest uppercase -translate-x-1/2 -translate-y-1/2 rounded-full left-1/2 bg-[var(--accent)] text-white shadow-md">
                                    Recomendado
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-lg font-bold tracking-tight text-[var(--text-main)] mb-2">{plan.tier}</h3>
                                <p className="text-sm text-[var(--text-muted)] min-h-[40px]">{plan.description}</p>
                            </div>

                            <div className="flex items-baseline gap-2 mb-8">
                                <span className="text-4xl font-bold font-serif text-[var(--text-main)]">{plan.price}</span>
                                <span className="text-sm font-semibold text-[var(--text-muted)]">{plan.period}</span>
                            </div>

                            <ul className="flex-1 mb-8 space-y-4 text-sm text-[var(--text-muted)]">
                                {plan.features.map((feat) => (
                                    <li key={feat} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 shrink-0 text-[var(--accent)]" />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w-full py-3.5 text-xs font-bold tracking-widest uppercase rounded-full transition-all ${plan.highlight
                                    ? 'bg-[var(--accent)] text-white hover:bg-[var(--accent-deep)] shadow-lg hover:shadow-xl hover:-translate-y-0.5'
                                    : 'bg-transparent border border-[var(--line)] text-[var(--text-main)] hover:bg-[var(--surface)] hover:border-[var(--accent)]/50'
                                    }`}
                            >
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
