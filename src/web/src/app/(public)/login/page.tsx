import { BrandLogo } from "@/components/ui/BrandLogo";
import Link from "next/link";
import AuthForm from "@/components/auth/AuthForm";

export default function LoginPage() {
    return (
        <div className="flex flex-col justify-center min-h-screen py-12 bg-[var(--bg)] sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <Link href="/" className="flex justify-center w-full mb-6">
                    <BrandLogo variant="full" className="w-48 h-12" />
                </Link>
                <h2 className="mt-6 font-serif text-3xl font-extrabold text-center text-[var(--text-main)]">
                    Iniciar Sesión
                </h2>
                <p className="mt-2 text-sm text-center text-[var(--text-muted)]">
                    O{' '}
                    <Link href="/register" className="font-medium text-[var(--accent)] hover:text-[var(--accent-deep)] transition-colors">
                        crea tu cuenta gratuita
                    </Link>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="px-4 py-8 shadow sm:rounded-lg sm:px-10 bg-[var(--surface)] border border-[var(--line)]">
                    <AuthForm type="login" />
                </div>
            </div>
        </div>
    );
}
