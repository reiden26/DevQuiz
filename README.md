# DevQuiz

![Next.js](https://img.shields.io/badge/Next.js_14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

**DevQuiz** es una plataforma interactiva de quizzes técnicos para developers. Pon a prueba tus conocimientos en JavaScript, Python, SQL, Git, Docker y Algoritmos mientras compites en el ranking global.

![Demo](demo.gif)

## Demo en vivo

[https://devquiz.vercel.app](https://devquiz.vercel.app)

## Características

- 🎯 **100+ preguntas técnicas** - JavaScript, Python, SQL, Git, Docker, Algoritmos
- ⚡ **Sistema de puntuación dinámico** - Multiplicadores por velocidad y rachas
- 🏆 **Ranking global** - Compite con developers de todo el mundo
- 🌙 **Modo oscuro** - Interfaz adaptativa con Tailwind CSS
- 🎨 **Animaciones fluidas** - Transiciones con Framer Motion
- 📊 **Estadísticas detalladas** - Gráficas de progreso con Recharts
- 🔐 **Autenticación GitHub** - Via Supabase Auth
- 📱 **Responsive design** - Optimizado para todos los dispositivos

## Stack Tecnológico

| Tecnología | Uso |
|------------|-----|
| Next.js 14 | Framework React con App Router |
| TypeScript | Tipado estricto |
| Tailwind CSS | Estilos con modo oscuro |
| Framer Motion | Animaciones y transiciones |
| Zustand | Estado global del quiz |
| Supabase | PostgreSQL + Auth |
| Recharts | Gráficas de estadísticas |
| Lucide React | Iconos |

## Instalación Rápida

```bash
git clone https://github.com/tuusuario/devquiz.git
cd devquiz
cp .env.local.example .env.local
# Rellenar variables de Supabase en .env.local
npm install
npm run dev
# App en http://localhost:3000
```

## Configuración de Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. Ve a SQL Editor y ejecuta el archivo `supabase/migrations/001_initial.sql`
3. Configura GitHub OAuth en Authentication > Providers:
   - GitHub Client ID y Secret desde GitHub OAuth Apps
4. Copia Project URL y anon key a tu `.env.local`

## Deploy en Vercel

```bash
npx vercel --prod
```

Variables de entorno necesarias en Vercel:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (solo server-side)

## Estructura del Proyecto

```
devquiz/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout con ThemeProvider
│   ├── page.tsx           # Landing page
│   ├── quiz/[category]/   # Quiz dinámico por categoría
│   ├── results/           # Resultados del quiz
│   ├── leaderboard/     # Ranking global
│   └── profile/          # Estadísticas del usuario
├── components/            # Componentes React
│   ├── quiz/             # Componentes del quiz
│   ├── results/          # Componentes de resultados
│   ├── leaderboard/      # Tabla de ranking
│   └── profile/          # Gráficas y stats
├── lib/                   # Utilidades y configuración
│   ├── questions/        # Banco de preguntas por categoría
│   ├── supabase/         # Clientes Supabase
│   └── scoring.ts        # Lógica de puntuación
├── store/                 # Zustand store
├── hooks/                 # Custom hooks
├── types/                 # TypeScript types
└── supabase/migrations/   # SQL de base de datos
```

## Sistema de Puntuación

- **Puntos base**: Easy (100), Medium (200), Hard (300)
- **Multiplicador de velocidad**: 
  - < 50% del tiempo → ×1.5
  - < 25% del tiempo → ×2.0
- **Multiplicador de racha**:
  - 3+ correctas → ×1.2
  - 5+ correctas → ×1.5
  - 10+ correctas → ×2.0
- **Bonus de finalización**: +500 puntos

## Decisiones Técnicas

### ¿Por qué App Router vs Pages Router?

El App Router de Next.js 14 permite:
- Server Components por defecto para mejor rendimiento
- Layouts anidados más flexibles
- Streaming y Suspense boundaries
- API Routes integradas

### ¿Por qué Zustand vs Redux?

Zustand ofrece:
- API más simple y menos boilerplate
- Mejor integración con TypeScript
- Tamaño de bundle menor (~1KB)
- No requiere providers
- Persistencia simple

### ¿Por qué Supabase vs Firebase?

Supabase proporciona:
- PostgreSQL real (relacional con joins)
- Autenticación integrada
- Políticas RLS para seguridad
- API REST/GraphQL auto-generada
- Self-hosting posible

## Contribuir

1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/nueva-categoria`)
3. Commit tus cambios (`git commit -am 'Añade categoría Rust'`)
4. Push a la rama (`git push origin feature/nueva-categoria`)
5. Abre un Pull Request

## Licencia

MIT License - ver [LICENSE](LICENSE) para más detalles.

---

Hecho con 💜 para la comunidad de developers.
