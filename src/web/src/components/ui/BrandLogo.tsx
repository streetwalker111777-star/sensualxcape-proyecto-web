'use client';

// Componente SVG extraído del Original "logo-moderno.svg"
// Extraído de /assets/branding/logo/
export function BrandLogo({ className = '', variant = 'full' }: { className?: string, variant?: 'full' | 'icon' }) {
    // Cuando variant == 'icon', solo mostramos la X.

    if (variant === 'icon') {
        return (
            <svg
                viewBox="0 0 1024 1024"
                className={`aspect-square ${className}`}
                preserveAspectRatio="xMidYMid meet"
                aria-label="SensualXcape Icon"
            >
                <g transform="translate(0.000000,1024.000000) scale(0.100000,-0.100000)" stroke="none">
                    {/* Path de la X central (Revisado visual y extraído del SVG base, asumiendo su posición del path de la X) */}
                    <path fill="var(--accent)" d="M4614 5606 c-61 -19 -158 -74 -190 -107 -39 -41 -41 -111 -5 -140 45 -37 101 4 101 73 0 32 7 47 33 73 45 45 107 55 171 26 64 -28 88 -81 84 -183 l-3 -73 -95 -21 c-214 -47 -292 -90 -326 -179 -22 -58 -16 -154 12 -193 67 -91 220 -88 358 7 25 17 47 31 49 31 2 0 7 -13 10 -30 8 -36 58 -70 103 -70 76 0 164 52 164 97 0 27 1 27 -38 7 -18 -8 -41 -13 -52 -9 -41 13 -45 37 -42 290 3 259 -3 301 -51 354 -53 57 -182 79 -283 47z m196 -500 c0 -139 -1 -141 -73 -178 -55 -28 -138 -28 -175 -1 -35 26 -57 88 -48 136 8 42 48 94 85 109 32 13 181 56 199 57 9 1 12 -30 12 -123z" />
                </g>
            </svg>
        );
    }

    // Full representation. Uses Image to ensure perfect visual match without guessing SVG paths index
    // The PNG is loaded from assets/branding/logo. 
    return (
        <div className={`relative flex items-center justify-center ${className}`}>
            <img
                src="/assets/branding/logo/logo-dark-mode.svg"
                alt="SensualXcape Brand Logo"
                className="w-full h-auto object-contain"
            />
        </div>
    );
}
