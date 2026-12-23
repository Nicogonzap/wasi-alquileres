# Mapa de la app (MVP largo plazo) - borrador v0.1

Mobile first. Escritorio: misma estructura con barra lateral en lugar del menú inferior (ver al final).
Referencia de patrones (no de marca): Mercado Pago / Mercado Libre. Colores y tipografía son provisorios.

## 1. Principio: el rol es por contrato, no por usuario
- No hay "modo propietario" ni "modo inquilino". Hay una sola app y un solo menú.
- Cada contrato, pago, reclamo y gasto lleva una etiqueta de rol visible ("Sos propietario" / "Sos inquilino" / "Gestionás para X").
- La home agrupa lo pendiente "para hacer" y lo ordena por urgencia, sin importar el rol. Cada tarjeta indica el rol con una etiqueta de color más texto (no solo color).
- Filtro de contexto en el encabezado de la home y de las listas: chips "Todos", "Como propietario", "Como inquilino" y, si pertenece a organizaciones, una chip por organización. Los chips solo aparecen si el usuario tiene más de un rol/contexto.
- Usuario con un solo rol: no ve chips ni etiquetas redundantes (home más limpia).
- Gestor (organización): el selector de contexto permite elegir "Yo" u "Organización X". Dentro de la organización ve las propiedades y contratos de todos los dueños que administra, con el nombre del propietario en cada tarjeta. Los permisos (administrador/miembro) controlan botones: invitar, sacar, editar condiciones.
- Los botones de acción dependen del rol en ese contrato: el propietario ve "Confirmar pago"; el inquilino ve "Subir comprobante".

## 2. Menú inferior (5 ítems) - v0.2, reemplaza al de v0.1
Estructura tomada de Mercado Pago: 2 ítems, botón central destacado, 2 ítems. El menú se arma según los datos del usuario (el rol sigue siendo por contrato; esto solo decide qué secciones existen).

| Posición | Con propiedades | Sin propiedades | Ícono |
| --- | --- | --- | --- |
| 1 | Inicio | Inicio | casa |
| 2 | **Propiedades** (visión propietario: cobros, mis propiedades, confirmar pagos) | **Alquileres** | edificio / documento |
| 3 (central) | **Pagar** | **Pagar** | billetera |
| 4 | **Alquileres** (visión inquilino: contrato, proyección, gastos) | **Cuentas** (expensas, servicios, gastos) | documento / recibo |
| 5 | Más | Más | menú |

Nombres propuestos (alternativas entre paréntesis, a decidir por Nico):
- Propietario: "Propiedades" (alt.: "Mis propiedades", "Cobros"). Es un sustantivo corto, cabe en la barra y no suena a rol.
- Inquilino: "Alquileres" (alt.: "Mi alquiler", "Contratos"). "Contratos" suena legal y no cubre proyección ni gastos.
- Cuarto lugar sin propiedades: "Cuentas" (alt.: "Gastos"). Con propiedades, Cuentas pasa a ser pestaña dentro de Alquileres y atajo del botón Pagar.
- Contrato, Proyección y Gastos son pestañas dentro de Alquileres, no ítems de barra.
- Si el usuario es solo propietario (sin alquileres propios), el botón central pasa a "Cobros" (confirmar comprobantes). Pendiente de validar.

Botón central: "Pagar" (no "Subir comprobante"). Es la acción más frecuente y urgente del inquilino. Abre una hoja inferior con: Pagar alquiler, Pagar expensas o servicios, Subir comprobante, Cargar gasto. "Subir comprobante" queda también como botón en la tarjeta del Inicio. Hasta la Etapa 2 (cobros con Mercado Pago), "Pagar" lleva a datos de transferencia + subir comprobante.

- Campana y búsqueda arriba a la derecha del saludo en pantallas raíz, con contador en la campana.
- Etiquetas siempre con texto debajo del ícono (accesibilidad). Área táctil mínima 48x48 px.
- Reclamos deja de ser ítem de barra: se llega desde banner "Cargá un reclamo", desde Alquileres y desde Más.
- Si el usuario es propietario sin propiedades aún, Inicio muestra la píldora "¿Tenés una propiedad? Cargala acá".

## 2b. Inicio (estructura estilo Mercado Pago)
1. Saludo con avatar (iniciales) + búsqueda + campana con badge.
2. Tarjeta principal con pestañas "Por pagar / Por cobrar / Dólares" (solo aparecen las que aplican), monto grande con ojo para ocultar, texto de vencimiento y 3 botones grandes: Pagar, Comprobante, Contrato.
3. Píldora flexible: un solo aviso variable (ajuste próximo, comprobante por confirmar, invitación, completar datos).
4. "Accesos rápidos" (carrusel de banners, lugar del carrusel "Beneficios" de MP): Pagá tu alquiler, Pagá expensas y servicios, Cargá un reclamo. Sin publicidad ni beneficios.
5. Al scrollear: tarjetas de resumen lado a lado, proyección, "Últimas actividades" con "Ver todas".
6. Aviso a pantalla completa (interstitial): se muestra al abrir la app cuando se acerca el vencimiento (ej. 15 días antes; el plazo es configurable). Título del aviso, ilustración, X para cerrar, un botón principal ("Pagar $ 487.000") y puntos de paginación si hay más de un aviso. Una vez cerrado no vuelve a salir ese día. Funcionalidad diseñada; su activación se decide más adelante.

