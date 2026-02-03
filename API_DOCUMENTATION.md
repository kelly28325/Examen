# AndesFin API - Documentación de Endpoints

## Base URL
```
http://localhost:3000/api
```

## Patrones de Diseño Implementados

### DTO Pattern (Data Transfer Objects)
- **CrearUsuarioDTO**: Valida datos para crear usuarios
- **ActualizarUsuarioDTO**: Valida datos para actualizar usuarios
- **CrearProductoFinancieroDTO**: Valida datos para crear productos
- **ActualizarProductoFinancieroDTO**: Valida datos para actualizar productos
- **CrearSimulacionDTO**: Valida datos para crear simulaciones
- **AgregarProductoASimulacionDTO**: Valida datos para agregar productos

### Repository Pattern
- **UsuarioRepository**: Abstracción para acceso a datos de usuarios
- **ProductoFinancieroRepository**: Abstracción para acceso a datos de productos
- **SimulacionRepository**: Abstracción para acceso a datos de simulaciones

### Service Pattern
- **UsuarioService**: Lógica de negocio de usuarios
- **ProductoFinancieroService**: Lógica de negocio de productos
- **SimulacionService**: Lógica de negocio de simulaciones

---

## Endpoints de Usuarios

### 1. Crear Usuario
**POST** `/usuarios`

**Request:**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "capitalDisponible": 10000
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Usuario creado exitosamente",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "capitalDisponible": "10000.00",
    "fechaCreacion": "2026-02-02T10:30:00.000Z"
  }
}
```

### 2. Obtener Usuario
**GET** `/usuarios/:id`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "capitalDisponible": "10000.00",
    "fechaCreacion": "2026-02-02T10:30:00.000Z"
  }
}
```

### 3. Obtener Todos los Usuarios
**GET** `/usuarios`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "nombre": "Juan Pérez",
      "email": "juan@example.com",
      "capitalDisponible": "10000.00",
      "fechaCreacion": "2026-02-02T10:30:00.000Z"
    }
  ],
  "total": 1
}
```

### 4. Actualizar Capital
**PUT** `/usuarios/:id/capital`

**Request:**
```json
{
  "nuevoCapital": 15000
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Capital actualizado exitosamente",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "capitalDisponible": "15000.00",
    "fechaCreacion": "2026-02-02T10:30:00.000Z"
  }
}
```

### 5. Descontar Capital
**POST** `/usuarios/:id/descontar`

**Request:**
```json
{
  "cantidad": 1000
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Capital descontado exitosamente",
  "data": {
    "capitalDisponible": "9000.00"
  }
}
```

### 6. Agregar Capital
**POST** `/usuarios/:id/agregar`

**Request:**
```json
{
  "cantidad": 5000
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Capital agregado exitosamente",
  "data": {
    "capitalDisponible": "15000.00"
  }
}
```

### 7. Eliminar Usuario
**DELETE** `/usuarios/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Usuario eliminado exitosamente"
}
```

---

## Endpoints de Productos Financieros

### 1. Crear Producto
**POST** `/productos`

**Request:**
```json
{
  "nombre": "Fondo Mutuo A",
  "descripcion": "Fondo de inversión en acciones",
  "porcentajeRetorno": 8.50,
  "costo": 100
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Producto creado exitosamente",
  "data": {
    "id": "650e8400-e29b-41d4-a716-446655440001",
    "nombre": "Fondo Mutuo A",
    "descripcion": "Fondo de inversión en acciones",
    "porcentajeRetorno": "8.50",
    "costo": "100.00",
    "activo": true,
    "fechaCreacion": "2026-02-02T10:30:00.000Z"
  }
}
```

### 2. Obtener Producto
**GET** `/productos/:id`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "650e8400-e29b-41d4-a716-446655440001",
    "nombre": "Fondo Mutuo A",
    "descripcion": "Fondo de inversión en acciones",
    "porcentajeRetorno": "8.50",
    "costo": "100.00",
    "activo": true,
    "fechaCreacion": "2026-02-02T10:30:00.000Z"
  }
}
```

### 3. Obtener Todos los Productos
**GET** `/productos?soloActivos=true`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "650e8400-e29b-41d4-a716-446655440001",
      "nombre": "Fondo Mutuo A",
      "descripcion": "Fondo de inversión en acciones",
      "porcentajeRetorno": "8.50",
      "costo": "100.00",
      "activo": true,
      "fechaCreacion": "2026-02-02T10:30:00.000Z"
    }
  ],
  "total": 1,
  "filtro": "Solo activos"
}
```

### 4. Actualizar Producto
**PUT** `/productos/:id`

**Request:**
```json
{
  "porcentajeRetorno": 9.50
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Producto actualizado exitosamente",
  "data": {
    "id": "650e8400-e29b-41d4-a716-446655440001",
    "porcentajeRetorno": "9.50"
  }
}
```

### 5. Desactivar Producto
**POST** `/productos/:id/desactivar`

**Response (200):**
```json
{
  "success": true,
  "message": "Producto desactivado exitosamente",
  "data": {
    "activo": false
  }
}
```

### 6. Activar Producto
**POST** `/productos/:id/activar`

**Response (200):**
```json
{
  "success": true,
  "message": "Producto activado exitosamente",
  "data": {
    "activo": true
  }
}
```

### 7. Calcular Ganancia Estimada
**POST** `/productos/:id/ganancia`

**Request:**
```json
{
  "capitalInvertido": 5000
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "productId": "650e8400-e29b-41d4-a716-446655440001",
    "capitalInvertido": 5000,
    "gananciaEstimada": "425.00"
  }
}
```

### 8. Eliminar Producto
**DELETE** `/productos/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Producto eliminado exitosamente"
}
```

---

## Endpoints de Simulaciones

### 1. Crear Simulación
**POST** `/simulaciones`

**Request:**
```json
{
  "usuarioId": "550e8400-e29b-41d4-a716-446655440000",
  "capitalDisponible": 50000
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Simulación creada exitosamente",
  "data": {
    "id": "750e8400-e29b-41d4-a716-446655440002",
    "usuarioId": "550e8400-e29b-41d4-a716-446655440000",
    "fechaSimulacion": "2026-02-02T10:30:00.000Z",
    "capitalDisponible": "50000.00",
    "gananciaTotalEstimada": "0.00",
    "productosSeleccionados": []
  }
}
```

### 2. Obtener Simulación
**GET** `/simulaciones/:id`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "750e8400-e29b-41d4-a716-446655440002",
    "usuarioId": "550e8400-e29b-41d4-a716-446655440000",
    "fechaSimulacion": "2026-02-02T10:30:00.000Z",
    "capitalDisponible": "50000.00",
    "gananciaTotalEstimada": "0.00",
    "productosSeleccionados": []
  }
}
```

