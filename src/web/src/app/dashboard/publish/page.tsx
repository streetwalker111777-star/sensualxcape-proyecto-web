'use client';

import { useState } from 'react';
import { UploadCloud, Info, AlertOctagon } from 'lucide-react';

export default function PublishFormPage() {
    const [title, setTitle] = useState('');
    const [bio, setBio] = useState('');

    return (
        <div className="flex flex-col lg:flex-row gap-8 items-start animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Editor Form */}
            <div className="flex-1 w-full space-y-6">
                <div>
                    <h1 className="text-3xl font-bold font-serif text-[var(--text-main)]">Publicar Nuevo Anuncio</h1>
                    <p className="mt-2 text-sm text-[var(--text-muted)]">Rellena la información visual y copy de tu Slot. Pasará a revisión estricta.</p>
                </div>

                <form className="p-6 space-y-6 border rounded-xl border-[var(--line)] bg-[var(--surface)]">

                    {/* Legal Alert */}
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-[var(--accent)]/10 border border-[var(--accent)]/30">
                        <AlertOctagon className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-bold text-[var(--accent)]">Reglas de Contenido Editorial</h4>
                            <p className="mt-1 text-xs text-[var(--text-muted)]">No se permite pornografía ni contenido explícito vulgar bajo ningún concepto. Tu material será auditado y rechazado automáticamente o manualmente antes de publicarse.</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-[var(--text-main)]">Título del Perfil / Agencia</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--line)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all"
                                placeholder="Ej. Agencia Elite VIP"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-semibold text-[var(--text-main)]">Copy Biográfico (Sensual/Elegante)</label>
                            <textarea
                                rows={4}
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--line)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all resize-none"
                                placeholder="Escribe algo sofisticado..."
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-semibold text-[var(--text-main)]">Multimedia (Imágenes seguras)</label>
                            <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-lg border-[var(--line)] bg-[var(--bg)] hover:border-[var(--text-muted)] hover:bg-[var(--surface)] transition-colors cursor-pointer group">
                                <div className="space-y-2 text-center">
                                    <UploadCloud className="w-10 h-10 mx-auto text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
                                    <div className="flex text-sm text-[var(--text-muted)]">
                                        <label htmlFor="file-upload" className="relative font-medium cursor-pointer text-[var(--accent)] hover:underline focus-within:outline-none">
                                            <span>Sube un archivo</span>
                                            <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                                        </label>
                                        <p className="pl-1">o arrastra y suelta</p>
                                    </div>
                                    <p className="text-xs text-[var(--text-muted)]/70">PNG, JPG, y WEBP hasta 10MB.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-[var(--line)] flex justify-end">
                        <button type="button" className="px-6 py-3 text-sm font-bold text-white uppercase transition-all rounded-lg shadow-lg bg-[var(--accent)] shadow-[var(--accent)]/20 hover:scale-[1.02] hover:bg-[var(--accent-deep)] focus:ring-2 focus:ring-[var(--accent)] focus:outline-none">
                            Enviar a Moderación
                        </button>
                    </div>
                </form>
            </div>

            {/* Live Preview Pane */}
            <div className="w-full lg:w-[400px] xl:w-[450px] shrink-0 sticky top-8">
                <div className="flex items-center gap-2 mb-4">
                    <Info className="w-4 h-4 text-[var(--text-muted)]" />
                    <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-muted)]">Previsualización en vivo</h3>
                </div>

                {/* Mock Card Preview matching Masonry Grid / Dark Luxury */}
                <div className="relative overflow-hidden border rounded-xl border-[var(--line)] bg-[var(--surface)] aspect-[3/4] group">
                    <div className="absolute inset-0 z-0 bg-[var(--bg)] flex items-center justify-center">
                        <span className="text-[var(--text-muted)]/50 tracking-widest text-xs uppercase font-serif font-bold">Sin Imagen</span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 z-20 p-6 opacity-100 bg-gradient-to-t from-black via-black/80 to-transparent">
                        <div className="translate-y-0">
                            <h3 className="text-2xl font-bold font-serif text-[var(--text-main)] drop-shadow-md">
                                {title || 'Nuevo Perfil VIP'}
                            </h3>
                            <p className="text-sm text-[var(--text-muted)] mt-2 line-clamp-3">
                                {bio || 'Rellena el formulario de la izquierda para ver cómo se estructurará el texto previsualizado en las tarjetas del Marketplace...'}
                            </p>
                            <div className="pt-4 mt-4 text-xs font-semibold tracking-widest uppercase border-t border-[var(--line)] text-[var(--text-main)] w-fit flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[var(--accent)]" /> Ver Perfil
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
