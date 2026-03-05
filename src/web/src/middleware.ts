import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Phase 5 Security Middleware Mock
    // 1. Basic Security Headers
    const response = NextResponse.next();
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

    // 2. Mock Role Protection for /admin
    const path = request.nextUrl.pathname;
    if (path.startsWith('/admin')) {
        // In a real scenario, check JWT or session cookie here.
        // If missing -> redirect to /login
        const hasAdminToken = request.cookies.get('mock_admin_token')?.value === 'true';
        if (!hasAdminToken && process.env.NODE_ENV === 'production') {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // 3. Mock Rate Limiting Headers
    response.headers.set('X-RateLimit-Limit', '100');
    response.headers.set('X-RateLimit-Remaining', '99');

    return response;
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - assets (local public assets)
         */
        '/((?!api|_next/static|_next/image|favicon.ico|assets).*)',
    ],
};
