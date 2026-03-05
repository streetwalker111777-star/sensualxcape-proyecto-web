import { PricingConfig } from "@/components/ui/PricingConfig";

export const metadata = {
    title: "Alquila tu Espacio | SensualXcape",
    description: "Sé parte del directorio más exclusivo. Escoge tu slot y mantén el control total de tu publicidad.",
};

export default function RentSpacePage() {
    return (
        <div className="flex flex-col min-h-screen pt-20">

            {/* Intro Header */}
            <section className="px-4 py-16 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold font-serif md:text-5xl text-[var(--accent)] mb-4">
                    Publica en SensualXcape
                </h1>
                <p className="max-w-2xl mx-auto text-lg text-[var(--text-main)]/70">
                    Nuestro modelo de Slots garantiza visibilidad justa y de alto retorno.
                    Selecciona el plan que se adapte a ti. Todos los perfiles pasan por
                    estricta verificación de seguridad (Age & Identity).
                </p>
            </section>

            {/* Pricing / Slots */}
            <PricingConfig />

            {/* Mini FAQ */}
            <section className="px-4 py-24 mx-auto max-w-4xl sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold font-serif text-[var(--text-main)] mb-8 text-center">
                    Preguntas Frecuentes de Anunciantes
                </h2>
                <div className="space-y-6">
                    <div className="p-6 border rounded-lg bg-[var(--surface)] border-[var(--line)]">
                        <h3 className="font-bold text-[var(--text-main)] mb-2">¿Cómo funciona la moderación?</h3>
                        <p className="text-sm text-[var(--text-main)]/60">
                            Después de alquilar un Slot y subir tu contenido, este entra en estado "Pendiente".
                            Nuestro equipo revisará que no haya contenido explícito y cumpla las directrices editorial-sensual en menos de 2 horas.
                        </p>
                    </div>
                    <div className="p-6 border rounded-lg bg-[var(--surface)] border-[var(--line)]">
                        <h3 className="font-bold text-[var(--text-main)] mb-2">¿Puedo cancelar o cambiar fotos?</h3>
                        <p className="text-sm text-[var(--text-main)]/60">
                            Sí. Tienes acceso a un panel privado para rotar imágenes, que pasarán por un re-check automatizado de moderación (MCP visual).
                        </p>
                    </div>
                </div>
            </section>

        </div>
    );
}
