# Estrategia de Repositorio: Tapicería Premium

## 1. Estructura del Proyecto
Utilizaremos una estructura basada en el Next.js App Router dentro de la carpeta `src/web`:
- `src/app`: Rutas y Server Components.
- `src/components`: UI Components (Atomic Design).
- `src/lib`: Utilidades, clientes de API y lógica compartida.
- `src/styles`: Tokens y tailwind config.

## 2. Flujo de Trabajo (Git)
- **Main**: Rama de producción protegida.
- **Develop**: Rama de integración.
- **Feature/Fix**: Ramas temporales para tareas específicas.

## 3. Despliegue Automático
- Cada commit a `main` dispara un despliegue a Producción en Vercel.
- Cada Pull Request genera un entorno de "Preview" único.
