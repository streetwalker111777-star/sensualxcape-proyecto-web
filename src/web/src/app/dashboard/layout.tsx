import { BrandLogo } from "@/components/ui/BrandLogo";
import Link from "next/link";
import { LogOut, PlusSquare, LayoutDashboard, Settings } from "lucide-react";

export default function AdvertiserLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-[var(--bg)] overflow-hidden">
            {/* Sidebar Desktop */}
            <aside className="hidden w-64 md:flex md:flex-col border-r border-[var(--line)] bg-[var(--surface)]">
                <div className="flex items-center justify-center flex-shrink-0 h-20 px-4 border-b border-[var(--line)]">
                    <Link href="/">
                        <BrandLogo variant="full" className="w-40" />
                    </Link>
                </div>
                <div className="flex flex-col flex-1 pb-4 overflow-y-auto">
                    <nav className="flex-1 px-4 py-6 space-y-2">
                        <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm font-bold transition-colors rounded-lg bg-[var(--bg)] text-[var(--accent)] border border-[var(--accent)]/30 hover:bg-[var(--accent)]/10">
                            <LayoutDashboard className="w-5 h-5" />
                            Mis Slots
                        </Link>
                        <Link href="/dashboard/publish" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-white uppercase transition-colors rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-deep)] shadow-[0_4px_14px_0_rgba(196,0,0,0.39)]">
                            <PlusSquare className="w-5 h-5" />
                            Nuevo Anuncio
                        </Link>
                        <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 text-sm transition-colors rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg)]">
                            <Settings className="w-5 h-5" />
                            Preferencias
                        </Link>
                    </nav>
                </div>
                <div className="p-4 border-t border-[var(--line)]">
                    <button className="flex items-center w-full gap-3 px-4 py-3 text-sm transition-colors rounded-lg text-[var(--text-muted)] hover:text-white hover:bg-[var(--accent)]">
                        <LogOut className="w-5 h-5" />
                        Cerrar Sesión
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 w-0 overflow-hidden">
                <main className="flex-1 relative z-0 overflow-y-auto focus:outline-none bg-[var(--bg)] border-l border-[var(--line)] md:border-l-0">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
