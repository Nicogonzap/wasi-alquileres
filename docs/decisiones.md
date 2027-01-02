# Registro de decisiones

Historial de decisiones aprobadas por Nico. Las reglas vigentes que se aplican en cada tarea viven en docs/memoria/.

| Fecha | Decisión | Elegido | Motivo |
| --- | --- | --- | --- |
| 2026-11-28 | Stack | Supabase + Next.js en Vercel, monorepo | Auth, storage y RLS listos; base para la app nativa |
| 2026-11-28 | App nativa | Después del MVP, con React Native/Expo | No duplicar trabajo mientras se itera |
| 2026-11-28 | Organización del trabajo | Sesión principal de producto y arquitectura + subagentes research, ux-ui, backend, frontend, tester | Un solo interlocutor; roles separados |
| 2026-11-28 | Permisos de agentes | Cada agente escribe solo en su área; backend es el único con Supabase (solo desarrollo) | Cada uno solo puede romper lo suyo |
| 2026-11-28 | Modelos | Opus en backend; Sonnet en el resto | Seguridad donde más importa, menor costo en el resto |
| 2026-11-28 | Fallas | GitHub Issues | Visibles fuera del código y vinculadas a commits |
| 2026-11-28 | Memoria de agentes | docs/memoria/ con general, servicios, producto y un archivo por agente; solo se escribe tras aprobación | Preferencias persistentes sin suposiciones |
| 2026-11-28 | Research | Búsqueda incluida en Claude Code; Perplexity a evaluar | Sin costo extra al inicio |
| 2026-11-28 | Pagos MVP | Comprobante manual, método intercambiable | Sumar Mercado Pago sin rehacer |
| 2026-11-28 | Primary keys | UUID | No adivinables; generables offline |
| 2026-11-28 | Modalidad | Por contrato, no por propiedad | Una propiedad cambia entre corto y largo plazo |
| 2026-11-28 | Roles | Por contrato, varios por rol, administrador o miembro | Coinquilinos y copropietarios |
| 2026-11-28 | Moneda | Código ISO por contrato | ARS y USD hoy; escala a otros países |
| 2026-11-28 | Ajuste | ICL, IPC, porcentaje fijo o manual; frecuencia en meses configurable | Se negocia en cada contrato |
| 2026-11-28 | Índices | Tabla propia actualizada automáticamente con datos oficiales | Ajustes y proyecciones |
| 2026-11-28 | Proyectado vs real | Obligaciones (estimada → confirmada) vs pagos, con pagos parciales | Ver saldo y desvíos |
| 2026-11-28 | Bajas | Borrado lógico + anonimización a pedido | Reactivar fácil; cumplir ley de datos personales |
| 2026-11-28 | Gastos | Lista por contrato con responsable, precargada y editable | Claridad desde la firma |
| 2026-11-28 | Reclamos | Estados abierto/en curso/resuelto/cerrado; reembolso mixto; crédito a la próxima cuota con arrastre | Descuentos sin alterar el cronograma |
| 2026-11-28 | Tipos de propiedad | Lista editable; campos comunes fijos + campo flexible por tipo | Sumar tipos sin cambiar la base |
| 2026-11-28 | Notificaciones | Preferencias por usuario; canal intercambiable (push, mail, WhatsApp futuro); registro de envíos | Control del usuario y trazabilidad |
| 2026-11-29 | Gestor de paquetes | pnpm workspaces | Soporte oficial de Expo, Vercel y Turborepo; migrar cuesta poco |
| 2026-11-29 | Orquestador | Turborepo mínimo (descartados: nada, Nx) | Caché y builds coordinados casi sin configuración; integrado con Vercel |
| 2026-11-29 | Estructura del repo | apps/web, packages/shared, packages/db-types, supabase/ en la raíz; apps/mobile en etapa 4 | Separa lógica pura de código generado; la app nativa reutiliza los paquetes |
| 2026-11-29 | Ingreso (MVP) | Código de 6 dígitos por mail + "Continuar con Google" (descartados: contraseña, SMS/WhatsApp, passkeys) | Sin contraseñas, sin servicios pagos; el código funciona en la PWA instalada. Apple se suma con la app de iOS |
| 2026-11-29 | Invitaciones a contratos | Tabla propia con token, rol, vencimiento y estado (descartado: inviteUserByEmail de Supabase) | Sirve para mail, teléfono y cuentas existentes; no ata el negocio a Supabase |
| 2026-11-29 | Principio general | Negocio agnóstico de la plataforma | Cambiar de base o proveedor no debe afectar las reglas de negocio |
| 2026-11-29 | Proyecto Supabase de desarrollo | wasi-alquileres-dev en la organización Wasi-alquileres, región São Paulo (sa-east-1), plan gratis | Organización propia para no competir con el límite de otros proyectos; región más cercana a Argentina |
| 2026-11-29 | Versión de Node | Node 24 LTS, fijada en .nvmrc y engines (descartado: Node 22) | LTS activa hasta 2028; default de Vercel |
| 2026-11-29 | Base en desarrollo | Proyecto remoto wasi-alquileres-dev + CLI de Supabase como dependencia; migraciones en supabase/migrations (descartado: Docker local) | Sin instalar Docker; pasar a local después no obliga a rehacer nada |
| 2026-11-29 | Conexión web ↔ Supabase | @supabase/supabase-js + @supabase/ssr, aislados en un módulo de acceso a datos (descartado: ORM Drizzle) | Oficiales, respetan RLS; el negocio no depende de ellas |
| 2026-11-29 | Estilos en el esqueleto | Sin sistema de estilos hasta decidir la librería UI (descartado: Tailwind ya) | No adelantar la decisión de UI |
| 2026-11-29 | Acceso de backend a Supabase | Conector de claude.ai de Nico como acceso temporal; luego MCP del proyecto limitado a wasi-alquileres-dev (descartado: esperar a la PC; conector definitivo) | Avanzar sin la PC; el conector ve todos los proyectos, se quita antes de crear producción |
| 2026-12-19 | Permisos y flujo de cambios | Agentes editan, prueban, commitean y suben ramas sin preguntar; cambios a main solo por Pull Request aprobado por Nico; prohibido leer .env, push a main, force push y borrar ramas; instalar dependencias y mergear piden aprobación | Autonomía sin que nada llegue a main sin revisión |
| 2026-12-29 | Acceso de backend a Supabase | MCP del proyecto (.mcp.json) limitado a wasi-alquileres-dev; reemplaza al conector temporal de claude.ai | Backend solo ve el proyecto de desarrollo; destraba crear producción |
| 2027-01-02 | Menú inferior | Cinco ítems fijos, iguales para todos y solo de navegación: Contratos, Reclamos, Propiedades (centro, en otro color), Pagos, Más (descartado: menú armado según el usuario, aprobado el 2026-12-23; barra de tres; botón central "Pagar") | El rol se distingue dentro de cada sección, no en el menú |
| 2027-01-02 | Texto en el menú inferior | Solo íconos; el nombre queda interno en el código y como etiqueta para lectores de pantalla (descartado: texto debajo del ícono) | Resuelve la falta de espacio en el celular |
| 2027-01-02 | Pantalla de inicio | Propiedades del usuario, como propietario y como inquilino, con el estado de cada una (descartado: Inicio separado) | Ver de un vistazo cómo está cada propiedad |
| 2027-01-02 | Estados de una propiedad | Al día: nada vencido sin pagar. En revisión: comprobante subido sin confirmar. Atraso: venció algo de este mes y falta pagarlo, en todo o en parte. Deuda: quedan meses anteriores sin pagar. Libre: sin contrato vigente. Si coinciden, Atraso o Deuda van antes que En revisión; cuentan alquiler y gastos vencidos (descartado: solo al día, atraso y deuda) | Quien ya subió el comprobante no figura como atrasado |
