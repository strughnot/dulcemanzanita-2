# 🍰 DulceManzanita — Full-Stack Pastry Shop

Aplicación completa para pastelería artesanal con configurador de pasteles, carrito y envío automático por WhatsApp.

---

## Stack

| Capa      | Tecnología                                         |
|-----------|----------------------------------------------------|
| Backend   | NestJS 10 + TypeORM + SQLite (→ Postgres en prod)  |
| Frontend  | React 18 + TypeScript + Vite                       |
| Estado    | Zustand (carrito) + TanStack Query (servidor)      |
| Estilos   | CSS Modules + Google Fonts                         |
| API Docs  | Swagger auto-generado                              |
| Mensajería| WhatsApp link wa.me/ + Business Cloud API opcional |

---

## Estructura

```
dulcemanzanita/
├── backend/
│   └── src/
│       ├── config/           → Variables de entorno (ConfigModule)
│       ├── catalog/          → GET /api/v1/catalog  (tamaños, sabores…)
│       │   ├── catalog.data.ts    ← fuente única de verdad
│       │   ├── catalog.service.ts
│       │   ├── catalog.controller.ts
│       │   └── catalog.module.ts
│       ├── orders/           → CRUD /api/v1/orders
│       │   ├── dto/               ← validación con class-validator
│       │   ├── entities/          ← TypeORM entity + enum de estados
│       │   ├── orders.service.ts  ← recalculo server-side de precios
│       │   ├── orders.controller.ts
│       │   └── orders.module.ts
│       └── whatsapp/         → Constructor de mensajes + Cloud API
│
└── frontend/
    └── src/
        ├── components/
        │   ├── Layout/       → Navbar, Hero, Footer
        │   ├── Builder/      → 6 pasos separados + resumen sticky
        │   ├── Cart/         → CartPanel + CartItem
        │   └── ui/           → PickCard, WhatsAppFloat (reutilizables)
        ├── hooks/            → useBuilder, useCatalog, useOrder
        ├── services/         → api.service.ts (axios) + whatsapp.service.ts
        ├── store/            → Zustand cart (persistido en localStorage)
        ├── types/            → Interfaces TypeScript compartidas
        └── utils/            → Formateo de precios
```

---

## 🚀 Correr el proyecto

### 1. Backend

```bash
cd backend
cp .env.example .env      # editar WHATSAPP_PHONE_NUMBER
npm install
npm run start:dev          # http://localhost:3000
```

Swagger docs → http://localhost:3000/docs

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev                # http://localhost:5173
```

---

## 📱 Integración WhatsApp

### Opción A — Link wa.me (default, sin configuración)
Al crear un pedido, el backend genera un link `wa.me/` con el mensaje ya formateado. El frontend lo abre automáticamente.

### Opción B — WhatsApp Business Cloud API (opcional)
```env
# backend/.env
WHATSAPP_API_URL=https://graph.facebook.com/v18.0/TU_PHONE_ID/messages
WHATSAPP_API_TOKEN=tu_access_token
```
Ver: https://developers.facebook.com/docs/whatsapp/cloud-api

---

## 🔐 Decisiones clave de seguridad

- **Precios recalculados en el servidor** — `OrdersService.recalculateTotal()` nunca confía en el total enviado por el cliente.
- **ValidationPipe global** — `whitelist: true` + `forbidNonWhitelisted: true` rechaza campos inesperados.
- **CORS restringido** — Solo permite el origin del frontend (configurable por env).

---

## 📈 Roadmap de escalabilidad

- [ ] Migrar SQLite → PostgreSQL (`typeorm.config.ts`)
- [ ] Agregar JWT + Guards para dashboard de admin
- [ ] Webhook de estado de WhatsApp
- [ ] Upload de imágenes por pastel (Multer + S3)
- [ ] Email de confirmación (NestJS Mailer)
- [ ] Deploy: Railway (backend) + Vercel (frontend)
