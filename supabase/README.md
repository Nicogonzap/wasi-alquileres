# Supabase

## Cómo se trabaja
- No usamos Docker ni base local: se trabaja contra el proyecto remoto de desarrollo
  `wasi-alquileres-dev` (org Wasi-alquileres, sa-east-1). Nunca contra producción.
- La CLI es dependencia del repo: se usa con `pnpm exec supabase ...`.
- Antes del primer uso: `pnpm exec supabase login` y
  `pnpm exec supabase link --project-ref <ref>`.

## Migraciones
- Van en `supabase/migrations/`, versionadas (`<timestamp>_<nombre>.sql`).
- Cada tabla nueva lleva RLS desde el inicio.
- El esquema se documenta en `docs/datos.md`.

## Tipos TypeScript
Se regeneran después de cada cambio de esquema:

```
pnpm db:types
# equivale a:
pnpm exec supabase gen types typescript --project-id <ref> > packages/db-types/src/database.ts
```

Requiere `pnpm exec supabase login`. El archivo generado no se edita a mano.

## Secretos
- El project ref y la publishable key no son secretos.
- La clave `service_role`, los tokens de acceso y la contraseña de la base sí lo son:
  van solo en variables de entorno, nunca en el repo ni en la memoria.
