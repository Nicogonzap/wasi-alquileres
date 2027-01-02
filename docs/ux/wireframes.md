# Wireframes descritos (mobile, 360 px de ancho) - borrador v0.3

Convenciones: `[ ]` botón o campo, `( )` chip, `<icono>` ícono de línea, `---` separador. Márgenes laterales 16 px, espaciado base 8 px, tarjetas con radio 16 px. Ancho mínimo de toque 48 px. Los colores son provisorios (ver propuestas).
Barra inferior en todas las pantallas raíz, igual para todos (ver mapa-app.md sección 2): Contratos | Reclamos | (Propiedades) | Pagos | Más. Solo íconos, con nombre accesible.
La pantalla de inicio es Propiedades (wireframes 1 y 2; ver boceto.html y mapa-app.md sección 2b).

## 1. Propiedades (inicio) - propietario e inquilino
```
+--------------------------------------+
| (NG) Hola, Nico    <buscar><campana 3>|
| Estado de propiedades                |
| Por pagar | Por cobrar | Dólares     |
| +----------------------------------+ |
| | $ 488.000  <ojo>                 | |
| | Alquiler y expensas - vence 10 ene| |
| | [Pagar] [Comprobante] [Contrato] | |
| +----------------------------------+ |
| [1 comprobante para confirmar      >]|
| Donde alquilás                       |
|  <tilde> Av. Cabildo 1234   $ 488.000|
|          Al día - vence 10 ene       |
| Las que alquilás a otros             |
|  <octógono> Zeballos 580    $ 760.000|
|          Deuda - 2 meses             |
|  <triángulo> Mitre 245      $ 120.000|
|          Atraso - venció 5 ene       |
|  <reloj> San Martín 900     $ 410.000|
|          En revisión                 |
|  <punteado> Cochera Gorriti 77       |
|          Libre                       |
| Accesos rápidos [banners]            |
| Últimas actividades     Ver todas >  |
+--------------------------------------+
| <papiro> <llave> (EDIFICIO) <$> <menú>|
```
Componentes:
- Fila de propiedad: mínimo 64 px, toda tocable. Ícono de estado (24 px), dirección, estado en texto, dato clave, monto a la derecha. Nombre accesible: dirección, estado, meses y monto.
- Tarjeta principal: botones de 60 px de alto; montos por moneda, nunca sumadas.
- Barra: ver mapa-app.md sección 2.
Más de cinco propiedades: "Ver todas". Sin propiedades: estado vacío con "Cargar propiedad" o "Aceptar invitación".

## 2. Propiedades - solo inquilino
Misma barra y estructura, pestañas "Por pagar / Dólares" y lista sin títulos de grupo.

## 3. Detalle de contrato
```
| <atrás>  Av. Cabildo 1234, 4B   <...>|
| (Vigente) (Sos propietario)          |
| 1 mar 2026 - 28 feb 2028  ARS        |
| +----------------------------------+ |
| | Alquiler actual  $ 450.000       | |
| | Próximo ajuste 1 mar - IPC c/3m  | |
| |                 [Ver proyección] | |
| +----------------------------------+ |
| Resumen | Cronograma | Gastos | Docs | Personas   <- pestañas desplazables
| Partes                               |
|  <usr> Juan P. - Inquilino (admin)   |
|  <usr> Marta P. - Inquilina          |
|  <usr> Ana G. - Propietaria (admin)  |
| Contrato firmado  <pdf> contrato.pdf |
|    [Ver] [Descargar]                 |
| Fin de contrato en 14 meses          |
```
Contrato en borrador: tarjeta superior "Falta firmar" con botón "Subir contrato firmado". Acciones secundarias en menú "...": editar condiciones, finalizar, anular.

## 4. Cronograma de pagos
```
| Pagos                     <filtro>   |
| (Todos)(Por pagar)(En revisión)(Pagos)|
| Diciembre 2026                       |
| +----------------------------------+ |
| | Alquiler          $ 450.000      | |
| | Av. Cabildo - Vence 5 dic        | |
| | (Parcial) pagado 300.000         | |
| | Saldo 150.000   [Subir comprob.] | |
| +----------------------------------+ |
| | Expensas ord.     $ 38.000       | |
| | (Pagada) por inquilino           | |
| +----------------------------------+ |
| Enero 2027                           |
| | Alquiler  $ 487.000 (Estimado)   | |
| | Crédito reclamo -$ 20.000        | |
```
Estados con texto + ícono + color: Estimada, Confirmada, En revisión, Parcial, Pagada, Atrasada. El crédito se muestra como línea aparte que resta, sin tocar el monto proyectado. Meses futuros colapsados.

