# Arquitectura del Sistema: Tapicería Premium

## 1. Patrón Arquitectónico: Serverless / Jamstack
El sistema se basa en una arquitectura de "Desacoplamiento Front-Back" aprovechando los Server Components de Next.js para el renderizado híbrido (SSR/SSG).

## 2. Diagrama de Infraestructura (Mermaid)

```mermaid
graph TD
    User((Usuario)) --> Vercel[Vercel Edge Network]
    Vercel --> NextFront[Next.js App Router]
    NextFront --> EdgeCache[Edge Image Optimization]
    NextFront --> APIRoutes[Next.js API Routes]
    APIRoutes --> DB[(Supabase PostgreSQL)]
    APIRoutes --> Email[Resend API]
    APIRoutes --> Storage[Supabase Storage - PDF/Images]
```

## 3. Límites e Interacciones
- **Frontend-Backend**: Comunicación vía `Server Actions` de Next.js para formularios (mayor seguridad y simplicidad).
- **Storage**: Las imágenes pesadas se sirven vía CDN de Supabase con transformaciones automáticas de tamaño.

## 4. Estrategia de Escalabilidad
- **Horizontal**: Garantizada por la arquitectura Serverless de Vercel/Next.js.
- **Vertical**: Ajuste de tiers en Supabase si el volumen de leads B2B crece exponencialmente.
