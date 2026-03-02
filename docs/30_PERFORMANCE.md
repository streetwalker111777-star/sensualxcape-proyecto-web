# Optimización de Performance: Tapicería Premium

## 1. Estrategia de Imágenes (Critical)
- **Next/Image**: Uso obligatorio del componente `<Image />` de Next.js para todas las telas del catálogo.
- **Formatos**: Prioridad a **WebP** y **AVIF** servidos automáticamente por Vercel.
- **Lazy Loading**: Activado por defecto para todas las secciones debajo del fold (Catálogo, Proyectos, Formulario).
- **LCP Optimization**: El fondo del Hero se cargará con `priority` y `fetchPriority="high"`.

## 2. Code Splitting & Bundling
- **Dynamic Imports**: El Visor de Catálogo y el Formulario se cargarán dinámicamente si el bundle inicial supera los 150KB.
- **Font Optimization**: Google Fonts cargadas localmente vía `next/font` para evitar CLS (Cumulative Layout Shift).

## 3. Caching & Edge
- **Stale-While-Revalidate**: Las imágenes del catálogo se servirán con cabeceras de caché agresivas desde el CDN de Vercel/Supabase.
- **Gzip/Brotli**: Compresión activada en todas las respuestas de la API y assets estáticos.

## 4. Performance Budget
- **Lighthouse Focus**: Mantener < 1.0s de LCP.
- **Bundle Size**: JS total < 250kb tras compresión.
