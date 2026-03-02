# Seguridad por Diseño: Tapicería Premium

## 1. Protección de la API (Edge Security)
- **Rate Limiting**: Máximo 5 solicitudes de creación de lead por minuto por IP para evitar spam masivo.
- **CORS**: Configurado para permitir únicamente peticiones desde el dominio oficial y entornos de staging autorizados.
- **Sanitización**: Validación estricta de payloads con **Zod** para prevenir Inyección SQL y XSS.

## 2. Seguridad en el Navegador
- **Content Security Policy (CSP)**:
  - `default-src 'self'`
  - `img-src 'self' data: https://supabase.co`
  - `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`
- **Cabeceras HTTP**:
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`

## 3. Manejo de Datos Sensibles (PII)
- Los emails de los leads se cifran en tránsito (TLS 1.3).
- Implementación de la Skill #58 (GDPR) desde el inicio: Los logs no guardarán datos PII sin enmascarar.

## 4. Auditoría
- Registro de intentos de acceso fallidos y picos anómalos de tráfico en el dashboard de Vercel/Supabase.
