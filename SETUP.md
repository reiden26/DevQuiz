# Setup en 5 Minutos - DevQuiz

## 1. Clonar y Configurar (1 min)
```bash
git clone https://github.com/tuusuario/devquiz.git
cd devquiz
npm install
```

## 2. Configurar Supabase (3 min)

### Crear Proyecto:
1. Ve a [supabase.com](https://supabase.com) y crea un proyecto
2. Espera a que se termine de crear (1 min)
3. Ve a **SQL Editor** > **New query**
4. Copia y pega el contenido de `supabase/migrations/001_initial.sql`
5. Ejecuta el script con **Run**

### Activar GitHub OAuth:
1. Ve a **Authentication** > **Providers**
2. Habilita **GitHub**
3. Crea una OAuth App en GitHub:
   - GitHub > Settings > Developer settings > OAuth Apps > New
   - Homepage: `http://localhost:3000`
   - Callback: `https://your-project.supabase.co/auth/v1/callback`
4. Copia Client ID y Client Secret a Supabase

### Obtener Credenciales:
1. Ve a **Project Settings** > **API**
2. Copia:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role secret** → `SUPABASE_SERVICE_ROLE_KEY`

## 3. Variables de Entorno (1 min)
```bash
cp .env.local.example .env.local
```

Edita `.env.local` con tus credenciales:
```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key-aqui
```

## 4. Ejecutar (30 seg)
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## 5. Deploy en Vercel (opcional)
```bash
npx vercel --prod
```

Configura las mismas variables de entorno en Vercel Dashboard > Project Settings > Environment Variables.

---

## Solución de Problemas

### Error "Missing Supabase environment variables"
- Verifica que `.env.local` existe y tiene las variables correctas
- Reinicia el servidor Next.js después de editar `.env.local`

### Error en el leaderboard (tabla no existe)
- Verifica que ejecutaste el SQL de `supabase/migrations/001_initial.sql`
- Comprueba en Supabase Studio que la tabla `scores` existe

### Login con GitHub no funciona
- Verifica que la URL de callback en GitHub OAuth App es correcta
- En desarrollo usa: `http://localhost:3000`

---

## Estructura de Archivos Importantes

```
devquiz/
├── .env.local                 # Variables de entorno (no subir a git)
├── .env.local.example         # Template de variables
├── supabase/migrations/
│   └── 001_initial.sql       # Crear tablas en Supabase
├── app/
│   ├── layout.tsx            # Layout raíz con ThemeProvider
│   ├── page.tsx              # Landing page
│   ├── quiz/[category]/       # Quiz interactivo
│   ├── results/              # Resultados del quiz
│   ├── leaderboard/          # Ranking global
│   └── profile/              # Estadísticas del usuario
├── components/               # Componentes React
├── lib/questions/            # Banco de preguntas (100+)
├── lib/supabase/             # Clientes Supabase
└── store/                    # Estado global (Zustand)
```

## Scripts Disponibles

```bash
npm run dev      # Desarrollo en localhost:3000
npm run build    # Build de producción
npm run start    # Inicia servidor de producción
npm run lint     # Ejecuta ESLint
npm run format   # Formatea código con Prettier
```

## Soporte

Si tienes problemas:
1. Revisa que todas las dependencias estén instaladas: `npm install`
2. Verifica tu configuración de Supabase
3. Comprueba la consola del navegador para errores
4. Revisa los logs de Vercel si haces deploy
