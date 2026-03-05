# 15. Prototipo Hi-Fi e Interacciones (SensualXcape)

Este documento define las reglas de animaciones, motion design y manejo de estados UI para SensualXcape, manteniendo el aura *Dark Luxury*.

## 1. Motion Guidelines (Curvas y Duraciones)

La animación en SensualXcape debe sentirse "pesada", intencional y fluida. Nunca rebotante, juguetona ni excesivamente rápida. Inspirado en aperturas de puertas luxury y transiciones editoriales.

* **Curva Bezier Principal (Smooth Elegance)**: `cubic-bezier(0.2, 0.9, 0.2, 1)` // Salida rápida, entrada muy difuminada.
* **Curva para Microinteracciones (Snappy Luxury)**: `cubic-bezier(0.4, 0, 0.2, 1)` // Ease-in-out standard pero ajustado.

### Duraciones Base:
* **Micro (Hover, Focus, Tooltips)**: `120ms` - `220ms`
* **Macro (Reveal on scroll, Modal Open)**: `400ms` - `600ms`
* **Parallax o Hero Fades**: `800ms` - `1200ms`

## 2. Microinteracciones

* **Botones Primarios / Accents**: 
  - Al hacer hover: Ligero cambio a la variante `--accent-deep` (`#E50914`), un elevamiento muy sutil de escala `scale(1.02)` y un incremento del resplandor de su sombra interna (`inner shadow`).
* **Tarjetas de Slots / Anuncios**: 
  - Hover Reveal: Levantamiento en el eje Y (`translateY(-6px)`).
  - Un destello o reflejo sobre el borde (`1px solid var(--text-muted)` a `1px solid var(--accent)` al pasar el cursor para revelar "premium focus").
* **Inputs (Focus State)**: 
  - Transición del borde desde `--line` a `--accent` en `200ms`. 
  - Caret de texto rojo primario (`#C40000`).

## 3. Empty States (Estados Vacíos)

Un estado vacío no debe verse como un "error", sino como un "lienzo esperando exclusividad".
* **Dashboard Anunciante**: 
  - Título: *"Aún no posees espacios activos."*
  - Icono: Contorno desvanecido (opacity 20%) de un Slot o el Logo invertido.
  - CTA (Red): *"Explorar Inventario de Slots"*.
* **Moderación Admin**: 
  - Texto: *"El directorio está limpio. Todas las obras aprueban nuestro estándar."*
  - Icono: Un Check sutil grisáceo (`--text-muted`).

## 4. Loading y Error States

* **Loading Skeletons (Dark Mode)**:
  - Fondo de los skeletons: `#111111` con un brillo animado (shimmer) sutil hacia `#1a1a1a`. 
  - Sin contornos violentos (border-radius: 8px).
* **Spinners**:
  - Reservados solo para botones en submit. Reemplazados visualmente por el "Logo Stiletto" con pulso de opacidad cuando se carga la página completa (Age Gate -> Hero).
* **Error States (Muted Elegance)**:
  - Sin fondos rojos alarmantes; el fondo sigue siendo `#000000` o `#111111`.
  - Iconografía roja, y texto empático pero directo: *"Señal interrumpida. Intenta nuevamente."*
