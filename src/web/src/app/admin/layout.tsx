import { BrandLogo } from "@/components/ui/BrandLogo";
import Link from "next/link";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-[var(--bg)] overflow-hidden">
            {/* Sidebar Desktop */}
            <aside className="hidden w-64 md:flex md:flex-col border-r border-[var(--line)] bg-[var(--surface)]">
                <div className="flex items-center justify-center flex-shrink-0 h-20 px-4 border-b border-[var(--line)]">
                    <Link href="/admin">
                        <BrandLogo variant="full" className="w-40" />
                    </Link>
                </div>
                <div className="flex flex-col flex-1 pb-4 overflow-y-auto">
                    <nav className="flex-1 px-2 py-4 space-y-2">
                        <Link href="/admin" className="block px-4 py-2 text-sm font-bold text-[var(--accent)] bg-[var(--text-main)]/5 border-l-4 border-[var(--accent)] rounded-r-md">Dashboard</Link>
                        <Link href="/admin/moderation" className="block px-4 py-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--text-main)]/5 rounded-md transition-colors">Moderación de Slots</Link>
                        <Link href="/admin/users" className="block px-4 py-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--text-main)]/5 rounded-md transition-colors">Gestión de Usuarios</Link>
                        <Link href="/admin/audit" className="block px-4 py-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--text-main)]/5 rounded-md transition-colors">Registro de Auditoría</Link>
                    </nav>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 w-0 overflow-hidden">
                <main className="flex-1 relative z-0 overflow-y-auto focus:outline-none">
                    {children}
                </main>
            </div>
        </div>
    );
}
