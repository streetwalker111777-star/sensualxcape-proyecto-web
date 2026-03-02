# Runbook: Instalación y Setup

## Requisitos Previos
- Node.js 18.x o superior.
- npm o pnpm.

## Pasos de Instalación
1. **Configuración Inicial**:
   ```bash
   cd src/web
   npm install
   ```

2. **Variables de Entorno**:
   Copia `.env.example` a `.env.local` y rellena los valores:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `RESEND_API_KEY`

3. **Base de Datos**:
   Sincroniza el esquema de Prisma:
   ```bash
   npx prisma generate
   ```

4. **Desarrollo**:
   ```bash
   npm run dev
   ```

## Resolución de Problemas
- **Error de Node**: Asegúrate de usar la versión LTS.
- **Error de Prisma**: Verifica que la URL de la base de datos en el `.env` sea correcta.
