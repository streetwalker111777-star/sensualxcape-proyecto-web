# Contratos de API: Tapicería Premium

## 1. Endpoints de la API (/api/v1)

### Leads
- **POST `/leads`**: Crea un nuevo lead desde el formulario.
  - **Payload**: `{ "name": string, "email": string, "phone"?: string, "type": "B2B"|"B2C", "message"?: string }`
  - **Success (201)**: `{ "id": uuid, "status": "success" }`

### Catálogo
- **GET `/fabrics`**: Obtiene la lista de telas para el visor.
  - **Query Params**: `category=val`, `search=ref`
  - **Success (200)**: `Array<{ id, name, reference, imageUrl, category }>`

## 2. Respuestas de Error Estándar
```json
{
  "error": {
    "code": "BAD_REQUEST",
    "message": "Descripción legible del error",
    "details": []
  }
}
```

## 3. Versionado
- Base URL: `/api/v1`
- Formato: JSON (UTF-8).
