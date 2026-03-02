# SEO Técnico: Tapicería Premium

## 1. Metadatos Globales
- **Título**: Dinámico por página/sección. Base: `Tapicería Premium | Maestría Tradicional`.
- **Descripción**: Orientada a palabras clave de intención: "tapicería de alta gama", "proyectos contract hoteles", "telas exclusivas".
- **Open Graph / Twitter**: Imágenes de card personalizadas de 1200x630px mostrando el catálogo.

## 2. Indexación y Rastreo
- **Sitemap**: Generado automáticamente vía `next-sitemap` o `app/sitemap.ts`.
- **Robots.txt**: 
  - `Allow: /`
  - `Disallow: /api/`
  - `Sitemap: https://tapiceriapremium.com/sitemap.xml`
- **Canonical Tags**: Implementadas en todas las rutas para evitar duplicidad.

## 3. SEO Estructural
- **Jerarquía H1-H6**: Un solo H1 en el Hero. H2 para secciones principales. H3 para nombres de telas.
- **Alt Text**: Generación automática de alts descriptivos para el catálogo: `Tela [Nombre] - [Referencia] - Tapicería Premium`.
- **JSON-LD (Structured Data)**: Esquema de `LocalBusiness` y `Product` para el catálogo.

## 4. Velocidad como factor SEO
- Seguimiento estricto de los **Core Web Vitals** para posicionar por encima de competidores con webs lentas.
