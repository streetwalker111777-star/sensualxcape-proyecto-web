import { BrandLogo } from "@/components/ui/BrandLogo";
import Link from "next/link";

export default function RegisterPage() {
    return (
        <div className="flex flex-col justify-center min-h-screen py-12 bg-[var(--bg)] sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <Link href="/" className="flex justify-center w-full mb-6">
                    <BrandLogo variant="full" className="w-48 h-12" />
                </Link>
                <h2 className="mt-6 font-serif text-3xl font-extrabold text-center text-[var(--text-main)]">
                    Registro Exclusivo
                </h2>
                <p className="mt-2 text-sm text-center text-[var(--text-muted)]">
                    ¿Ya tienes cuenta?{' '}
                    <Link href="/login" className="font-medium text-[var(--accent)] hover:text-[var(--accent-deep)] transition-colors">
                        Accede aquí
                    </Link>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="px-4 py-8 shadow sm:rounded-lg sm:px-10 bg-[var(--surface)] border border-[var(--line)]">
                    {/* RegisterForm Placeholder for Phase 4 */}
                    <div className="flex items-center justify-center p-6 border-2 border-dashed rounded-md border-[var(--line)]">
                        <span className="text-xs tracking-widest uppercase text-[var(--text-main)]/40 font-bold">Mockup Register Form (Próxima Fase)</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
