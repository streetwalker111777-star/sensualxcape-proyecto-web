'use client'
import React, { useState } from 'react'

const fabrics = [
    { id: 1, name: 'Terciopelo Royal', ref: 'TR-001', color: '#4A1D1D', image: 'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?q=80&w=400' },
    { id: 2, name: 'Lino Natural Premium', ref: 'LN-502', color: '#D2B48C', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=400' },
    { id: 3, name: 'Cuero Envejecido', ref: 'CE-99', color: '#3E2723', image: 'https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=400' },
    { id: 4, name: 'Seda Bordada', ref: 'SB-210', color: '#E5E4E2', image: 'https://images.unsplash.com/photo-1528459801416-a7e99b08e55e?q=80&w=400' },
]

export const CatalogVisor = () => {
    const [activeFabric, setActiveFabric] = useState(fabrics[0])

    return (
        <section id="catalogo" className="py-24 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-16">
                    {/* Main Visual */}
                    <div className="flex-1 lg:flex-[2]">
                        <div className="relative aspect-[4/3] bg-surface overflow-hidden border border-gray-100 shadow-2xl">
                            <img
                                src={activeFabric.image}
                                alt={activeFabric.name}
                                className="w-full h-full object-cover transition-opacity duration-500"
                            />
                            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-6 shadow-xl border-l-4 border-secondary">
                                <span className="block text-xs uppercase tracking-widest text-muted mb-1">Referencia: {activeFabric.ref}</span>
                                <span className="block text-2xl font-serif text-primary">{activeFabric.name}</span>
                            </div>
                        </div>
                    </div>

                    {/* Controls & Info */}
                    <div className="flex-1">
                        <h2 className="text-4xl font-serif mb-6 lowercase italic">el catálogo_</h2>
                        <p className="text-muted mb-10 leading-relaxed font-sans font-light">
                            Nuestra selección de telas exclusivas está diseñada para resistir el paso del tiempo
                            en entornos de alta exigencia comercial manteniendo un tacto y acabado inigualables.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            {fabrics.map((fabric) => (
                                <button
                                    key={fabric.id}
                                    onClick={() => setActiveFabric(fabric)}
                                    className={`group relative aspect-square overflow-hidden border-2 transition-all duration-300 ${activeFabric.id === fabric.id ? 'border-secondary scale-105 z-10' : 'border-transparent grayscale hover:grayscale-0'
                                        }`}
                                >
                                    <img src={fabric.image} alt={fabric.name} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                                </button>
                            ))}
                        </div>

                        <div className="mt-12 p-8 bg-black text-white">
                            <h3 className="text-xl font-serif mb-4">¿Necesita el catálogo físico?</h3>
                            <p className="text-sm text-gray-400 mb-6 font-sans">
                                Enviamos muestras reales a estudios de interiorismo y hoteles.
                                Descargue la versión digital o contacte con nosotros.
                            </p>
                            <button className="text-secondary font-sans uppercase tracking-widest border-b border-secondary pb-1 hover:text-white hover:border-white transition-all">
                                Descargar PDF (Digital)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
