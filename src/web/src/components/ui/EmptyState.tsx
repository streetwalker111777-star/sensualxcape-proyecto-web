import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function EmptyState({
    title = "No hay datos disponibles",
    description = "Actualmente no existen registros para esta vista.",
    actionText,
    actionHref,
    useLogo = false
}: {
    title?: string;
    description?: string;
    actionText?: string;
    actionHref?: string;
    useLogo?: boolean;
}) {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed rounded-xl border-[var(--line)] bg-[var(--surface)]/30 min-h-[400px] animate-in fade-in zoom-in-95 duration-500">
            <div className="flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-[var(--bg)] border border-[var(--line)] opacity-80">
                {useLogo ? (
                    <BrandLogo variant="icon" className="w-10 h-10 opacity-70 grayscale" />
                ) : (
                    <AlertCircle className="w-8 h-8 text-[var(--text-muted)] opacity-50" />
                )}
            </div>
            <h3 className="text-xl font-bold font-serif text-[var(--text-main)] mb-2">{title}</h3>
            <p className="max-w-sm text-sm text-[var(--text-muted)] mb-8">{description}</p>

            {actionText && actionHref && (
                <Link
                    href={actionHref}
                    className="px-6 py-3 text-sm font-bold text-white uppercase transition-all rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-deep)] hover:scale-[1.02] shadow-[0_4px_14px_0_rgba(196,0,0,0.39)]"
                >
                    {actionText}
                </Link>
            )}
        </div>
    );
}