## 3. Qué ve cada rol (en cada contrato)
| Elemento | Propietario | Inquilino | Gestor (org) |
| --- | --- | --- | --- |
| Accesos rápidos de Inicio | Cargar contrato, Confirmar pagos, Nueva propiedad, Invitar | Subir comprobante, Cargar gasto, Nuevo reclamo, Mi contrato | Los del propietario + cambiar de dueño/org |
| Pago | Confirma o rechaza comprobante | Sube comprobante | Igual que propietario si es administrador |
| Gastos | Ve lo que pagó el inquilino; edita responsables | Carga factura y comprobante | Edita |
| Reclamo | Aprueba monto, ajusta reembolso, cambia estado | Crea, adjunta, sube factura | Gestiona |
| Condiciones/ajuste | Edita (si es administrador) | Solo lectura + proyección | Edita |
| Invitar/sacar | Administradores de su rol | Administradores de su rol | Administradores de la org |

Regla: un administrador invita y saca a participantes de su mismo rol; para sumar a la otra parte (ej. inquilino) se invita desde el contrato indicando el rol. (Duda de producto 3.)

## 4. Pantallas del MVP
Raíz = visible en menú; las otras se abren dentro.

**Acceso**
1. Bienvenida / ingreso / registro (mail + contraseña o enlace mágico; a definir con backend).
2. Aceptar invitación (llegó por mail/enlace): muestra contrato, rol propuesto, aceptar/rechazar.
3. Instalar la app (guía breve de PWA y pedido de permiso de push, en contexto, nunca al primer segundo).

**Inicio (raíz)**
4. Inicio: encabezado con saludo y campana, tarjeta resumen (próximo vencimiento o cobros del mes), accesos rápidos circulares, "Para hacer", "Actividad reciente", "Mis contratos" (carrusel).

**Contratos (raíz)**
5. Lista de contratos: tarjetas con propiedad, rol, estado (vigente, por vencer, borrador, finalizado), próximo vencimiento. Filtros.
6. Detalle de contrato: cabecera (propiedad, partes, rol), pestañas Resumen / Cronograma / Gastos / Documentos / Personas.
7. Nuevo contrato (asistente, 5 pasos): propiedad, partes, condiciones y plazo, precio y ajuste, gastos y revisión (ver flujo A).
8. Condiciones del contrato y contrato modelo (vista previa, descargar PDF).
9. Firma: elegir física o digital; subir archivo firmado; ver archivo firmado (firma digital: servicio a decidir).
10. Ajuste y proyección: tipo, frecuencia, índice, tabla de próximos valores estimados/confirmados, gráfico simple.
11. Gastos del contrato: lista por tipo con responsable; editar responsable; agregar tipo.
12. Cargar gasto: tipo, período, monto, factura y comprobante (ver flujo C).
13. Personas del contrato: participantes, rol, permiso, invitar, sacar, cambiar permiso.

**Pagos (raíz)**
14. Cronograma de pagos (todos los contratos o filtrado): obligaciones por mes con estado (estimada, confirmada, parcial, pagada, atrasada, en revisión), saldo.
15. Detalle de obligación: monto, vencimiento, pagos registrados, saldo, crédito aplicado, botón según rol.
16. Subir comprobante: monto, fecha, método, archivo/foto (ver flujo B).
17. Confirmar comprobante (propietario): ver archivo, confirmar, confirmar otro monto, rechazar con motivo.

**Reclamos (raíz)**
18. Lista de reclamos: filtros por estado, urgencia, contrato.
19. Nuevo reclamo: contrato, categoría, urgencia, descripción, fotos/videos, quién paga (ver flujo D).
20. Detalle de reclamo: línea de tiempo de estados, mensajes, adjuntos, factura, reembolso.
21. Reembolso: aprobar/ajustar monto y dividir efectivo/transferencia vs crédito.

**Más**
22. Más (menú): perfil, propiedades, organizaciones, notificaciones, ayuda, salir.
23. Propiedades: lista y buscador. 24. Detalle de propiedad (datos comunes + campos del tipo, contratos asociados). 25. Alta/edición de propiedad (campos dinámicos según tipo).
26. Organizaciones: lista, detalle (miembros, propiedades, contratos), invitar miembros.
27. Notificaciones (bandeja): lista con leídas/no leídas, tocar lleva al objeto.
28. Preferencias de notificaciones: interruptor por tipo y canal.
29. Perfil: datos, idioma fijo en español, tema (claro/oscuro/sistema), privacidad, pedir borrado/anonimización de datos.
30. Estados transversales: vacíos, error, sin conexión, cargando (esqueleto).

