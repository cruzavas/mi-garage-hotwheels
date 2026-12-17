# [Mi Garage Hot Wheels](https://mi-garage-hotwheels.vercel.app/)

Sitio web para gestionar tu colección de Hot Wheels.

## Características

- Tarjetas con imagen, colección, serie y año de cada auto.
- Búsqueda y filtros por colección, nuevo/existente y año.
- Secciones de **Favoritos**, **Vendidos** y **Estadísticas** con gráficas.
- Modo oscuro.
- Base de datos en Supabase.
- Inicio de sesión del dueño (`/login`): permite marcar favoritos y vendidos. Los visitantes solo pueden ver.

## Tecnologías

React 18 · Vite · TailwindCSS · Supabase · react-router-dom · Recharts · lucide-react

## Instalación

1. Clona el proyecto e instala las dependencias:
   ```
   npm install
   ```
2. Crea tu archivo de variables de entorno a partir del ejemplo:
   ```
   cp .env.example .env
   ```
   En Windows (PowerShell): `copy .env.example .env`. Después rellena `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con los valores de Supabase → Project Settings → API.
3. Ejecuta el proyecto:
   ```
   npm run dev
   ```
   Si cambias el `.env`, detén el servidor y vuelve a ejecutarlo.

Otros comandos: `npm run build` (compila a `dist/`) y `npm run preview` (sirve la compilación).

## Seguridad y login

La clave `anon` es pública (viaja dentro de la web), así que la protección real son las políticas RLS de Supabase:

1. En Supabase → Authentication → Users, crea tu usuario (correo y contraseña) y copia su UUID.
2. Abre `supabase/policies.sql`, reemplaza `TU-USER-UUID` por ese UUID y ejecútalo en el SQL Editor.
3. Desactiva los registros nuevos (*Allow new users to sign up*).
4. Entra a `/login` en tu sitio. Verás la estrella clicable en las tarjetas y los botones de favorito/vendido en el detalle.

## Despliegue en Vercel

Agrega las mismas dos variables (`VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`) en *Settings → Environment Variables* del proyecto.

## Estructura

- `src/App.jsx`: rutas y tema (claro/oscuro).
- `src/components/`: componentes de la interfaz con TailwindCSS.
- `src/supabaseClient.js`: cliente de Supabase.
- `src/context/AuthContext.jsx`: sesión del usuario.
- `src/hooks/useAutos.js`: carga y edición de autos.
- `supabase/policies.sql`: políticas de seguridad.

La plantilla inicial fue hecha por ChatGPT; los demás cambios los voy agregando cuando se me ocurren 😅.
