# Servicios y librerías

Qué se usa para cada tema. Ningún agente usa algo que no figure como aprobado.
Nunca guardar claves ni contraseñas acá: van en variables de entorno.

| Tema | Servicio / librería | Estado | Desde |
| --- | --- | --- | --- |
| Base de datos, auth, storage | Supabase | Aprobado | 2026-11-28 |
| Proyecto de desarrollo | Supabase wasi-alquileres-dev (org Wasi-alquileres, sa-east-1, plan gratis) | Activo | 2026-11-29 |
| Frontend | Next.js (web app instalable) | Aprobado | 2026-11-28 |
| Deploy del frontend | Vercel | Aprobado | 2026-11-28 |
| Repositorio | GitHub (monorepo) | Aprobado | 2026-11-28 |
| Gestor de paquetes del monorepo | pnpm workspaces | Aprobado | 2026-11-29 |
| Orquestador del monorepo | Turborepo | Aprobado | 2026-11-29 |
| Runtime | Node 24 LTS | Aprobado | 2026-11-29 |
| CLI de base de datos | Supabase CLI (dependencia del repo, sin Docker) | Aprobado | 2026-11-29 |
| Cliente de Supabase en la web | @supabase/supabase-js + @supabase/ssr | Aprobado | 2026-11-29 |
| Ingreso de usuarios | Supabase Auth: código por mail + Google | Aprobado | 2026-11-29 |
| Seguimiento de fallas | GitHub Issues | Aprobado | 2026-11-28 |
| Desarrollo | Claude Code con subagentes | Aprobado | 2026-11-28 |
| Búsqueda web (research) | Búsqueda incluida en Claude Code | Aprobado | 2026-11-28 |
| Búsqueda avanzada (research) | Perplexity vía MCP | A evaluar si la incluida no alcanza | |
| Notificaciones push | Push de la web app | Aprobado | 2026-11-28 |
| Envío de mails (SMTP propio) | — | En espera: docs/decisiones-pendientes/ | |
| Librería de componentes UI (y sistema de estilos) | — | A decidir; el esqueleto va sin estilos | |
| Librería de iconos | — | A decidir | |
| Plataforma de diseño | — | A decidir | |
| Herramientas de testing | — | A decidir | |
| Firma digital de contratos | — | A decidir | |
| Cobros | Mercado Pago (a confirmar) | Etapa 2, en espera: docs/decisiones-pendientes/ | |
| WhatsApp | — | Futuro | |
| App nativa | React Native / Expo | Etapa 4, en espera: docs/decisiones-pendientes/ | |
