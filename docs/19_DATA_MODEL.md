# Modelo de Datos: Tapicería Premium

## 1. Entidades Principales

### Lead (Captura de Clientes)
- `id`: UUID (PK, Unique)
- `email`: String (Not Null)
- `name`: String (Not Null)
- `phone`: String (Optional)
- `type`: Enum ('B2B', 'B2C')
- `message`: Text (Optional)
- `createdAt`: DateTime (Now)

### Fabric (Telas del Catálogo)
- `id`: UUID (PK, Unique)
- `name`: String (Not Null, Unique)
- `reference`: String (Not Null, Unique)
- `imageUrl`: String (Not Null)
- `category`: String (Not Null)
- `composition`: String (Optional)

## 2. Diagrama Entidad-Relación (ERD)

```mermaid
erDiagram
    LEAD {
        uuid id PK
        string email
        string name
        string phone
        string type
        text message
        datetime createdAt
    }
    FABRIC {
        uuid id PK
        string name
        string reference
        string imageUrl
        string category
        string composition
    }
```

## 3. Índices y Constraints
- **Índice**: `Lead(email)` para búsquedas rápidas de duplicados.
- **Índice**: `Fabric(reference)` para el buscador del catálogo.
- **Constraint**: `email` debe seguir formato `@`.
