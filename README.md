# DevQuiz

Plataforma interactiva de quizzes técnicos para developers. JavaScript, Python, SQL, Git, Docker y Algoritmos.

## Demo

[devquiz.vercel.app](https://devquiz.vercel.app)

## Características

- 100+ preguntas técnicas en 6 categorías
- Sistema de puntuación con multiplicadores por velocidad y rachas
- Ranking global
- Modo oscuro
- Animaciones fluidas con Framer Motion
- Estadísticas detalladas con gráficas
- Autenticación GitHub

## Tecnologías

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand
- Supabase (PostgreSQL + Auth)
- Recharts

## Instalación

```bash
git clone https://github.com/reiden26/DevQuiz.git
cd DevQuiz
cp .env.local.example .env.local
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Configuración

### Supabase

1. Crear proyecto en [supabase.com](https://supabase.com)
2. Ejecutar `supabase/migrations/001_initial.sql` en SQL Editor
3. Configurar GitHub OAuth en Authentication > Providers
4. Copiar URL y anon key a `.env.local`

### Variables de entorno

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## Deploy

```bash
npx vercel --prod
```

## Estructura

```
app/                 # Next.js App Router
├── quiz/[category]/ # Quiz dinámico
├── results/         # Resultados
├── leaderboard/     # Ranking
└── profile/         # Estadísticas

components/          # Componentes React
├── quiz/           # Quiz interactivo
├── results/        # Pantalla de resultados
├── leaderboard/    # Tabla de ranking
└── profile/        # Gráficas y stats

lib/
├── questions/      # Banco de preguntas
├── supabase/       # Clientes Supabase
└── scoring.ts      # Lógica de puntuación

store/              # Estado global (Zustand)
hooks/              # Custom hooks
types/              # TypeScript types
```

## Sistema de puntuación

| Factor | Valor |
|--------|-------|
| Base fácil | 100 pts |
| Base medio | 200 pts |
| Base difícil | 300 pts |
| Velocidad <50% tiempo | ×1.5 |
| Velocidad <25% tiempo | ×2.0 |
| Racha 3+ | ×1.2 |
| Racha 5+ | ×1.5 |
| Racha 10+ | ×2.0 |
| Completar quiz | +500 pts |

## Licencia

MIT
