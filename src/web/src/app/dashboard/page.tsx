'use client';

import { Clock, CheckCircle, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { SkeletonList, SkeletonCard } from "@/components/ui/LoadingSkeletons";

export default function DashboardPage() {
    const slots = [
        {
            id: "SLT-001",
            type: "Premium Slot",
            status: "pending",
            expires: "2026-04-15",
            title: "Campaña VIP Madrid",
            views: 0
        },
        {
            id: "SLT-002",
            type: "Hero Slot",
            status: "published",
            expires: "2026-03-30",
            title: "Editorial Showcase",
            views: 1450
        }
    ];

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate network fetch delays to show off the skeleton UI
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold font-serif text-[var(--text-main)]">Tus Espacios (Slots)</h1>
                <p className="mt-2 text-sm text-[var(--text-muted)]">Controla el contenido, estado de moderación y analíticas de tus anuncios.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Create New Card */}
                <Link href="/dashboard/publish" className="flex flex-col items-center justify-center p-8 text-center transition-all border-2 border-dashed rounded-xl border-[var(--line)] bg-[var(--surface)]/50 hover:bg-[var(--surface)] hover:border-[var(--accent)] group">
                    <div className="p-4 mb-4 rounded-full bg-[var(--bg)] group-hover:bg-[var(--accent)]/10 transition-colors">
                        <svg className="w-8 h-8 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-main)]">Reclamar Slot Nuevo</h3>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">Requiere plan activo o alquiler por evento.</p>
                </Link>

                {/* Existing Slots or Loading States */}
                {isLoading ? (
                    <>
                        <SkeletonCard />
                        <SkeletonCard />
                    </>
                ) : (
                    slots.map((slot) => (
                        <div key={slot.id} className="relative flex flex-col p-6 overflow-hidden border rounded-xl border-[var(--line)] bg-[var(--surface)] hover:border-[var(--text-muted)] transition-colors">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--bg)] border border-[var(--line)] text-[var(--text-muted)] mb-2">
                                        {slot.type}
                                    </span>
                                    <h3 className="text-xl font-bold text-[var(--text-main)] truncate">{slot.title}</h3>
                                </div>
                                {slot.status === 'published' ? (
                                    <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0" />
                                ) : (
                                    <Clock className="w-6 h-6 text-amber-500 shrink-0" />
                                )}
                            </div>

                            <div className="flex-1 mt-4 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-[var(--text-muted)]">Estado:</span>
                                    <span className={`font-semibold ${slot.status === 'published' ? 'text-emerald-500' : 'text-amber-500'
                                        }`}>
                                        {slot.status === 'published' ? 'Publicado' : 'Pendiente Moderación'}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-[var(--text-muted)]">Visualizaciones:</span>
                                    <span className="text-[var(--text-main)] font-mono">{slot.views.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-[var(--text-muted)]">Expira:</span>
                                    <span className="text-[var(--text-main)] font-mono">{slot.expires}</span>
                                </div>
                            </div>

                            <div className="pt-4 mt-6 border-t border-[var(--line)]">
                                {slot.status === 'published' ? (
                                    <button className="w-full py-2 text-sm font-bold transition-colors rounded-lg text-[var(--text-main)] bg-[var(--bg)] hover:bg-[var(--line)]">
                                        Ver Métricas / Editar
                                    </button>
                                ) : (
                                    <div className="flex items-center justify-center gap-2 py-2 text-sm text-amber-500">
                                        <AlertTriangle className="w-4 h-4" />
                                        <span>En revisión por el equipo (Admin)</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
