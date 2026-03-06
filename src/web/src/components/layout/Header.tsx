'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BrandLogo } from '../ui/BrandLogo';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [user, setUser] = useState<any>(null);
    const supabase = createClient();
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        const checkUser = async () => {
            const { data } = await supabase.auth.getUser();
            setUser(data.user);
        };

        checkUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            subscription.unsubscribe();
        };
    }, [supabase.auth]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.refresh();
        router.push('/');
    };

    return (
        <header
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${scrolled
                ? 'bg-[var(--surface)]/95 backdrop-blur-md border-[var(--line)] shadow-lg'
                : 'bg-transparent border-transparent'
                }`}
        >
            <div className="flex items-center justify-between w-full h-20 max-w-screen-xl px-4 mx-auto sm:px-6 lg:px-8">

                {/* Logo */}
                <Link href="/" className="flex shrink-0 outline-none rounded-sm focus-visible:ring-2 focus-visible:ring-[var(--accent)] items-center h-10 w-40">
                    <BrandLogo variant="full" />
                </Link>

                {/* Nav (Desktop) */}
                <nav className="hidden md:flex flex-1 items-center justify-center gap-10">
                    <Link href="/explore" className="text-sm font-semibold tracking-wide uppercase transition-colors text-[var(--text-main)]/70 hover:text-[var(--text-main)]">
                        Explorar
                    </Link>
                    <Link href="/concept" className="text-sm font-semibold tracking-wide uppercase transition-colors text-[var(--text-main)]/70 hover:text-[var(--text-main)]">
                        Concepto
                    </Link>
                    <Link href="/agencies" className="text-sm font-semibold tracking-wide uppercase transition-colors text-[var(--text-main)]/70 hover:text-[var(--text-main)]">
                        Agencias
                    </Link>
                    {user && (
                        <Link href="/dashboard" className="text-sm font-semibold tracking-wide uppercase transition-colors text-[var(--accent)] hover:text-[var(--accent-deep)]">
                            Panel
                        </Link>
                    )}
                </nav>

                {/* Auth / CTA */}
                <div className="flex items-center gap-4">
                    {user ? (
                        <button
                            onClick={handleLogout}
                            className="hidden sm:inline-block text-xs font-semibold tracking-wide uppercase transition-colors text-[var(--text-main)]/60 hover:text-[var(--text-main)]"
                        >
                            Cerrar Sesión
                        </button>
                    ) : (
                        <Link
                            href="/login"
                            className="hidden sm:inline-block text-xs font-semibold tracking-wide uppercase transition-colors text-[var(--text-main)]/60 hover:text-[var(--text-main)]"
                        >
                            Iniciar Sesión
                        </Link>
                    )}
                    <Link
                        href="/rent-space"
                        className="px-5 py-2 text-xs font-bold tracking-wide uppercase text-white transition-colors rounded-full shadow hover-scale bg-[var(--accent)] hover:bg-[var(--accent-deep)]"
                    >
                        Publicar Perfil
                    </Link>
                </div>

            </div>
        </header>
    );
}

