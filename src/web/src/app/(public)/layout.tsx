import { AgeGate } from "@/components/ui/AgeGate";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/ui/CookieBanner";

// This layout wraps only PUBLIC pages (landing, login, register, rent-space).
// Admin and Dashboard routes have their own layouts and do NOT inherit this.
export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <AgeGate />
            <Header />
            <main className="flex-1 flex flex-col w-full">
                {children}
            </main>
            <Footer />
            <CookieBanner />
        </>
    );
}
