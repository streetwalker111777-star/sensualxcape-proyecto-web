# Selección de Stack Tecnológico: Tapicería Premium

## 1. Frontend & Core
- **Framework**: **Next.js 14+ (App Router)**.
  - *Justificación*: SEO out-of-the-box, optimización de imágenes nativa (Next/Image) crítica para el visor de telas, y excelente soporte para Server Components.
- **Styling**: **Tailwind CSS**.
  - *Justificación*: Velocidad de desarrollo, consistencia con el Design System y bundle size optimizado mediante PurgeCSS.
- **Animaciones**: **Framer Motion**.
  - *Justificación*: Implementación sencilla de las micro-interacciones y fundidos cruzados definidos en el prototipo.

## 2. Backend & Data
- **API**: **Next.js API Routes (Serverless)**.
  - *Justificación*: Bajo costo y escalabilidad automática para una landing page de captura de leads.
- **DB (Pre-lead Storage)**: **Supabase (PostgreSQL)**.
  - *Justificación*: Rapidez de configuración (BaaS), excelente free-tier y robustez para almacenar leads y metadatos del catálogo.
- **ORM**: **Prisma**.
  - *Justificación*: Type-safety absoluto en las consultas de base de datos.

## 3. Infraestructura & Servicios
- **Hosting/CDN**: **Vercel**.
  - *Justificación*: Integración nativa con Next.js, despliegue global automático y excelente manejo de imágenes en el borde (Edge).
- **Email Provider**: **Resend**.
  - *Justificación*: Developer experience superior para el envío del catálogo PDF y notificaciones de lead.
- **Storage**: **Vercel Blob** o **Supabase Storage**.
  - *Justificación*: Almacenamiento optimizado para los archivos del catálogo PDF y las imágenes originales de telas.

## 4. Costes y Escalabilidad
- **MVP**: 0€ (usando free-tiers de Vercel + Supabase + Resend).
- **Escala**: Crecimiento lineal basado en tráfico y almacenamiento.
