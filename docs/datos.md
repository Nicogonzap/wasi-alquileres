# Esquema de base de datos

Lo completa el agente backend a medida que se aprueban y aplican migraciones. Ver el borrador en docs/spec.md.

## Propuesta de esquema v1 (pendiente de aprobación)

Diseño para revisar con Nico. No hay migraciones aplicadas. Parte del borrador aprobado de docs/spec.md y de docs/decisiones.md. Los nombres están en inglés (ver decisión abierta D1); la interfaz sigue en español.

### Convenciones comunes (todas las tablas de negocio)

| Columna | Tipo | Nulo | Nota |
| --- | --- | --- | --- |
| id | uuid | no | PK, `default gen_random_uuid()` (nativo, sin extensión) |
| created_at | timestamptz | no | `default now()` |
| updated_at | timestamptz | no | trigger `set_updated_at` |
| record_status | text | no | `check in ('active','inactive')`, default `active` (borrado lógico) |
| deleted_at | timestamptz | sí | fecha de baja; `check ((record_status='inactive') = (deleted_at is not null))` |

- `record_status` es el borrado lógico; el estado de negocio va en otra columna (`status`).
- No hay `DELETE` para `authenticated`: las bajas son `UPDATE`. Las FK usan `on delete restrict`.
- Montos: `numeric(14,2)`; monedas: `char(3)` ISO 4217 con `check (currency ~ '^[A-Z]{3}$')`.
- Períodos mensuales: `date` con el día 1 (`check (extract(day from period)=1)`).
- Enums en `text + check` (ver D2). Catálogos editables en tablas propias.

### Diagrama ER

```mermaid
erDiagram
  AUTH_USERS ||--|| PROFILES : "id"
  PROFILES ||--o{ ORGANIZATION_MEMBERS : pertenece
  ORGANIZATIONS ||--o{ ORGANIZATION_MEMBERS : tiene
  PROPERTY_TYPES ||--o{ PROPERTIES : clasifica
  PROPERTIES ||--o{ PROPERTY_MEMBERS : "dueños/gestores"
  PROFILES ||--o{ PROPERTY_MEMBERS : ""
  ORGANIZATIONS ||--o{ PROPERTY_MEMBERS : ""
  PROPERTIES ||--o{ CONTRACTS : "se alquila en"
  CONTRACT_TEMPLATES ||--o{ CONTRACTS : genera
  CONTRACTS ||--o{ CONTRACT_PARTICIPANTS : tiene
  PROFILES ||--o{ CONTRACT_PARTICIPANTS : ""
  ORGANIZATIONS ||--o{ CONTRACT_PARTICIPANTS : ""
  CONTRACTS ||--o{ INVITATIONS : ""
  ORGANIZATIONS ||--o{ INVITATIONS : ""
  CONTRACTS ||--o{ CONTRACT_EXPENSES : lista
  CONTRACTS ||--o{ RENT_ADJUSTMENTS : historial
  CONTRACTS ||--o{ OBLIGATIONS : cronograma
  CONTRACT_EXPENSES ||--o{ OBLIGATIONS : origina
  RENT_ADJUSTMENTS ||--o{ OBLIGATIONS : "fija monto"
  INDEX_VALUES }o--o{ RENT_ADJUSTMENTS : "usa"
  OBLIGATIONS ||--o{ PAYMENTS : "pagos parciales"
  PAYMENT_METHODS ||--o{ PAYMENTS : ""
  CONTRACTS ||--o{ CREDITS : ""
  CREDITS ||--o{ CREDIT_APPLICATIONS : "se aplica"
  OBLIGATIONS ||--o{ CREDIT_APPLICATIONS : "descuenta"
  CONTRACTS ||--o{ CLAIMS : ""
  CLAIM_CATEGORIES ||--o{ CLAIMS : ""
  CLAIMS ||--o{ CLAIM_COMMENTS : ""
  CLAIMS ||--o{ CLAIM_EXPENSES : "arreglo pagado"
  CLAIM_EXPENSES ||--o| CREDITS : "parte en crédito"
  ATTACHMENTS }o--o| CONTRACTS : ""
  ATTACHMENTS }o--o| PAYMENTS : ""
  ATTACHMENTS }o--o| CLAIMS : ""
  NOTIFICATION_TYPES ||--o{ NOTIFICATION_PREFERENCES : ""
  PROFILES ||--o{ NOTIFICATION_PREFERENCES : ""
  PROFILES ||--o{ PUSH_SUBSCRIPTIONS : ""
  PROFILES ||--o{ NOTIFICATIONS : recibe
```

