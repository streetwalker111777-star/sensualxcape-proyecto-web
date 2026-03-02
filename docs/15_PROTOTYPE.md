# Prototipo Hi-Fi e Interacciones: Tapicería Premium

## 1. Micro-interacciones Globales
- **Hover en CTAs (Botones)**: Transición suave de 0.3s. El fondo cambia de `Black` a `Antique Gold` (#C5A059). El texto se mantiene en alto contraste.
- **Scroll Reveal**: Elementos de texto e imágenes aparecen con un ligero "fade-in" up (desplazamiento de 20px) al entrar en el viewport.
- **Header Stickiness**: El header se vuelve translúcido (glassmorphism ligero) al hacer scroll hacia abajo para mantener el enfoque en el contenido sin perder la navegación.

## 2. Comportamiento del Visor de Catálogo (Organismo Core)
- **Selección de Tela**: 
  - Al hacer click en una miniatura, la imagen principal del visor cambia mediante un efecto de "cross-dissolve" (fundido cruzado) de 0.5s.
  - La miniatura activa muestra un borde `Antique Gold` de 2px.
- **Zoom Inmersivo**: Al pasar el ratón sobre la imagen principal, se activa un zoom suave para apreciar el detalle de la trama (hilos y textura).
- **Carga (Skeletons)**: Mientras las imágenes de alta resolución cargan, se mostrarán bloques con un pulso suave en gris claro (`#F5F5F5`).

## 3. Transiciones de Formulario
- **Validación de Input**: El borde inferior del input cambia a `Antique Gold` si es válido y a `Red` si es erróneo, con un mensaje que aparece con slide-down.
- **Feedback de Envío**: Tras pulsar "Enviar", el botón muestra un estado de `loading` (spinner minimalista) antes de mostrar el mensaje de éxito "Catálogo enviado con éxito".

## 4. Navegación B2B vs B2C
- Al entrar, una sutil animación de entrada destaca las dos opciones de interés (Hoteles / Particulares) mediante cambios en el peso tipográfico al hacer hover.
