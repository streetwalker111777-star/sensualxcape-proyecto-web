import { CheckCircle, XCircle, Eye, AlertTriangle } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ModerationPage() {
    const pendingListings = [
        {
            id: "REQ-0931",
            user: "Agencia Elite Madrid",
            type: "Premium Slot",
            submittedAt: "Hace 2 horas",
            status: "pending",
            flags: 0,
        },
        {
            id: "REQ-0932",
            user: "Independiente_VBC",
            type: "Standard Slot",
            submittedAt: "Hace 5 horas",
            status: "pending",
            flags: 1, // Possible policy violation
        },
        {
            id: "REQ-0933",
            user: "Studio 54",
            type: "Hero Slot",
            submittedAt: "Hace 1 día",
            status: "pending",
            flags: 0,
        }
    ];

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-serif text-[var(--text-main)]">Moderación de Slots</h1>
                    <p className="text-[var(--text-muted)] mt-1">Revisión manual requerida antes de publicación.</p>
                </div>
            </div>

            <div className="overflow-hidden border rounded-xl border-[var(--line)] bg-[var(--surface)]">
                <table className="w-full text-sm text-left text-[var(--text-main)]">
                    <thead className="text-xs uppercase bg-[var(--bg)] border-b border-[var(--line)] text-[var(--text-muted)]">
                        <tr>
                            <th scope="col" className="px-6 py-4 font-bold">Ticket ID</th>
                            <th scope="col" className="px-6 py-4 font-bold">Usuario / Agencia</th>
                            <th scope="col" className="px-6 py-4 font-bold">Tipo de Slot</th>
                            <th scope="col" className="px-6 py-4 font-bold">Sometido</th>
                            <th scope="col" className="px-6 py-4 font-bold">Alertas IA</th>
                            <th scope="col" className="px-6 py-4 font-bold text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pendingListings.map((req, idx) => (
                            <tr key={idx} className="border-b border-[var(--line)] hover:bg-[var(--bg)]/50 transition-colors">
                                <td className="px-6 py-4 font-mono font-medium">{req.id}</td>
                                <td className="px-6 py-4">{req.user}</td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 text-xs font-semibold rounded-md border border-[var(--line)] bg-[var(--bg)]">
                                        {req.type}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-[var(--text-muted)]">{req.submittedAt}</td>
                                <td className="px-6 py-4">
                                    {req.flags > 0 ? (
                                        <span className="flex items-center gap-1 text-amber-500">
                                            <AlertTriangle className="w-4 h-4" />
                                            {req.flags} Alerta(s)
                                        </span>
                                    ) : (
                                        <span className="text-[var(--text-muted)]">Limpio</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors rounded-md hover:bg-[var(--surface)] border border-transparent hover:border-[var(--line)]" title="Ver Contenido">
                                            <Eye className="w-5 h-5" />
                                        </button>
                                        <button className="p-2 text-emerald-500 hover:text-white transition-colors rounded-md hover:bg-emerald-600 border border-transparent" title="Aprobar">
                                            <CheckCircle className="w-5 h-5" />
                                        </button>
                                        <button className="p-2 text-[var(--accent)] hover:text-white transition-colors rounded-md hover:bg-[var(--accent)] border border-transparent" title="Rechazar">
                                            <XCircle className="w-5 h-5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {pendingListings.length === 0 && (
                            <tr>
                                <td colSpan={6} className="p-0">
                                    <EmptyState
                                        title="Luz verde. Nada que moderar."
                                        description="Todas las solicitudes han sido gestionadas. El Marketplace está al día con los lineamientos editoriales."
                                        useLogo={true}
                                    />
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