### Tablas

Se omiten las columnas comunes. FK = clave foránea; UQ = único; IX = índice.

**profiles** — persona registrada. Vínculo con Supabase: `id uuid PK references auth.users(id)`; se crea por trigger `on insert` en `auth.users`. `auth.users` no se expone; el resto del esquema referencia `profiles.id`.
- full_name text null · email text null (copia para mostrar; la fuente es auth) · phone text null · document_type text null `check in ('dni','cuit','cuil','passport','other')` · document_number text null · avatar_path text null · anonymized_at timestamptz null.
- Anonimizar = vaciar datos personales, poner `full_name='Usuario anonimizado'`, `anonymized_at=now()` y bajar el usuario de auth. Los contratos y pagos conservan la FK.

**organizations** — inmobiliaria o grupo familiar.
- name text not null · kind text not null `check in ('agency','family_group')` · tax_id text null · email text null · phone text null · logo_path text null · created_by uuid FK profiles.

**organization_members** *(nueva)* — miembros de una organización.
- organization_id FK not null · user_id FK profiles not null · permission text not null `check in ('admin','member')`.
- UQ parcial `(organization_id, user_id) where record_status='active'`. IX `(user_id)`.
- Regla (trigger): la organización siempre conserva al menos un admin activo.

**property_types** *(nueva, catálogo editable)* — casa, departamento, PH, cochera, etc.
- code text UQ not null · name text not null · attributes_schema jsonb not null default `'{}'` (campos esperados del tipo, para armar el formulario y validar) · sort_order smallint.

**properties** — inmueble, sin modalidad.
- property_type_id FK not null · street text not null · street_number text null · unit text null (piso/depto) · city text not null · province text not null · postal_code text null · country_code char(2) not null default `'AR'` · surface_m2 numeric(10,2) null `check >0` · description text null · attributes jsonb not null default `'{}'` (campo flexible por tipo) · created_by FK profiles.
- IX `(property_type_id)`, GIN sobre `attributes` solo si se filtra por ellos.

**property_members** *(nueva)* — quién es dueño o gestor de la propiedad fuera de un contrato (ver D7).
- property_id FK not null · user_id FK null · organization_id FK null · role text not null `check in ('owner','manager')` · permission text not null `check in ('admin','member')`.
- `check (num_nonnulls(user_id, organization_id) = 1)`. UQ parcial por (property, user|org) activo.

**contract_templates** *(nueva)* — modelo de contrato con marcadores.
- organization_id FK null (null = plantilla global) · name text not null · modality text not null · body text not null (con `{{marcadores}}`) · version int not null default 1 · is_default boolean not null default false.

**contracts**
- property_id FK not null · template_id FK null · modality text not null `check in ('long_term','short_term')` · status text not null `check in ('draft','pending_signature','active','ended','terminated','cancelled')` default `draft`.
- start_date date not null · end_date date not null `check (end_date > start_date)` · payment_day smallint not null `check between 1 and 28` · currency char(3) not null.
- base_rent numeric(14,2) not null `check >0` · deposit_amount numeric(14,2) null.
- adjustment_type text not null `check in ('icl','ipc','fixed','manual')` · adjustment_frequency_months smallint null `check between 1 and 36` · adjustment_fixed_pct numeric(7,4) null. Checks: `fixed` exige pct; `icl/ipc/fixed` exigen frecuencia.
- terms jsonb not null default `'{}'` (condiciones adicionales) · rendered_body text null (texto del contrato modelo generado) · signature_method text null `check in ('physical','digital')` · signed_at timestamptz null · created_by FK profiles.
- El archivo firmado va en `attachments` (kind `signed_contract`). IX `(property_id)`, `(status)`.
- Regla (exclusion o trigger): sin dos contratos `active` superpuestos en fechas para la misma propiedad.

