# Análisis de Sitios Web de Referencia (SensualXcape)

Basado en la directriz de la skill `web-reference-sites` y el escrutinio de las plataformas listadas, se extraen las siguientes directrices y patrones arquitectónicos que aplicaremos estrictamente en el desarrollo de la interfaz de SensualXcape.

## 1. Estructura de Landing y Jerarquía Visual

**Referencias Analizadas:**
- *Vicetemple (Adult Website Design)*
- *Escort VIP Mallorca*

**Patrones Extraídos para SensualXcape:**
- **Hero Inmersivo con Overlay:** El Hero Section usa una imagen o fondo oscuro dominante con un gradiente oscuro hacia abajo para garantizar legibilidad del texto. En nuestro caso, aplicaremos un mix con el logo stiletto X y el parallax.
- **División Clara de Confianza:** Justo después del Hero, se establece una sección de texto en 3 columnas o "cards" explicando ventajas, privacidad y anonimato. 
- **Sticky Header (Transparente a Sólido):** La navegación principal se mantiene encima como un header semitransparente que se vuelve de color sólido (`--surface`) al hacer scroll.

## 2. Organización de Contenido y Layout de Perfiles (Marketplace)

**Referencias Analizadas:**
- *EuroGirlsEscort (Marketplace & Categorías)*
- *Elite Escort Madrid*
- *Vicetemple ModelX Theme*

**Patrones Extraídos para SensualXcape:**
- **Sidebar Filters (Desktop) / Collapse Filter (Mobile):** El lado izquierdo en la vista de listado contendrá facetas de búsqueda (tipo de espacio, categorías).
- **Feed Modular / Masonry o Grid 4-Columnas:** 
  - La visualización principal será un grid de tarjetas ricas en multimedia.
  - *EuroGirls* usa grillas densas. Nosotros buscaremos un punto intermedio: 3 o 4 columnas en Desktop para destacar la calidad de las imágenes "editoriales".
  - **Thumbnail UI:** Imagen de alta calidad (aplicaremos blur condicional según preferencias de privacidad) ocupando el 80% de la card. El 20% inferior tiene fondo solido (nuestro `--surface`) con nombre/título y micro-etiquetas.
- **Micro-Interacciones en Tarjetas:** 
  - Efecto "Hover Lift" en la tarjeta completa.
  - Cambio sutil en opacidad o revelación de íconos de acción ("Ver Detalle", "Reportar") al posar el ratón.

## 3. Arquitectura Legal y de Edad (Compliance)

**Patrones Extraídos:**
- **Age Gate Obligatorio (Full Screen Modal):** El modelo bloquea el total de la pantalla. No hay botón de cerrar (`x`), la única salida legal es el CTA "Soy mayor de 18 / Entrar" o "Salir".
- **Footer Gringo / Legal:** El pie de página contendrá obligatoriamente sellos de verificación y descargos de responsabilidad explícitos y un menú estructurado con Políticas (Terms of Service, Privacy, 2257/DMCA equivalentes simulados).

## 4. Adaptación a Reglas del Proyecto (SensualXcape)

A diferencia de los sitios explícitos, SensualXcape filtrará estilísticamente todos estos flujos visuales reemplazando los esquemas por nuestra paleta *Dual Theme* oscura y elegante, evitando imágenes explícitas en el prototipo y operando bajo un workflow de moderación ("alquiler de espacios controlados") en vez de un simple registro abierto.