### 3. Obtener Simulaciones por Usuario
**GET** `/simulaciones/usuario/:usuarioId`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "750e8400-e29b-41d4-a716-446655440002",
      "usuarioId": "550e8400-e29b-41d4-a716-446655440000",
      "fechaSimulacion": "2026-02-02T10:30:00.000Z",
      "capitalDisponible": "50000.00",
      "gananciaTotalEstimada": "0.00",
      "productosSeleccionados": []
    }
  ],
  "total": 1
}
```

### 4. Agregar Producto a Simulación
**POST** `/simulaciones/:id/productos`

**Request:**
```json
{
  "productoId": "650e8400-e29b-41d4-a716-446655440001",
  "capitalInvertido": 10000
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Producto agregado a la simulación exitosamente",
  "data": {
    "id": "750e8400-e29b-41d4-a716-446655440002",
    "usuarioId": "550e8400-e29b-41d4-a716-446655440000",
    "fechaSimulacion": "2026-02-02T10:30:00.000Z",
    "capitalDisponible": "40000.00",
    "gananciaTotalEstimada": "850.00",
    "productosSeleccionados": [
      {
        "id": "650e8400-e29b-41d4-a716-446655440001",
        "nombre": "Fondo Mutuo A",
        "capitalInvertido": "10000.00",
        "gananciaEstimada": "850.00"
      }
    ]
  }
}
```

### 5. Remover Producto de Simulación
**DELETE** `/simulaciones/:id/productos`

**Request:**
```json
{
  "productoId": "650e8400-e29b-41d4-a716-446655440001"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Producto removido de la simulación exitosamente",
  "data": {
    "id": "750e8400-e29b-41d4-a716-446655440002",
    "capitalDisponible": "50000.00",
    "productosSeleccionados": []
  }
}
```

### 6. Obtener Resumen de Simulación
**GET** `/simulaciones/:id/resumen`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "750e8400-e29b-41d4-a716-446655440002",
    "usuarioId": "550e8400-e29b-41d4-a716-446655440000",
    "fechaSimulacion": "2026-02-02T10:30:00.000Z",
    "capitalInicial": "50000.00",
    "capitalDisponible": "40000.00",
    "capitalInvertido": "10000.00",
    "gananciaTotalEstimada": "850.00",
    "cantidadProductos": 1,
    "productosSeleccionados": [
      {
        "id": "650e8400-e29b-41d4-a716-446655440001",
        "nombre": "Fondo Mutuo A",
        "capitalInvertido": "10000.00",
        "gananciaEstimada": "850.00"
      }
    ]
  }
}
```

### 7. Eliminar Simulación
**DELETE** `/simulaciones/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Simulación eliminada exitosamente"
}
```

---

## Códigos de Error

| Código | Descripción |
|--------|-------------|
| 200 | OK - Solicitud exitosa |
| 201 | Created - Recurso creado |
| 400 | Bad Request - Solicitud inválida o datos incompletos |
| 404 | Not Found - Recurso no encontrado |
| 500 | Internal Server Error - Error del servidor |

---

## Estructura del Proyecto

```
src/
├── app.js                    # Configuración principal
├── controllers/              # Lógica de manejo de requests
│   ├── UsuarioController.js
│   ├── ProductoController.js
│   ├── SimulacionController.js
│   └── index.js
├── services/                 # Lógica de negocio
│   ├── UsuarioService.js
│   ├── ProductoFinancieroService.js
│   ├── SimulacionService.js
│   └── index.js
├── entities/                 # Modelos de datos
│   ├── Usuario.js
│   ├── ProductoFinanciero.js
│   ├── Simulacion.js
│   └── index.js
├── repositories/             # Acceso a datos
│   ├── UsuarioRepository.js
│   ├── ProductoFinancieroRepository.js
│   ├── SimulacionRepository.js
│   └── index.js
├── dto/                      # Transfer objects
│   ├── UsuarioDTO.js
│   ├── ProductoFinancieroDTO.js
│   ├── SimulacionDTO.js
│   ├── UsuarioResponseDTO.js
│   ├── ProductoResponseDTO.js
│   ├── SimulacionResponseDTO.js
│   └── index.js
└── routes/                   # Configuración de rutas
    └── index.js
```
