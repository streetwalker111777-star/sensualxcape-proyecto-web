# Supuestos y Asunciones (ASSUMPTIONS)

Basado en la lectura de las reglas de diseño (SensualXcape) y las especificaciones técnicas del workspace (Next.js, Supabase, Vercel), se han asumido los siguientes puntos para la implementación de la plataforma de alquiler de espacios (ads/slots):

1. **Stack Base Reutilizado**: Se asume el uso de **Next.js 14+ (App Router)**, **Tailwind CSS**, **Framer Motion**, y **Supabase** (PostgreSQL + Auth + Storage), manteniendo coherencia con los lineamientos técnicos encontrados.
2. **Modelo de "Espacio Alquilado"**: Un cliente alquila un "slot" o "listing". Se asume que habrá slots fijos en la UI (ej. Hero, Cards patrocinadas) con un estado temporal (fecha de inicio y fin).
3. **Flujo de Pagos**: Se integrará **Stripe** como plataforma de pago, a través de un cliente simulado como MCP o su respectivo SDK para el manejo transaccional de los espacios publicitarios.
4. **Verificación de Edad y Moderación**: Se asume que el *Age Gate* es estrictamente de UI inicial (basado en cookies/local storage) y que toda moderación de contenido (imágenes/perfiles) pasará por un estado manual (`pending` -> `approved`) validado por un administrador en el Dashboard.
5. **Almacenamiento de Multimedia**: Se usarán buckets de Supabase Storage. Se asume que los videos/imágenes contarán con restricciones estrictas de peso y formato gestionadas a nivel de servidor y cliente.
6. **Manejo de MCPs**: Se desarrollarán wrappers locales para la DB/Analytics y moderación. Para los pagos, se estructurará la integración con Stripe MCP.
7. **Emails Transaccionales**: Se asume el uso de **Resend** para notificaciones del sistema (rechazo/aprobación de contenido, alertas de caducidad de slots).
8. **Seguridad y Cumplimiento**: Las políticas de privacidad y los textos legales serán placeholders funcionales, pero la lógica de consentimiento de cookies y el rate-limiting se implementarán a nivel de middleware.
9. **Despliegue y Base de Datos**: Está confirmado el despliegue oficial usando la plataforma de **Supabase**. El Dashboard (`/admin`) se incluirá dentro del mismo Next.js protegiedo sus rutas.
10. **Activos Gráficos**: Las imágenes sugerentes y el logo (X con stiletto heels) requeridos en el mock visual serán placeholders renderizados por CSS o imágenes de stock legales obtenidas en el proceso.
