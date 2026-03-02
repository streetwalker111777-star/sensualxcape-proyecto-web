# Manual de Estándares de Ingeniería

## 1. Convenciones de Nomenclatura (Naming)
- **Archivos y Directorios**: `kebab-case` (ej: `user-profile.tsx`).
- **Componentes (React/Next.js)**: `PascalCase` (ej: `UserProfile.tsx`).
- **Funciones y Variables**: `camelCase` (ej: `getUserData()`).
- **Constantes**: `UPPER_SNAKE_CASE` (ej: `API_URL`).

## 2. Política de Git y Commits
- **Flujo**: Trunk-Based Development.
- **Commits**: Seguir el estándar **Conventional Commits**:
  - `feat`: Nueva funcionalidad.
  - `fix`: Corrección de errores.
  - `chore`: Tareas de mantenimiento.
  - `docs`: Cambios en documentación.
- **Ramas**: Prefijos `feature/`, `fix/`, `hotfix/`.

## 3. Calidad y Performance
- **Performance Budgets**: Lighthouse CI score > 90 en todos los apartados.
- **Bundle Size**: First Load JS < 200kb.
- **Accesibilidad**: Cumplimiento estricto de **WCAG 2.1 AA**.

## 4. Revisión de Código (PRs)
- Ningún PR será fusionado si no cumple con la checklist obligatoria y pasa todos los tests automatizados.
- Se prohíbe el uso de `any` en TypeScript.
