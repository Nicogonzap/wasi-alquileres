# wasi-alquileres

Plataforma online y mobile first para gestionar alquileres en Argentina. Pensada para propietarios, inquilinos y gestores (inmobiliarias y grupos de gestión familiar), con alquileres de largo plazo y, en una etapa posterior, de corto plazo.

> Estado: en diseño. Todavía no hay código; la especificación vive en `docs/`.

## Qué resuelve

- **Contratos**: condiciones configurables que generan un contrato modelo; el archivo firmado queda disponible para todas las partes.
- **Precio y ajustes**: moneda configurable, ajuste por ICL, IPC, porcentaje fijo o acuerdo manual, con frecuencia negociable y proyección del alquiler.
- **Pagos**: cronograma proyectado contra pagos reales, con pagos parciales. En el MVP el inquilino sube el comprobante y el propietario lo confirma.
- **Gastos**: expensas y servicios con responsable definido por contrato.
- **Reclamos**: mantenimiento con fotos y videos, facturas y reembolso por transferencia o descuento del alquiler.
- **Notificaciones**: vencimientos, ajustes, comprobantes y reclamos, configurables por usuario.

Una misma persona puede ser propietaria de una propiedad e inquilina de otra, y un contrato puede tener varios inquilinos o copropietarios.

## Stack

| Capa | Tecnología |
| --- | --- |
| Base de datos, autenticación y archivos | Supabase (Postgres + RLS) |
| Frontend | Next.js, como web app instalable |
| Deploy | Vercel |
| Repositorio y fallas | GitHub + GitHub Issues |
| App nativa (etapa futura) | React Native / Expo |

El detalle actualizado de servicios y librerías está en `docs/memoria/servicios.md`.

## Estructura del repo

```
.
├── CLAUDE.md               # Instrucciones para la sesión principal de Claude Code
├── .claude/agents/         # Subagentes: research, ux-ui, backend, frontend, tester
├── docs/
│   ├── spec.md             # Especificación del producto (fuente de verdad)
│   ├── decisiones.md       # Registro de decisiones aprobadas
│   ├── datos.md            # Esquema de base de datos
│   ├── memoria/            # Preferencias vigentes: general, servicios y una por agente
│   ├── research/           # Informes de investigación
│   └── ux/                 # Flujos y especificación de pantallas
└── tests/
```

La estructura del código (apps y paquetes compartidos del monorepo) se define más adelante y se registra en `docs/decisiones.md`.

## Cómo se trabaja

El desarrollo se hace con Claude Code. La sesión principal (producto y arquitectura) coordina cinco subagentes:

| Agente | Rol |
| --- | --- |
| research | Investiga plataformas similares, funcionalidades y APIs integrables |
| ux-ui | Diseña flujos y pantallas mobile first |
| backend | Base de datos, seguridad por rol y funciones en Supabase |
| frontend | Pantallas en Next.js según los diseños |
| tester | Pruebas desde la especificación; reporta fallas como issues |

Reglas principales:

- Toda decisión importante, incluso técnica, se propone con opciones y recomendación, y se aplica solo con aprobación.
- Ningún agente usa un servicio o librería que no figure como aprobado.
- Claves y contraseñas nunca se suben al repo: van en variables de entorno.

## Etapas

1. MVP de largo plazo: contratos, pagos con comprobante, gastos, reclamos y notificaciones.
2. Cobro integrado con Mercado Pago.
3. Alquileres de corto plazo con calendario de disponibilidad.
4. App nativa.
