import { Search, Filter, MoreVertical, Copy } from "lucide-react";

export default function UsersPage() {
    const users = [
        { id: "usr_101", name: "Agencia Elite", email: "contacto@elite.com", role: "ADVERTISER", status: "active", plan: "Premium" },
        { id: "usr_102", name: "Studio 54", email: "admin@studio54.com", role: "ADVERTISER", status: "active", plan: "Hero Slot" },
        { id: "usr_103", name: "Carlos M.", email: "carlos.m@example.com", role: "USER", status: "banned", plan: "None" },
        { id: "usr_104", name: "Independiente_VBC", email: "indep@example.com", role: "ADVERTISER", status: "pending_verification", plan: "Standard" },
    ];

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-serif text-[var(--text-main)]">Gestión de Usuarios</h1>
                    <p className="text-[var(--text-muted)] mt-1">Directorio de anunciantes e inventario de perfiles.</p>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col gap-4 mb-6 md:flex-row md:items-center md:justify-between">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                    <input
                        type="text"
                        placeholder="Buscar por email o nombre..."
                        className="w-full pl-10 pr-4 py-2 bg-[var(--bg)] border border-[var(--line)] rounded-md text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium border rounded-md text-[var(--text-main)] border-[var(--line)] bg-[var(--surface)] hover:border-[var(--text-muted)] transition-colors">
                        <Filter className="w-4 h-4" />
                        Filtros
                    </button>
                    <button className="px-4 py-2 text-sm font-bold text-white uppercase transition-colors rounded-md bg-[var(--accent)] hover:bg-[var(--accent-deep)]">
                        Invitar Agencia
                    </button>
                </div>
            </div>

            <div className="overflow-hidden border rounded-xl border-[var(--line)] bg-[var(--surface)]">
                <table className="w-full text-sm text-left text-[var(--text-main)]">
                    <thead className="text-xs uppercase bg-[var(--bg)] border-b border-[var(--line)] text-[var(--text-muted)]">
                        <tr>
                            <th scope="col" className="px-6 py-4 font-bold">Usuario</th>
                            <th scope="col" className="px-6 py-4 font-bold">Rol / Plan</th>
                            <th scope="col" className="px-6 py-4 font-bold">Estado</th>
                            <th scope="col" className="px-6 py-4 font-bold text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, idx) => (
                            <tr key={idx} className="border-b border-[var(--line)] hover:bg-[var(--bg)]/50 transition-colors last:border-0">
                                <td className="px-6 py-4">
                                    <div className="font-semibold">{user.name}</div>
                                    <div className="text-xs text-[var(--text-muted)] flex items-center gap-2 mt-1">
                                        {user.email} <Copy className="w-3 h-3 cursor-pointer hover:text-[var(--text-main)]" />
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="font-medium text-[var(--text-main)]">{user.role}</div>
                                    <div className="text-xs text-[var(--text-muted)] mt-1">{user.plan}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full ${user.status === 'active' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                                            user.status === 'banned' ? 'bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20' :
                                                'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                                        }`}>
                                        {user.status.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors rounded-md hover:bg-[var(--surface)] border border-transparent" title="Opciones">
                                        <MoreVertical className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