**contract_participants**
- contract_id FK not null · user_id FK null · organization_id FK null · role text not null `check in ('owner','tenant','manager')` · permission text not null `check in ('admin','member')` · joined_at timestamptz not null default now().
- `check (num_nonnulls(user_id, organization_id) = 1)`. UQ parcial `(contract_id, coalesce(user_id, organization_id), role)` activo. IX `(user_id)`, `(organization_id)`.
- Una organización participa como gestor; sus miembros acceden según `organization_members`.

**invitations** *(nueva)* — invitar por mail a contrato u organización antes de que exista la cuenta.
- contract_id FK null · organization_id FK null (`num_nonnulls = 1`) · email citext/text not null · role text null · permission text not null · token_hash text UQ not null (nunca el token en claro) · status text `check in ('pending','accepted','revoked','expired')` · expires_at timestamptz not null · invited_by FK profiles · accepted_by FK profiles null · accepted_at timestamptz null.
- La aceptación la hace una función `security definer` que crea el participante o miembro.

**contract_expenses** *(separada de contratos)* — gastos del contrato con responsable.
- contract_id FK not null · expense_type text not null `check in ('hoa_ordinary','hoa_extraordinary','property_tax','water','electricity','gas','other')` · label text not null · responsible text not null `check in ('tenant','owner')` · frequency_months smallint not null default 1 · estimated_amount numeric(14,2) null · generates_obligations boolean not null default true.
- Se precargan al crear el contrato (extraordinarias → owner; resto → tenant). UQ parcial `(contract_id, expense_type, label)` activo.

**index_values** — ICL e IPC oficiales.
- index_type text not null `check in ('icl','ipc')` · period date not null (ICL diario, IPC mensual con día 1) · value numeric(18,6) not null · source text not null (ej. `bcra`, `indec`) · published_at date null · fetched_at timestamptz not null default now().
- UQ `(index_type, period)`. Sin `record_status`: dato público inmutable; corrección = update por service_role.

**rent_adjustments** *(nueva)* — historial de ajustes del alquiler.
- contract_id FK not null · effective_from date not null · adjustment_type text not null · index_from_date date null · index_to_date date null · factor numeric(12,6) null · previous_amount numeric(14,2) not null · new_amount numeric(14,2) not null · status text `check in ('estimated','confirmed')` · confirmed_at timestamptz null · notes text null.
- UQ parcial `(contract_id, effective_from)` activo. Al confirmarse, recalcula las obligaciones estimadas del tramo.

**obligations** — cronograma proyectado.
- contract_id FK not null · kind text not null `check in ('rent','expense','deposit','other')` · contract_expense_id FK null (requerido si kind=`expense`) · rent_adjustment_id FK null · period date not null · due_date date not null · currency char(3) not null · amount numeric(14,2) null `check >=0` (null = gasto aún sin factura) · amount_status text not null `check in ('estimated','confirmed')` · responsible text not null `check in ('tenant','owner')` · description text null.
- UQ `nulls not distinct (contract_id, kind, contract_expense_id, period)` parcial sobre activos. IX `(contract_id, due_date)` y `(due_date)` para los avisos de vencimiento.
- Saldo y estado de pago (pendiente/parcial/pagado/vencido) se calculan en la vista `obligation_balances` = amount − pagos confirmados − créditos aplicados (ver D8).

**payment_methods** *(nueva, catálogo)* — transferencia, efectivo, Mercado Pago (etapa 2)…
- code text UQ not null · name text not null · is_integrated boolean not null default false.

**payments** — lo realmente pagado.
- obligation_id FK not null · contract_id FK not null (desnormalizado para RLS e índices; trigger valida coherencia) · payment_method_id FK not null · amount numeric(14,2) not null `check >0` · currency char(3) not null (= moneda de la obligación, ver D6) · paid_on date not null · status text not null `check in ('submitted','confirmed','rejected')` default `submitted` · submitted_by FK profiles · reviewed_by FK profiles null · reviewed_at timestamptz null · rejection_reason text null · external_reference text null (id de Mercado Pago a futuro) · notes text null.
- El comprobante va en `attachments` (kind `receipt`). IX `(obligation_id)`, `(contract_id, status)`.

