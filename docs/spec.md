# Especificación — Plataforma de alquileres

## Visión
Plataforma online, mobile first, para gestionar alquileres en Argentina. El centro es el propietario. Soporta largo plazo (foco del MVP) y corto plazo (etapa posterior, con calendario de disponibilidad y contrato).

## Usuarios y vistas
- **Propietario**: puede ser también inquilino de otra propiedad.
- **Inquilino**.
- **Gestores**: inmobiliarias o grupos de gestión familiar que administran propiedades de varios dueños.

El rol no se ata al usuario sino a cada contrato. Un contrato puede tener varios inquilinos (ej. una pareja) o varios propietarios (ej. hermanos). Cada participante es administrador o miembro; el administrador invita y saca a los demás. Los gestores son organizaciones con miembros.

## Funciones del MVP (largo plazo)

### Contratos
- Condiciones principales configurables que generan un contrato modelo.
- Firma física o digital; el archivo firmado queda disponible para todas las partes.
- Modalidad (largo plazo o reserva de corto plazo) definida por contrato: una propiedad puede cambiar de modalidad en el tiempo.

### Precio y ajustes
- Moneda por contrato con código ISO (ARS y USD al inicio; abierto a otros países).
- Tipo de ajuste: ICL (BCRA), IPC (INDEC), porcentaje fijo o acuerdo manual con montos cargados a mano.
- Frecuencia de ajuste configurable en meses (se negocia en cada contrato).
- Proyección del alquiler según el índice.

### Cronograma y pagos
- Al firmar se genera el cronograma completo de obligaciones (cuotas de alquiler, expensas, servicios).
- Cuotas futuras estimadas con la proyección del índice; pasan a confirmadas al publicarse el dato oficial.
- Los pagos registran lo realmente pagado; una obligación admite varios pagos parciales y muestra el saldo.
- MVP: el inquilino sube el comprobante y el propietario confirma. Método de pago intercambiable para sumar Mercado Pago después.

### Gastos
- Cada contrato lista sus gastos (expensas ordinarias y extraordinarias, ABL, agua, luz, gas) con su responsable: inquilino o propietario.
- Precargados con lo habitual (extraordinarias al propietario, el resto al inquilino), editables y reflejados en el contrato modelo.
- El inquilino carga factura y comprobante; el propietario lo ve como pagado.
- Fuente de la factura intercambiable para integrar Pago Mis Cuentas o empresas de servicios a futuro.

### Reclamos de mantenimiento
- Sin asignación de técnico en el MVP.
- Visibles para inquilinos y propietarios/administradores del contrato.
- Tipo, descripción, fotos y videos. Estados: abierto, en curso, resuelto, cerrado.
- Categorías: electrodomésticos incluidos, mantenimiento edilicio, plomería y gas, cerrajería y seguridad, plagas y humedad. Con urgencia y quién paga el arreglo.
- Si el inquilino paga el arreglo, sube la factura y el monto; el propietario aprueba y puede ajustar el monto.
- El reembolso puede dividirse entre efectivo/transferencia y crédito a descontar del alquiler. El crédito se aplica a la próxima cuota sin alterar el cronograma proyectado; el sobrante pasa al mes siguiente.

### Propiedades
- Tipos en lista editable: casa, departamento, PH, cochera, local comercial, oficina, depósito/galpón, terreno/lote, habitación.
- Campos comunes fijos (dirección, tipo, superficie, descripción) y un campo flexible con los datos de cada tipo (ej. departamento: ambientes, piso, ascensor; cochera: cubierta, moto; local: metros de frente, vidriera, habilitación).

### Notificaciones
- Inquilino: vencimiento próximo, ajuste nuevo, respuesta a reclamo.
- Propietario: comprobante a confirmar, pago atrasado, reclamo nuevo.
- Ambos: fin de contrato próximo.
- Cada usuario activa o desactiva cada tipo; todos activos por defecto.
- Canal intercambiable: push desde la web app instalable, mail si no la instaló, WhatsApp a futuro. Se registra cada aviso enviado.

## Modelo de datos (borrador aprobado)

Todas las tablas usan UUID como primary key y borrado lógico: estado (activo/inactivo) y fecha de baja. Nada se elimina; si un usuario pide borrar sus datos, se anonimiza.

| Entidad | Qué guarda |
| --- | --- |
| Usuarios | Personas registradas |
| Organizaciones | Inmobiliarias y grupos de gestión familiar, con sus miembros |
| Propiedades | Datos del inmueble; sin modalidad fija |
| Contratos | Largo plazo o reserva de corto plazo, con fechas, moneda, tipo y frecuencia de ajuste, condiciones, gastos y archivo firmado |
| Participantes | Usuario u organización + contrato + rol (propietario, inquilino, gestor) + permiso (administrador o miembro) |
| Obligaciones | Cronograma proyectado: cada cuota de alquiler, expensa o servicio, estimada y luego confirmada |
| Pagos | Lo realmente pagado, con comprobante y confirmación; admite pagos parciales |
| Créditos | Montos a descontar del alquiler (ej. reembolsos de reclamos), con su saldo |
| Índices | Valores oficiales de ICL e IPC, actualizados automáticamente |
| Reclamos | Categoría, urgencia, adjuntos, quién paga, estado y gastos asociados |
| Notificaciones | Preferencias por usuario y registro de avisos enviados |

## Stack
- Supabase: Postgres, autenticación, storage (contratos, comprobantes, fotos), seguridad por filas (RLS).
- Next.js en Vercel como web app instalable (PWA).
- Monorepo con tipos y lógica compartidos. App nativa con React Native/Expo en una etapa posterior.

## Etapas
1. MVP de largo plazo: contratos, pagos con comprobante, gastos, reclamos y notificaciones.
2. Cobro integrado con Mercado Pago.
3. Corto plazo con calendario de disponibilidad.
4. App nativa.
