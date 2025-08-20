## Wompi Tech Test – SPA + API (Hexagonal)

Aplicación full‑stack que implementa un flujo de pago con tarjeta (5 pantallas), respaldada por una API con arquitectura hexagonal (Ports & Adapters). Incluye Redux con persistencia, validaciones, Swagger y pruebas unitarias con Jest.

##imagenes
<img width="550" height="845" alt="1" src="https://github.com/user-attachments/assets/a14f1f44-d3e5-4a86-af81-94c4f7c29ba8" />

<img width="703" height="900" alt="2" src="https://github.com/user-attachments/assets/4930c7e0-25e9-43d0-958b-87850361cd82" />

<img width="654" height="884" alt="3" src="https://github.com/user-attachments/assets/0f46edd3-b515-4590-98d9-2301ed852e21" />

<img width="563" height="532" alt="4" src="https://github.com/user-attachments/assets/e161d7bf-0a45-4d3c-b223-cebb91de911f" />


### Demo local

- Frontend (Vite): `http://localhost:5173`
- Swagger Backend: `http://localhost:4000/docs`

### Flujo de pantallas

1. Página de producto →
2. Info de tarjeta/entrega →
3. Resumen →
4. Estado final →
5. Página de producto (stock actualizado)

---

## Requisitos

- Node.js 18+ (recomendado 20+)
- npm 9+

## Estructura

```
frontend/   # React + Vite + Redux Toolkit + redux-persist + Tailwind
backend/    # NestJS + Prisma (SQLite) + Swagger
```

## Backend

### Instalación

```bash
cd backend
npm install
```

### Variables de entorno

Crear `backend/.env`:

```bash
DATABASE_URL=file:./dev.db
# Wompi UAT (puedes usar las llaves de sandbox que compartieron)
WOMPI_PUBLIC_KEY=
WOMPI_PRIVATE_KEY=
WOMPI_BASE_URL=https://api-sandbox.co.uat.wompi.dev/v1
```

### Base de datos (Prisma + SQLite)

```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
npm run db:seed
```

### Ejecutar API

```bash
cd backend
npm run start:dev
# Escucha en http://localhost:4000 (prefijo /api)
```

### Endpoints principales (Swagger en /docs)

- `POST /api/transactions` → crea transacción PENDING
- `POST /api/transactions/:id/complete` → completa pago
- `GET  /api/transactions/:id` → consulta estado

Notas:

- La integración contra Wompi está implementada como adaptador y actualmente simula aprobación para la prueba técnica. El adaptador real se conecta en `backend/src/infrastructure/gateways/wompi.gateway.ts` (puerto de `PaymentGatewayPort`). Basta con cambiar esa clase para consumir Wompi UAT (tokenización + transacción) usando las llaves del `.env`.
- Stock y productos se persisten con Prisma. El seed crea productos dummy con SKU `sku-001`, `sku-002`.

### Arquitectura (Hexagonal / Ports & Adapters)

- Dominio y casos de uso: `backend/src/domain/*`
- Puertos (interfaces de dominio): `backend/src/domain/ports.ts`
- Adaptadores infraestructura:
  - Prisma repos: `backend/src/infrastructure/repositories/*`
  - Pasarela Wompi: `backend/src/infrastructure/gateways/wompi.gateway.ts`
- Orquestación HTTP (controladores): `backend/src/transactions/*`

### Validaciones y resiliencia

- El caso de uso valida stock, monto y estados de transacción.
- Después de pagar, el frontend hace polling a `GET /api/transactions/:id` hasta estado final.

### Pruebas backend

```bash
cd backend
npm run test:cov
```

Cobertura actual: casos de uso cubiertos; para llegar a >80% global, agregar pruebas a repositorios/adaptadores/controladores. El proyecto ya incluye Jest configurado.

## Frontend (SPA)

### Instalación y ejecución

```bash
cd frontend
npm install
npm run dev
# http://localhost:5173
```

### Estado global y persistencia

- Redux Toolkit + `redux-persist` guardan el progreso (tarjeta/entrega/tx) para recuperación tras refresh.

### Validaciones UX

- Detección de marca (VISA/MasterCard) y validación Luhn.
- Zod valida tarjeta y entrega antes de habilitar "Continue".

Tarjetas de prueba válidas (estructura):

- VISA: `4111111111111111`
- MasterCard: `5555555555554444`

### Proxy a la API

Vite reenvía `/api/*` → `http://localhost:4000` (ver `frontend/vite.config.ts`).

### Pruebas frontend

```bash
cd frontend
npm test -- --coverage
```

Cobertura >80% (utils y slices). Puedes extender con pruebas de componentes.

## Seguridad

- Los datos de la tarjeta NO se almacenan; el adaptador de pasarela está aislado detrás de un puerto.
- Variables sensibles van en `.env` (no versionar).

## Cómo cambiar a integración Wompi UAT real

1. Completa llaves en `backend/.env` (PUBLIC/PRIVATE/BASE_URL).
2. Implementa en `src/infrastructure/gateways/wompi.gateway.ts`:
   - Obtener `acceptance_token`.
   - Tokenizar tarjeta.
   - Crear transacción con el token.
3. Deja el resto intacto: el caso de uso consume solo el puerto `PaymentGatewayPort`.

## Comandos útiles

```bash
# Matar proceso que ocupa el puerto 4000 en Windows PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 4000 -State Listen | Select-Object -First 1 -Expand OwningProcess) | Stop-Process -Force
```

## Criterios de aceptación cubiertos

- SPA móvil/responsive con 5 pantallas.
- Redux + persistencia y recuperación de estado.
- Resumen con monto, cargo base y envío; botón Pagar.
- API con arquitectura hexagonal, Prisma, Swagger.
- Stock y transacciones persistidas; seed de productos.
- Pruebas unitarias: frontend >80% (backend preparado, con casos de uso cubiertos y base para completar >80% global).
