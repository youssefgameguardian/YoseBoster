# YoseBooster

Plataforma full‑stack para vender servicios automatizados de promoción en redes sociales.

## Tech stack

- **Backend**: Node.js + Express, MongoDB (Mongoose), JWT, Passport (Google OAuth), PayPal Checkout SDK, Axios.
- **Frontend**: React 18 (CRA), React Router, i18next (ES/EN/AR), @paypal/react-paypal-js, Axios.

## Estructura

yosebooster/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
├── .env.example
└── README.md

## Variables de entorno

Copia `.env.example` a un archivo `.env` en la raíz del proyecto y rellena tus datos reales:

- `MONGODB_URI`
- `JWT_SECRET`
- `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET`
- `JAP_API_KEY`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`
- `FRONTEND_URL`

## Desarrollo local

En una terminal:

```bash
cd backend
npm install
npm run dev
```

En otra terminal:

```bash
cd frontend
npm install
npm start
```

- El frontend (CRA) corre en `http://localhost:3000`
- El backend corre en `http://localhost:5000`
- Gracias a `"proxy": "http://localhost:5000"` en `frontend/package.json`, las llamadas a `/api/...` se redirigen al backend en desarrollo.

## Flujo básico

1. El usuario se registra / inicia sesión (email+password o Google).
2. El frontend carga `/api/services`, que se sincroniza con JustAnotherPanel y aplica un 20% de margen.
3. El usuario crea una orden (`/api/orders/create`).
4. Se crea una orden PayPal (`/api/payments/create-paypal-order`) y se muestra el botón de pago.
5. Cuando PayPal confirma el pago, el backend captura el pago y llama a JAP (`action=add`).
6. El usuario puede ver el estado en el panel (`/api/orders/history` + `/api/orders/status/:id`).

Recuerda cambiar todas las claves falsas por credenciales reales antes de ponerlo en producción.
