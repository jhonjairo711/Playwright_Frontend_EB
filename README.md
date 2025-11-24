# Prueba Frontend EB

Pruebas automatizadas con Playwright para validar el flujo de reserva de hoteles.

## Requisitos

- Node.js (v14 o superior)
- npm

## Instalación

```bash
npm install
```

## Ejecución

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar en modo UI (recomendado para debugging)
npm run test:ui

# Ejecutar en modo debug
npm run test:debug
```

## Estructura

```
tests/
├── booking.spec.ts        # Test de reserva de hotel
└── failed_login.spec.ts   # Test de login fallido
```

## Tests

**booking.spec.ts** - Flujo completo de reserva con filtros:
- Navega a la página de hoteles
- Selecciona ubicación (Londres)
- Selecciona fechas de entrada y salida
- Completa datos de habitaciones, adultos y niños
- Realiza búsqueda de hoteles
- Busca y selecciona un hotel que cumpla: precio > $200 USD y rating ≥ 3 estrellas
- Maneja paginación si es necesario
- Verifica que la reserva fue exitosa

**failed_login.spec.ts** - Validación de login fallido:
- Navega a la página de hoteles
- Abre el formulario de login
- Ingresa credenciales inválidas (email: failed@mail.com, password: juanes111)
- Completa el captcha
- Intenta enviar el formulario
- Verifica que el login falla y el formulario permanece visible
