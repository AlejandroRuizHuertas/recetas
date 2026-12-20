# Recetario

Recetario personal autoalojado. Cualquiera con el enlace puede ver las recetas; el único usuario, `admin`, puede crearlas, editarlas y eliminarlas.

- **Stack:** Next.js 16 · PostgreSQL 17 · Drizzle ORM
- **Despliegue:** `docker compose` con tres servicios: `db` (PostgreSQL), `web` (la app) y `tunnel` (Cloudflare Tunnel). No se publica ningún puerto.

## Desplegar en el servidor

1. Crea el túnel en Cloudflare (Zero Trust → Networks → Tunnels → *Create a tunnel* → Cloudflared) y copia su token.
2. En la configuración del túnel, añade un *Public hostname* (p. ej. `recetas.tudominio.com`) con servicio `http://web:3999`.
3. Copia `.env.example` a `.env` y rellénalo:

   ```bash
   cp .env.example .env
   ```

   Para `SESSION_SECRET` puedes generar un valor con:

   ```bash
   openssl rand -base64 48
   ```

4. Arranca todo:

   ```bash
   docker compose up -d --build
   ```

5. Abre tu hostname, pulsa **Entrar como admin** al pie de la página, entra con `admin` y la contraseña de `ADMIN_INITIAL_PASSWORD`, y elige tu contraseña. A partir de ahí la inicial deja de funcionar.

La app escucha en el puerto 3999 dentro de su contenedor.

Las migraciones de la base de datos se aplican solas cada vez que arranca el contenedor `web`.

## Datos y copias de seguridad

Los datos viven en dos volúmenes de Docker:

- `db-data`: la base de datos.
- `uploads`: las fotos de las recetas (WebP, redimensionadas a 1600 px como máximo).

Copia de la base de datos:

```bash
docker compose exec db pg_dump -U recetario recetario > recetario.sql
```

## Desarrollo local

Necesitas Node 24 y un PostgreSQL accesible. Crea `.env.local` con `DATABASE_URL`, `SESSION_SECRET`, `ADMIN_INITIAL_PASSWORD`, `UPLOAD_DIR=./uploads` y `COOKIE_SECURE=false`, y luego:

```bash
npm install
node --env-file=.env.local scripts/migrate.mjs
npm run dev
```

Tras cambiar `src/db/schema.ts`, genera la migración con `npm run db:generate`.