**credits** — montos a descontar del alquiler.
- contract_id FK not null · source text not null `check in ('claim_reimbursement','manual','overpayment')` · claim_expense_id FK null · currency char(3) not null · amount numeric(14,2) not null `check >0` · balance numeric(14,2) not null `check (balance between 0 and amount)` · status text `check in ('available','exhausted','cancelled')` · created_by FK profiles.

**credit_applications** *(nueva)* — aplicación de un crédito a una cuota.
- credit_id FK not null · obligation_id FK not null (kind `rent`) · amount numeric(14,2) not null `check >0` · applied_at timestamptz not null default now().
- Trigger: descuenta `credits.balance`; nunca supera el saldo del crédito ni el de la cuota. El sobrante queda en el crédito y se aplica a la siguiente cuota (arrastre) sin tocar `obligations.amount`.

**claim_categories** *(nueva, catálogo)* — electrodomésticos incluidos, mantenimiento edilicio, plomería y gas, cerrajería y seguridad, plagas y humedad.
- code text UQ · name text · sort_order smallint.

**claims** — reclamos de mantenimiento.
- contract_id FK not null · category_id FK not null · title text not null · description text not null · urgency text not null `check in ('low','medium','high','emergency')` · status text not null `check in ('open','in_progress','resolved','closed')` default `open` · payer text null `check in ('tenant','owner')` · opened_by FK profiles · resolved_at timestamptz null · closed_at timestamptz null.
- IX `(contract_id, status)`. Fotos y videos en `attachments`.

**claim_comments** *(nueva)* — respuestas en el reclamo (dispara el aviso "respuesta a reclamo").
- claim_id FK not null · author_id FK profiles not null · body text not null · status_change text null (estado al que pasó, si cambió).

**claim_expenses** *(nueva)* — arreglo pagado por el inquilino y su reembolso.
- claim_id FK not null · submitted_by FK profiles · currency char(3) not null · invoiced_amount numeric(14,2) not null `check >0` · approved_amount numeric(14,2) null · status text `check in ('submitted','approved','rejected')` · reviewed_by FK profiles null · reviewed_at timestamptz null · cash_amount numeric(14,2) not null default 0 · credit_amount numeric(14,2) not null default 0 · cash_paid_at timestamptz null.
- `check (status <> 'approved' or cash_amount + credit_amount = approved_amount)`. Al aprobar con `credit_amount>0` se crea el `credit`. Factura en `attachments`.

**attachments** *(nueva)* — metadatos de archivos en Supabase Storage.
- bucket text not null · storage_path text UQ not null · kind text not null `check in ('signed_contract','receipt','invoice','claim_photo','claim_video','property_photo','other')` · mime_type text not null · size_bytes bigint not null · uploaded_by FK profiles.
- FK opcionales: property_id, contract_id, obligation_id, payment_id, claim_id, claim_expense_id; `check (num_nonnulls(...) >= 1)`. IX por cada FK. Ver D5.

**notification_types** *(nueva, catálogo)* — `due_soon`, `rent_adjusted`, `claim_replied`, `receipt_to_review`, `payment_overdue`, `claim_created`, `contract_ending`.
- code text UQ · audience text `check in ('tenant','owner','both')` · name text · default_enabled boolean default true.

**notification_preferences**
- user_id FK not null · notification_type_id FK not null · enabled boolean not null. UQ `(user_id, notification_type_id)`. Sin fila = activo por defecto.

**push_subscriptions** *(nueva)* — suscripciones Web Push del navegador.
- user_id FK not null · endpoint text UQ not null · p256dh text not null · auth_key text not null · user_agent text null · last_used_at timestamptz null.
- Si el usuario no tiene ninguna activa, el canal cae a mail.

**notifications** — registro de avisos enviados (y bandeja dentro de la app).
- user_id FK not null · notification_type_id FK not null · channel text not null `check in ('push','email','whatsapp','in_app')` · contract_id FK null · payload jsonb not null · status text `check in ('queued','sent','failed')` · sent_at timestamptz null · read_at timestamptz null · error text null · provider_message_id text null · dedupe_key text UQ null (evita enviar dos veces el mismo aviso).

### Qué se agrega o separa respecto del borrador