## 5. Flujos principales
Notación: [pantalla] -> acción. Cada flujo debe poder cerrarse en un máximo de 3-5 toques sobre lo esencial.

**A. Cargar contrato (propietario/gestor)**
Inicio/Contratos "+" -> [Propiedad] elegir existente o crear (alta rápida con tipo y dirección) -> [Partes] sumar inquilinos por mail/teléfono (opcional ahora, se pueden invitar después) y otros propietarios -> [Condiciones] fechas, modalidad (largo plazo), moneda (ARS/USD), monto, día de vencimiento -> [Ajuste] tipo (ICL, IPC, % fijo, manual), frecuencia en meses; se muestra la proyección -> [Gastos] lista precargada con responsable editable -> [Revisión] resumen + contrato modelo -> Guardar como borrador o "Listo para firmar" -> [Firma] subir archivo firmado o firma digital -> al firmar se genera el cronograma completo. Se puede salir y retomar (borrador guardado automáticamente).

**B. Subir comprobante y confirmarlo**
Inquilino: Inicio "Subir comprobante" o Pagos > obligación -> [Subir comprobante] monto (precargado con saldo; editable por pago parcial), fecha, método (transferencia/efectivo/otro), foto o archivo -> Enviar -> estado "En revisión". Notifica al propietario.
Propietario: notificación o "Para hacer" -> [Confirmar comprobante] ve archivo y monto -> Confirmar (obligación pasa a pagada o parcial con saldo) o Rechazar con motivo (notifica al inquilino, que puede volver a subir).

**C. Cargar gasto (inquilino)**
Contrato > Gastos o acceso rápido "Cargar gasto" -> elegir tipo (expensas, ABL, agua, luz, gas...) -> período y monto -> adjuntar factura y comprobante de pago -> Enviar. El propietario lo ve como pagado en el cronograma. Si el responsable es el propietario, el inquilino sube la factura y el pago se marca para reembolso (duda 5).

**D. Reclamo y reembolso**
Inquilino: Reclamos "+" -> contrato -> categoría -> urgencia -> descripción -> fotos/videos -> "¿Quién paga el arreglo?" (propietario / inquilino) -> Enviar (estado abierto).
Propietario: ve reclamo, cambia a "en curso", responde. Si pagó el inquilino: inquilino sube factura y monto -> propietario aprueba o ajusta el monto -> define reembolso: parte efectivo/transferencia y parte crédito (control deslizante o dos campos que suman el total) -> el crédito se aplica a la próxima cuota; el sobrante pasa al mes siguiente (se muestra en el cronograma como línea "Crédito por reclamo #", sin cambiar el monto proyectado). Resuelto -> cerrado (por cualquiera de las partes administradoras).

**E. Ver ajuste y proyección**
Contrato > Resumen "Próximo ajuste" -> [Ajuste y proyección] valor actual, próximo ajuste (fecha, índice, % estimado) y tabla de meses; las cuotas estimadas tienen etiqueta "Estimado" y pasan a "Confirmado" cuando se publica el dato oficial. Se avisa por notificación de ajuste nuevo.

**F. Notificaciones y preferencias**
Campana -> bandeja -> tocar lleva al objeto. Más > Notificaciones > Preferencias: interruptor por tipo (todos activos por defecto) y aviso del canal en uso (push o mail). Si no instaló la app, banner "Instalá la app para recibir avisos".

**G. Invitar participantes**
Contrato > Personas (o organización > Miembros) -> Invitar -> mail o teléfono, rol (propietario/inquilino), permiso (administrador/miembro) -> enviar enlace. El invitado ve [Aceptar invitación]; si no tiene cuenta, se registra. El administrador puede reenviar, cancelar o sacar.

## 6. Escritorio (adaptación)
- Barra lateral izquierda con los mismos ítems (según tenga o no propiedades) + Más expandido; "Pagar" como botón destacado arriba; campana arriba a la derecha.
- Contenido en columnas: lista a la izquierda y detalle a la derecha (maestro-detalle) en Contratos, Pagos y Reclamos.
- Bottom sheets pasan a diálogos centrados; el ancho máximo de lectura es ~720 px.
- Inicio: tarjeta resumen y accesos arriba, "Para hacer" y "Actividad" en dos columnas.

## 7. Dudas de producto
1. Gestor: ¿cobra o recibe notificaciones en nombre del dueño? ¿El dueño final tiene acceso propio?
2. ¿Un inquilino puede quedar sin propietario con cuenta (propietario no usa la app)? ¿Se carga contacto sin invitación?
3. ¿Quién puede invitar a la contraparte (inquilino invitado por propietario, y viceversa)?
4. Pago en USD con contrato en ARS (o al revés): ¿se registra tipo de cambio?
5. Gasto cuyo responsable es el propietario pero lo paga el inquilino: ¿genera crédito automático?
6. ¿Ventana de tiempo para rechazar un comprobante o editar un reclamo cerrado?
7. Multas/intereses por atraso: fuera de alcance del MVP?
8. Cantidad máxima de adjuntos y tamaño de videos.