## 5. Subir comprobante (pantalla completa o bottom sheet alto)
```
| <cerrar>  Subir comprobante          |
| Alquiler dic - Av. Cabildo           |
| Saldo a pagar        $ 150.000       |
| Monto pagado   [ $ 150.000        ]  |
| Fecha          [ 4 dic 2026       ]  |
| Método   (Transferencia)(Efectivo)(Otro)|
| Comprobante                          |
| +----------------------------------+ |
| |  <cámara> Sacar foto             | |
| |  <clip> Elegir archivo (PDF/img) | |
| +----------------------------------+ |
| Nota (opcional) [                 ]  |
| [        Enviar al propietario    ]  |
| Ayuda: el propietario lo va a revisar|
```
Éxito: pantalla corta con tilde, "Enviado. Te avisamos cuando lo confirmen" y botón "Volver a pagos". Vista del propietario: igual con imagen grande del comprobante y [Confirmar] [Otro monto] [Rechazar].

## 6. Reclamos - lista
```
| Reclamos                  <filtro>   |
| (Abiertos)(En curso)(Resueltos)(Todos)|
| +----------------------------------+ |
| | <gota> Pérdida en baño   (Urgente)| |
| | Av. Cabildo - Plomería y gas     | |
| | (Abierto) hace 2 días  <foto 3>  | |
| +----------------------------------+ |
| | <llave> Cerradura trabada        | |
| | (En curso) pagó: inquilino       | |
| +----------------------------------+ |
|                                  [+] |   <- botón flotante
```
Vacío: "Sin reclamos. Si algo se rompe, avisá desde acá" + botón "Nuevo reclamo".

## 6b. Nuevo reclamo
```
| <atrás> Nuevo reclamo   paso 1 de 3  |
| Contrato [ Av. Cabildo 1234, 4B  v ] |
| Categoría (grilla de 5 con ícono)    |
| (Electrodom.)(Edilicio)(Plomería/gas)|
| (Cerrajería)(Plagas/humedad)         |
| Urgencia (Baja)(Media)(Alta)         |
| Describí el problema [          ]    |
| Fotos y videos  [+][img][img]        |
| ¿Quién paga el arreglo?              |
| (Propietario)(Inquilino)(A definir)  |
| [            Enviar reclamo        ] |
```
Detalle del reclamo: línea de tiempo (Abierto > En curso > Resuelto > Cerrado), mensajes, adjuntos, bloque "Arreglo" (factura, monto, aprobar/ajustar) y bloque "Reembolso" con dos campos (Efectivo/transferencia | Crédito) que suman el total y aviso "El crédito se descuenta de la próxima cuota".

## 7. Administrar propiedades (desde Más, solo propietarios; nombre por confirmar)
Lista: tarjetas con foto (o ícono del tipo), dirección, tipo, estado (Alquilada / Libre) y rol. Botón flotante "+".
Alta/edición: Tipo (selector) > Dirección > Superficie > Descripción > "Datos de [tipo]" (campos dinámicos: departamento: ambientes, piso, ascensor; cochera: cubierta, moto; local: frente, vidriera, habilitación) > Fotos. Guardar. Los tipos son lista editable (gestores/administradores).

## 8. Notificaciones
```
| <atrás> Notificaciones  <engranaje>  |
| Hoy                                  |
| (o) Comprobante a confirmar          |
|     Juan P. subió el pago de dic     |
| Ayer                                 |
|     Ajuste nuevo desde 1 mar +8,2%   |
| Anteriores ...                       |
```
Punto de color + negrita para no leídas. Engranaje -> Preferencias: lista de tipos con interruptor, agrupados por "Como inquilino" / "Como propietario" / "Ambos". Banner si falta instalar la app o dar permiso push.

## 9. Más
```
| Más                                  |
| <edificio> Administrar propiedades > |   <- solo propietarios
| <personas> Organizaciones          > |
| <campana> Notificaciones           > |
| (Avatar) Perfil                    > |
| <ayuda> Ayuda                      > |
```
Perfil incluye apariencia, privacidad y mis datos, y cerrar sesión.

## 10. Elementos transversales
- Bottom sheets: selector de contrato, filtros, confirmaciones y acciones rápidas ("..."). Se cierran con arrastre, botón y Esc.
- Cada pantalla tiene estados: cargando (esqueleto), vacío (ilustración + texto amable + acción), error (mensaje claro + reintentar) y sin conexión (banner).
- Montos con formato argentino ($ 1.250.000,00; moneda siempre visible); fechas "5 dic 2026".
- Accesibilidad: contraste AA mínimo, texto base 16 px, escalable; estado nunca solo por color; etiquetas en campos; foco visible; respeto de "reducir movimiento"; modo oscuro desde el inicio.