- **organization_members**: "organizaciones con sus miembros" necesita relación N:N con permiso.
- **property_members**: una propiedad existe antes de su primer contrato y entre contratos; hace falta saber quién la ve y la edita.
- **property_types, claim_categories, payment_methods, notification_types**: listas editables sin migraciones (decisiones de tipos editables y método intercambiable).
- **contract_expenses**: los gastos tienen responsable y generan obligaciones; no caben en una columna del contrato.
- **contract_templates**: el contrato modelo se genera desde condiciones; versionar la plantilla permite reproducirlo.
- **rent_adjustments**: trazabilidad del cálculo (índices usados, factor, monto previo y nuevo) y paso estimado → confirmado.
- **credit_applications**: el arrastre de crédito sin alterar el cronograma requiere registrar cada aplicación.
- **claim_comments, claim_expenses**: respuestas a reclamos y reembolso mixto con monto ajustado por el propietario.
- **attachments**: un solo lugar para metadatos de archivos y su control de acceso.
- **invitations, push_subscriptions**: invitar a quien aún no tiene cuenta; push requiere guardar la suscripción.
- Fuera de v1: tablas de corto plazo (disponibilidad, reservas), auditoría de cambios, integraciones de facturas (Pago Mis Cuentas).

### Esquema de RLS (alto nivel)

RLS activo en todas las tablas desde su creación. Funciones auxiliares `security definer`, `stable`, con `search_path` fijo:
- `is_org_member(org, admin_only)`.
- `contract_role(contract)` → roles y permiso del usuario actual en el contrato (directo o vía organización gestora activa).
- `is_contract_party(contract, roles[], admin_only)` y `can_manage_property(property)`.

| Tabla | Leer | Crear / editar |
| --- | --- | --- |
| profiles | uno mismo; otros participantes de contratos u organizaciones en común (solo nombre y avatar, vía vista) | uno mismo |
| organizations / organization_members | miembros activos | admins de la organización |
| catálogos (*_types, claim_categories, payment_methods) | cualquier usuario autenticado | solo service_role |
| index_values | cualquier usuario autenticado | solo service_role (proceso automático) |
| properties / property_members | property_members y participantes de contratos de la propiedad | admins de property_members (owner/manager) |
| contract_templates | globales: todos; de organización: sus miembros | admins de la organización |
| contracts | participantes activos | crear: quien gestiona la propiedad; editar: admins owner/manager, y solo en `draft` las condiciones económicas |
| contract_participants / invitations | participantes del contrato | admins del contrato; un usuario puede darse de baja a sí mismo |
| contract_expenses, obligations, rent_adjustments | participantes del contrato | admins owner/manager; montos y confirmaciones por funciones del servidor |
| payments | participantes del contrato | inquilino crea (`submitted`); owner/manager confirma o rechaza; nadie edita uno `confirmed` |
| credits / credit_applications | participantes del contrato | solo funciones del servidor (al aprobar reembolsos o aplicar créditos) |
| claims / claim_comments | inquilinos y owners/managers del contrato | cualquier participante crea y comenta; cambia estado: owner/manager (el inquilino puede cerrar el suyo) |
| claim_expenses | participantes del contrato | inquilino crea; owner/manager aprueba y ajusta monto |
| attachments + storage.objects | según la entidad a la que pertenece | quien sube; la política de storage valida la ruta `contract_id/...` |
| notification_preferences, push_subscriptions | uno mismo | uno mismo |
| notifications | destinatario | solo servidor; el destinatario marca `read_at` |

Los "miembros" (permission `member`) leen y operan lo propio de su rol (pagar, reclamar); los "admin" además invitan, sacan participantes y editan condiciones.

### Decisiones abiertas para Nico

**D1. Idioma de tablas y columnas.** Hay que fijar el idioma de los identificadores de la base.
- Inglés: estándar de Supabase/Postgres, tipos TS generados legibles, sin tildes ni ñ. Contra: distinto al idioma del negocio.
- Español: coincide con la spec. Contra: mezcla con palabras reservadas y librerías en inglés; tildes evitadas a mano (`anio`, `contrasenia`).
- Recomendación: inglés en la base y el código; español en la interfaz. Cambiarlo después: alto (renombrar tablas, políticas, tipos y frontend).

