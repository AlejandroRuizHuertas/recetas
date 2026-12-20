# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js (App Router, TypeScript) + PostgreSQL + Prisma. Un único servicio web full-stack (UI y API en el mismo proceso) mantiene el compose pequeño y el mantenimiento sencillo para un solo usuario.

Infraestructura confirmada:
- Todo se define en un `docker-compose.yml`: servicio web, base de datos PostgreSQL y volúmenes persistentes.
- La app se publica a internet mediante un túnel de Cloudflare (servicio `cloudflared` en el mismo compose); ningún puerto se expone directamente.
- Las imágenes subidas se guardan en un volumen Docker persistente.

## Users

Un único usuario: el propietario, que es a la vez admin y lector. Uso personal, sobre todo consultando recetas mientras cocina (previsiblemente desde el móvil). No hay otros usuarios ni registro.

## Product Purpose

Recetario personal autoalojado para guardar, encontrar y consultar recetas propias. Por defecto la app está orientada a la **visualización**: abrirla es buscar y leer una receta. Crear, editar y eliminar son tareas secundarias del admin.

Éxito: encontrar una receta en segundos y poder seguirla cómodamente mientras se cocina.

## Positioning

Recetario propio, sin anuncios, sin cuentas de terceros y alojado en el servidor del usuario: los datos e imágenes son suyos y viven en sus contenedores.

## Operating Context

- Consulta: en la cocina, con el móvil o tablet, buscando por título y siguiendo ingredientes y pasos.
- Gestión: el admin inicia sesión para añadir, editar o eliminar recetas y subir fotos.
- Acceso vía URL pública del túnel de Cloudflare.

## Capabilities and Constraints

- **Una sola cuenta, `admin`.** En el primer inicio de sesión se obliga a cambiar la contraseña inicial por una elegida por el usuario antes de poder hacer nada más.
- **Sin sesión:** solo lectura (ver listado, buscar, ver receta).
- **Con sesión de admin:** crear, editar y eliminar recetas.
- **Pantalla principal:** buscador arriba y cuadrícula de cards con imagen y título de cada receta.
- **Receta:** título, imagen (subida como archivo; si no hay, se muestra un placeholder), ingredientes y pasos.
- Idioma de la interfaz: español.
- Undecided: cómo se fija la contraseña inicial (variable de entorno en el compose es lo previsto); si la búsqueda cubre también ingredientes o solo el título.

## Evidence on Hand

Ninguna receta, foto ni contenido real todavía. No inventar recetas de ejemplo como si fueran del usuario; cualquier dato semilla debe marcarse como ejemplo.

## Product Principles

1. Leer primero: la consulta de una receta es el camino principal y debe ser la más rápida y cómoda.
2. Utilizable en la cocina: legible a distancia, en móvil, con manos ocupadas.
3. Gestión discreta: las herramientas de admin solo aparecen con sesión iniciada y no estorban la lectura.
4. Autoalojado y simple: pocos servicios, datos persistentes en volúmenes, desplegable con un `docker compose up`.

## Accessibility & Inclusion

Sin requisitos específicos confirmados. Base razonable: WCAG 2.2 AA, objetivos táctiles generosos y texto legible en móvil.
