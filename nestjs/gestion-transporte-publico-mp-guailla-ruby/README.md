# Gestión de Transporte Público — mp_guailla_ruby

Backend académico desarrollado con NestJS para practicar módulos, controladores, servicios, DTOs, validaciones, parámetros, query params y operaciones CRUD.

## Ejecutar

```bash
npm install
npm run start:dev
```

La API queda disponible en `http://localhost:3000/api`.

Los datos se guardan en memoria y se reinician cuando se apaga el servidor.

## Endpoints

Todos los recursos tienen:

| Método | Ruta | Uso |
|---|---|---|
| POST | `/api/buses` | Crear bus |
| GET | `/api/buses` | Listar buses; acepta `?operativo=true&marca=Toyota` |
| GET | `/api/buses/:id` | Consultar un bus |
| PATCH | `/api/buses/:id` | Actualizar parcialmente |
| DELETE | `/api/buses/:id` | Eliminar |

Los mismos métodos están disponibles para `/conductores`, `/rutas` y `/paradas`.

Filtros adicionales:

- Conductores: `GET /api/conductores?activo=true`
- Rutas: `GET /api/rutas?activa=true&buscar=centro`
- Paradas: `GET /api/paradas?activa=false`

## Ejemplos de cuerpos

### Crear bus

```json
{
  "placa": "PBA-1234",
  "marca": "Toyota",
  "modelo": "Coaster",
  "anio": 2022,
  "capacidad": 40,
  "operativo": true
}
```

### Crear conductor

```json
{
  "nombre": "Ruby Guailla",
  "documento": "1234567890",
  "correo": "ruby@example.com",
  "licencia": "TIPO-D",
  "activo": true
}
```

### Crear ruta

```json
{
  "codigo": "R01",
  "nombre": "Centro - Terminal",
  "origen": "Centro",
  "destino": "Terminal",
  "distanciaKm": 12,
  "activa": true
}
```

### Crear parada

```json
{
  "codigo": "P001",
  "nombre": "Parque Central",
  "direccion": "Av. Principal y Calle 1",
  "activa": true
}
```
