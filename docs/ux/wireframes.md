# Wireframes descritos (mobile, 360 px de ancho) - borrador v0.1

Convenciones: `[ ]` botón o campo, `( )` chip, `<icono>` ícono de línea, `---` separador. Márgenes laterales 16 px, espaciado base 8 px, tarjetas con radio 16 px. Ancho mínimo de toque 48 px. Los colores son provisorios (ver propuestas).
Barra inferior en todas las pantallas raíz (v0.2, ver mapa-app.md sección 2): con propiedades Inicio | Propiedades | (Pagar) | Alquileres | Más; sin propiedades Inicio | Alquileres | (Pagar) | Cuentas | Más. Contratos, Pagos y Reclamos pasan a ser pestañas o accesos dentro de Alquileres/Propiedades.
Los wireframes 1 y 2 (Inicio) quedaron superados por el boceto visual docs/ux/boceto.html y la sección 2b de mapa-app.md: tarjeta con pestañas y monto grande, 3 botones, píldora, banners de accesos rápidos y "Últimas actividades". Las demás pantallas siguen vigentes en contenido.

## 1. Inicio - propietario (también gestor con selector de contexto)
```
+--------------------------------------+
| Hola, Ana            <campana 2>     |
| (Todos)(Como propietario)(Como inq.) |   <- chips solo si hay más de un contexto
|                                      |
| +----------------------------------+ |
| | Cobros de diciembre              | |
| | $ 1.250.000        ver detalle > | |
| | Cobrado 2 de 3  [=====>    ]     | |
| | USD 400 pendientes en 1 contrato | |
| +----------------------------------+ |
|                                      |
|  (o)       (o)       (o)       (o)   |   <- accesos rápidos circulares
| Contrato  Confirmar  Propiedad Invitar|
|  nuevo     pagos      nueva           |
|                                      |
| Para hacer                      (3)  |
| +----------------------------------+ |
| |<ok> Confirmar comprobante        | |
| |  Juan P. - Alquiler dic  $450.000| |
| |  Propietario        [Revisar]    | |
| +----------------------------------+ |
| |<!> Pago atrasado: Av. Cabildo 12 | |
| +----------------------------------+ |
| |<llave> Reclamo nuevo: pérdida    | |
| +----------------------------------+ |
|                                      |
| Mis contratos           Ver todos >  |
| [tarjeta][tarjeta] -> carrusel       |
|                                      |
| Actividad reciente                   |
|  Comprobante confirmado - ayer       |
+--------------------------------------+
| Inicio | Contratos | Pagos | Reclam. | Más |
```
Notas: la tarjeta resumen cambia de contenido según rol (cobros para propietario, próxima cuota para inquilino). Si hay varias monedas se muestran por separado, nunca sumadas. "Para hacer" ordena por urgencia/vencimiento. Estado vacío: ilustración simple + "Todo al día" + acceso a cargar contrato.

## 2. Inicio - inquilino
```
| Hola, Juan            <campana 1>    |
| +----------------------------------+ |
| | Próxima cuota - vence 5 ene      | |
| | $ 450.000     (Estimado)         | |
| | Faltan 17 días   [Subir comprob.]| |
| +----------------------------------+ |
|  (o)        (o)        (o)      (o)  |
| Subir     Cargar    Nuevo     Mi     |
| comprob.  gasto     reclamo  contrato|
| Para hacer                           |
|  <i> Ajuste nuevo: +8,2% desde mar   |
|  <clip> Expensas de dic sin cargar   |
| Mis contratos / Actividad reciente   |
```
Usuario con dos roles: "Para hacer" mezcla ambos; cada ítem lleva etiqueta "Propietario" o "Inquilino" con ícono distinto al color.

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

## 7. Propiedades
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

## 9. Perfil / Más
```
| Más                                  |
| (Avatar) Ana Gómez   ver perfil >    |
| Contexto: Yo  [Cambiar v]            |
| <casa> Propiedades                   |
| <edificio> Organizaciones            |
| <campana> Notificaciones             |
| <luna> Apariencia (claro/oscuro/sis.)|
| <ayuda> Ayuda y contacto             |
| <candado> Privacidad y mis datos     |
| <salir> Cerrar sesión                |
```

## 10. Elementos transversales
- Bottom sheets: selector de contrato, filtros, confirmaciones y acciones rápidas ("..."). Se cierran con arrastre, botón y Esc.
- Cada pantalla tiene estados: cargando (esqueleto), vacío (ilustración + texto amable + acción), error (mensaje claro + reintentar) y sin conexión (banner).
- Montos con formato argentino ($ 1.250.000,00; moneda siempre visible); fechas "5 dic 2026".
- Accesibilidad: contraste AA mínimo, texto base 16 px, escalable; estado nunca solo por color; etiquetas en campos; foco visible; respeto de "reducir movimiento"; modo oscuro desde el inicio.
