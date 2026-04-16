# DevQuiz

Plataforma interactiva de quizzes técnicos para developers.

## Descripcion

DevQuiz es una aplicacion web para poner a prueba tus habilidades de programacion a traves de quizzes interactivos. Incluye seguimiento de progreso, multiples niveles de dificultad y estadisticas detalladas.

## Caracteristicas

- Seis categorias: JavaScript, Python, SQL, Git, Docker y Algoritmos
- Cinco niveles de dificultad: Principiante, Facil, Intermedio, Dificil, Experto
- Sistema de autenticacion con Supabase Auth
- Seguimiento de progreso con estadisticas personales
- 210 preguntas: 35 preguntas por categoria
- Sistema de puntuacion con multiplicadores por velocidad y rachas

## Tecnologias

- Next.js 14
- React
- TypeScript
- Tailwind CSS
- Supabase
- Zustand
- Framer Motion

## Instalacion

```bash
git clone https://github.com/reiden26/DevQuiz.git
cd DevQuiz
cp .env.local.example .env.local
npm install
npm run dev
```

## Configuracion

Editar `.env.local` con tus credenciales de Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=tu-url-de-supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Ejecutar las migraciones SQL ubicadas en `supabase/migrations/` en el SQL Editor de Supabase.

## Estructura del proyecto

```
app/                 # Rutas de Next.js
components/          # Componentes React
hooks/               # Custom hooks
lib/                 # Utilidades y configuraciones
store/               # Estado global con Zustand
supabase/            # Migraciones SQL
types/               # Definiciones de TypeScript
```

## Scripts disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Compilar para produccion
- `npm run start` - Servidor de produccion
- `npm run lint` - Ejecutar ESLint

## Licencia

MIT
