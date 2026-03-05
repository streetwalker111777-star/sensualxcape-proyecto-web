'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BrandLogo } from '../ui/BrandLogo';

export function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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
                </nav>

                {/* Auth / CTA */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/login"
                        className="hidden sm:inline-block text-xs font-semibold tracking-wide uppercase transition-colors text-[var(--text-main)]/60 hover:text-[var(--text-main)]"
                    >
                        Iniciar Sesión
                    </Link>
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