**D2. Enums: tipo `enum` de Postgres, `text + check` o tabla de catálogo.**
- `enum`: compacto y tipado. Contra: quitar o renombrar valores exige migraciones delicadas.
- `text + check`: simple, se cambia con una migración corta. Contra: sin metadatos (nombre visible, orden).
- Catálogo: editable sin migración, con nombre y orden. Contra: más joins y FK.
- Recomendación: catálogo para listas que el negocio edita (tipos de propiedad, categorías, medios de pago, tipos de aviso); `text + check` para estados del sistema. Cambiarlo después: medio.

**D3. Montos: `numeric(14,2)` o enteros en centavos (`bigint`).**
- numeric: exacto, legible en SQL y reportes. Contra: en JS llega como string y hay que manejarlo con cuidado.
- bigint centavos: rápido y sin decimales. Contra: conversión en cada pantalla; monedas con otros decimales lo complican.
- Recomendación: numeric(14,2) (índices con numeric(18,6)). Cambiarlo después: alto (datos, funciones y frontend).

**D4. Relación pago ↔ obligación.**
- Un pago imputa a una sola obligación: simple; un pago que cubre alquiler + expensas se carga dos veces.
- Tabla `payment_allocations` (un pago reparte en varias obligaciones): refleja una transferencia única. Contra: más complejidad en formularios y RLS.
- Recomendación: 1 a 1 en el MVP; migrar a imputaciones con Mercado Pago (etapa 2). Cambiarlo después: medio (se migra creando una imputación por pago).

**D5. Archivos en Storage.**
- Un bucket privado por tipo (`contracts`, `receipts`, `claims`, `properties`) con ruta `{contract_id}/{uuid}`: políticas claras por bucket. Contra: más buckets que configurar.
- Un solo bucket privado con prefijos: menos configuración. Contra: políticas más largas.
- Recomendación: un bucket privado por tipo, URLs firmadas de corta duración, límites de tamaño y tipo MIME por bucket (videos de reclamo, ver límite). Cambiarlo después: medio (mover objetos y actualizar `attachments`).

**D6. Multimoneda en pagos.**
- Pago siempre en la moneda de la obligación: simple, saldo exacto. Contra: no refleja pagar en ARS un contrato en USD.
- Permitir otra moneda con `exchange_rate` y monto equivalente: realista. Contra: hay que definir qué cotización vale y quién la acepta.
- Recomendación: misma moneda en el MVP, con columnas `original_currency/exchange_rate` reservadas para después. Cambiarlo después: bajo si se agregan columnas nulas.

**D7. Quién es dueño de una propiedad sin contrato.**
- Tabla `property_members` (propuesta): visibilidad clara antes y entre contratos. Contra: duplica parte de `contract_participants`.
- Solo `created_by` + participantes de contratos: menos tablas. Contra: copropietarios y gestores no la ven hasta tener contrato.
- Recomendación: `property_members`. Cambiarlo después: medio.

**D8. Estado de pago de la obligación: calculado o guardado.**
- Vista calculada: siempre correcta. Contra: consultas más pesadas a gran escala.
- Columnas `paid_amount/status` mantenidas por triggers: lecturas rápidas. Contra: riesgo de desincronización.
- Recomendación: vista en el MVP; materializar si hace falta. Cambiarlo después: bajo.

**D9. Actualización automática de índices y avisos programados.** Requiere jobs y fuente de datos (BCRA/INDEC).
- Extensión `pg_cron` + Edge Function en Supabase: todo en un lugar. Contra: extensión nueva a aprobar.
- Cron de Vercel llamando a una función: usa un servicio ya aprobado. Contra: lógica repartida.
- Recomendación: pedir a research la fuente oficial (API del BCRA, series de INDEC) y luego decidir `pg_cron` + Edge Function. Cambiarlo después: bajo.

**D10. Anonimización.**
- En el lugar (`profiles` con datos vaciados): simple, mantiene FK. Contra: los datos personales viven en la misma tabla.
- Tabla separada `profile_private` con datos sensibles (DNI, teléfono): borrar es puntual y la RLS más fina. Contra: una tabla más.
- Recomendación: en el lugar para v1, con DNI/teléfono solo visibles para uno mismo y admins del contrato. Cambiarlo después: bajo.
