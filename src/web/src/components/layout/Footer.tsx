import Link from 'next/link';
import { BrandLogo } from '../ui/BrandLogo';

export function Footer() {
    return (
        <footer className="border-t border-[var(--line)] bg-[var(--surface)] pt-16 pb-8">
            <div className="px-4 mx-auto max-w-screen-xl sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:grid-cols-5">
                    {/* Brand Col */}
                    <div className="col-span-1 md:col-span-2 lg:col-span-2">
                        <div className="w-40 mb-4 h-10">
                            <BrandLogo variant="full" />
                        </div>
                        <p className="max-w-md text-sm leading-relaxed text-[var(--text-main)]/60">
                            Plataforma y directorio premium para conexiones adultas auténticas.
                            Espacio publicitario estricto, privacidad máxima y compliance total bajo normativas vigentes.
                        </p>
                        <div className="inline-flex items-center justify-center px-3 py-1 mt-6 text-xs font-bold rounded-md border border-[var(--line)] text-[var(--text-main)]/80 bg-[var(--bg)]">
                            + 18 AÑOS EXCLUSIVO
                        </div>
                    </div>

                    {/* Links 1 */}
                    <div>
                        <h3 className="mb-4 text-xs font-bold tracking-widest text-[var(--text-main)]/40 uppercase">Explorar</h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/explore" className="text-[var(--text-main)]/70 hover:text-[var(--accent)] transition-colors">Directorio VIP</Link></li>
                            <li><Link href="/categories" className="text-[var(--text-main)]/70 hover:text-[var(--accent)] transition-colors">Categorías de Anuncios</Link></li>
                            <li><Link href="/agencies" className="text-[var(--text-main)]/70 hover:text-[var(--accent)] transition-colors">Para Agencias</Link></li>
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h3 className="mb-4 text-xs font-bold tracking-widest text-[var(--text-main)]/40 uppercase">Anunciantes</h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/rent-space" className="text-[var(--text-main)]/70 hover:text-[var(--accent)] transition-colors">Publicar Espacio / Perfil</Link></li>
                            <li><Link href="/pricing" className="text-[var(--text-main)]/70 hover:text-[var(--accent)] transition-colors">Planes y Slots</Link></li>
                            <li><Link href="/support" className="text-[var(--text-main)]/70 hover:text-[var(--accent)] transition-colors">Soporte y FAQs</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="mb-4 text-xs font-bold tracking-widest text-[var(--text-main)]/40 uppercase">Legal & Compliance</h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/privacy" className="text-[var(--text-main)]/70 hover:text-[var(--text-main)] transition-colors">Política de Privacidad</Link></li>
                            <li><Link href="/terms" className="text-[var(--text-main)]/70 hover:text-[var(--text-main)] transition-colors">Términos de Servicio (TOS)</Link></li>
                            <li><Link href="/dmca" className="text-[var(--text-main)]/70 hover:text-[var(--text-main)] transition-colors">2257 / DMCA Reporting</Link></li>
                            <li><Link href="/report" className="text-[#E1062A]/90 hover:text-[#E1062A] font-semibold transition-colors">Reportar Abuso</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 mt-16 border-t border-[var(--line)] sm:flex sm:items-center sm:justify-between text-xs text-[var(--text-main)]/40">
                    <p>&copy; {new Date().getFullYear()} SensualXcape. Todos los derechos reservados.</p>
                    <div className="flex gap-4 mt-4 sm:mt-0">
                        <span>Powered by Strict Moderation Platform</span>
                        <span>Uso Responsable</span>
                    </div>
                </div>

            </div>
        </footer>
    );
}
