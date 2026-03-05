import { FileText, Download, Calendar, Filter } from "lucide-react";

export default function AuditPage() {
    const logs = [
        { id: "LOG-9001", action: "SLOT_APPROVED", admin: "System Auto", target: "REQ-0930", time: "Hace 10 mins", ip: "192.168.1.1" },
        { id: "LOG-9002", action: "USER_LOGIN", admin: "Agencia Elite", target: "Auth Service", time: "Hace 25 mins", ip: "85.23.44.1" },
        { id: "LOG-9003", action: "SLOT_REJECTED", admin: "Admin_Principal", target: "REQ-0929", time: "Hace 2 horas", ip: "10.0.0.5" },
        { id: "LOG-9004", action: "PAYMENT_PROCESSED", admin: "Stripe Webhook", target: "Invoice INV-0012", time: "Hace 5 horas", ip: "Payment Gateway" },
        { id: "LOG-9005", action: "PROFILE_UPDATED", admin: "Studio 54", target: "Perfil Público", time: "Hace 1 día", ip: "213.33.1.200" },
    ];

    return (
        <div className="p-8">
            <div className="flex flex-col gap-4 mb-8 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-serif text-[var(--text-main)]">Auditoría Global</h1>
                    <p className="text-[var(--text-muted)] mt-1">Registro inmutable de acciones del sistema (Transacciones, Moderación y Auth).</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium border rounded-md text-[var(--text-main)] border-[var(--line)] bg-[var(--surface)] hover:border-[var(--text-muted)] transition-colors">
                        <Calendar className="w-4 h-4" />
                        Últimos 7 días
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-[var(--text-main)] uppercase transition-colors rounded-md bg-[var(--bg)] border border-[var(--line)] hover:border-[var(--accent)]">
                        <Download className="w-4 h-4 text-[var(--accent)]" />
                        Exportar CSV
                    </button>
                </div>
            </div>

            <div className="overflow-hidden border rounded-xl border-[var(--line)] bg-[var(--surface)]">
                <table className="w-full text-sm text-left text-[var(--text-main)]">
                    <thead className="text-xs uppercase bg-[var(--bg)] border-b border-[var(--line)] text-[var(--text-muted)]">
                        <tr>
                            <th scope="col" className="px-6 py-4 font-bold">Log ID</th>
                            <th scope="col" className="px-6 py-4 font-bold">Acción</th>
                            <th scope="col" className="px-6 py-4 font-bold">Actor</th>
                            <th scope="col" className="px-6 py-4 font-bold">Objetivo</th>
                            <th scope="col" className="px-6 py-4 font-bold">Tiempo</th>
                            <th scope="col" className="px-6 py-4 font-bold">Origen (IP)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.map((log) => (
                            <tr key={log.id} className="border-b border-[var(--line)] hover:bg-[var(--bg)]/50 transition-colors last:border-0">
                                <td className="px-6 py-4 font-mono text-xs text-[var(--text-muted)]">{log.id}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md border border-[var(--line)] ${log.action.includes('REJECTED') ? 'text-[var(--accent)] bg-[var(--bg)]' :
                                            log.action.includes('APPROVED') ? 'text-emerald-500 bg-[var(--bg)]' :
                                                'text-[var(--text-muted)] bg-[var(--bg)]'
                                        }`}>
                                        {log.action.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-medium">{log.admin}</td>
                                <td className="px-6 py-4">{log.target}</td>
                                <td className="px-6 py-4 text-[var(--text-muted)]">{log.time}</td>
                                <td className="px-6 py-4 font-mono text-xs text-[var(--text-muted)]">{log.ip}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
