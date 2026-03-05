import {
    Users,
    ShieldAlert,
    CreditCard,
    Activity,
    ArrowUpRight,
    ArrowDownRight
} from "lucide-react";

export default function AdminDashboardPage() {
    const kpis = [
        {
            title: "Usuarios Registrados",
            value: "1,248",
            change: "+12%",
            trend: "up",
            icon: Users,
        },
        {
            title: "Publicaciones Pendientes",
            value: "24",
            change: "Requiere acción",
            trend: "neutral",
            icon: ShieldAlert,
            alert: true,
        },
        {
            title: "Ingresos (Mes)",
            value: "€14,850",
            change: "+8.5%",
            trend: "up",
            icon: CreditCard,
        },
        {
            title: "Tráfico Activo",
            value: "3,840",
            change: "-2.1%",
            trend: "down",
            icon: Activity,
        },
    ];

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-serif text-[var(--text-main)]">Dashboard</h1>
                    <p className="text-[var(--text-muted)] mt-1">Visión general del sistema y métricas clave.</p>
                </div>
                <button className="px-4 py-2 text-sm font-bold text-white uppercase transition-colors rounded-md bg-[var(--accent)] hover:bg-[var(--accent-deep)]">
                    Generar Reporte
                </button>
            </div>

            <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
                {kpis.map((kpi, idx) => {
                    const Icon = kpi.icon;
                    return (
                        <div
                            key={idx}
                            className={`p-6 rounded-xl border bg-[var(--surface)] ${kpi.alert ? 'border-[var(--accent)] shadow-[0_0_15px_rgba(196,0,0,0.15)]' : 'border-[var(--line)]'
                                }`}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-lg ${kpi.alert ? 'bg-[var(--accent)]/10' : 'bg-[var(--bg)] border border-[var(--line)]'}`}>
                                    <Icon className={`w-6 h-6 ${kpi.alert ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}`} />
                                </div>
                                {kpi.trend === "up" && <ArrowUpRight className="w-5 h-5 text-emerald-500" />}
                                {kpi.trend === "down" && <ArrowDownRight className="w-5 h-5 text-[var(--accent)]" />}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-[var(--text-muted)] mb-1">{kpi.title}</p>
                                <h3 className="text-3xl font-bold text-[var(--text-main)]">{kpi.value}</h3>
                            </div>
                            <div className="mt-4">
                                <span className={`text-sm ${kpi.trend === "up" ? "text-emerald-500" :
                                        kpi.alert ? "text-[var(--accent)] font-semibold" :
                                            "text-[var(--text-muted)]"
                                    }`}>
                                    {kpi.change}
                                </span>
                                {kpi.trend !== "neutral" && <span className="text-[var(--text-muted)] ml-2 text-sm">vs mes anterior</span>}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Placeholder for Charts / Secondary Info */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="p-6 border rounded-xl border-[var(--line)] bg-[var(--surface)] lg:col-span-2 min-h-[400px]">
                    <h3 className="text-lg font-bold text-[var(--text-main)] mb-4">Tráfico General (Simulado)</h3>
                    <div className="flex items-center justify-center w-full h-[300px] border-2 border-dashed border-[var(--line)] rounded-lg">
                        <span className="text-[var(--text-muted)] uppercase tracking-widest text-sm font-bold">Gráfico de Tráfico - Fase 4</span>
                    </div>
                </div>
                <div className="p-6 border rounded-xl border-[var(--line)] bg-[var(--surface)] min-h-[400px]">
                    <h3 className="text-lg font-bold text-[var(--text-main)] mb-4">Actividad Reciente</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="flex items-start gap-3 pb-4 border-b border-[var(--line)] last:border-0">
                                <div className="w-2 h-2 mt-2 rounded-full bg-[var(--accent)]" />
                                <div>
                                    <p className="text-sm font-medium text-[var(--text-main)]">Nuevo registro de anunciante</p>
                                    <p className="text-xs text-[var(--text-muted)]">Hace {i * 12} mins</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
