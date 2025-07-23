# Prueba Técnica: Aplicación Fullstack con Next.js

## Estructura de carpetas

charts-dashboard/
├── public/
│   └── assets/               # Imágenes, logos, íconos
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Layout principal con <html>, <body>, etc.
│   │   ├── page.tsx          # Página raíz (puede redirigir a /login o dashboard)
│   │   ├── login/
│   │   │   └── page.tsx      # Página de login
│   │   ├── dashboard/
│   │   │   └── page.tsx      # Página de dashboard con gráficas + tabla
│   │   ├── api/              # (opcional) API routes como /api/stats
│   │   ├── styles/
│   │   │   ├── main.scss     # Entrada de SCSS global
│   │   │   ├── _variables.scss # Variables (colores, fuentes, breakpoints)
│   │   │   ├── _reset.scss # CSS reset
│   │   │   ├── _typography.scss # Estilos tipográficos (opcional)
│   │   │   └── _globals.scss       # Estilos generales no asociados a componentes
│   │   └── lib/              # Firebase, hooks, utils, etc.
│   │       ├── firebase.ts
│   │       └── helpers.ts
│   ├── components/
│   │   ├── LoginForm/
│   │   │   ├── LoginForm.tsx
│   │   │   └── LoginForm.module.scss
│   │   ├── Chart/
│   │   ├── Table/
│   │   └── Button/
│   └── types/
│       └── index.ts          # Interfaces y tipos globales
├── datasets/                 # `statisticalData.json`
├── .env.local                # Claves Firebase, etc.
├── next.config.js
├── package.json
└── README.md


