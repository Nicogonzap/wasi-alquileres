# Relevamiento de plataformas de gestión de alquileres (foco Sudamérica)

Fecha del informe: 2026-12-19. Todas las fuentes se consultaron ese día.
Autor: agente research. No se decide nada: lo que sigue son hallazgos y propuestas.

Convenciones: **[V]** = verificado en la página oficial del producto o en documentación oficial. **[T]** = dicho por un tercero (directorio, blog, nota de prensa); **[I]** = inferido por mí. Los precios cambian rápido y están en moneda local sin ajustar.

Limitaciones: Capterra y la documentación de Mercado Libre developers devolvieron 403 al abrirlas; sus datos vienen del resumen de los resultados de búsqueda. No pude abrir sitios oficiales de Rents, Gestion Domus ni Leasity. No pude abrir avail.co.

## 1. Resumen ejecutivo

- Argentina tiene un mercado de software de administración de alquileres bastante poblado, pero orientado a **inmobiliarias y administradores** (Krenta, Forux, Gestion Domus, InmoPC). Para **propietario particular** hay pocas opciones: Rents (gratis, según Capterra) y YoFacturo (facturación, sin ajuste automático).
- El ajuste automático por ICL/IPC (y UVA/RIPTE en Forux) con datos oficiales es el diferencial más repetido. Todos los competidores serios lo tienen, así que es requisito de entrada y no un diferenciador.
- Nadie de los relevados publica en su sitio funciones de reclamos con fotos/costos y crédito a descontar del alquiler, ni un cronograma proyectado que pase de estimado a confirmado. Eso es lo más cercano a un hueco en la oferta, **[I]** pendiente de verificar con demos.
- Integración con portales: en Argentina solo la hacen los CRM inmobiliarios (Forux: Mercado Libre y Zonaprop; Mapaprop: Zonaprop y Argenprop). Los portales no ofrecen API abierta salvo **Mercado Libre Inmuebles**, que sí tiene API pública documentada.
- Fuera de Argentina el modelo dominante es distinto: Houm (Chile) y QuintoAndar (Brasil) son inmobiliarias digitales que cobran comisión y garantizan el pago; no son SaaS.

## 2. Tabla comparativa de funcionalidades

Leyenda: Sí = confirmado en fuente indicada; No = la fuente dice que no; ? = no confirmado.

| Plataforma | País | Público | Ajuste ICL/IPC | Cobros / mora | Recibos | Gastos/expensas | Reclamos | Notificaciones | App móvil | Portal inquilino/propietario | Portales de avisos | API pública |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Krenta | AR | Inmobiliarias, 40-300+ contratos | Sí (IPC, ICL) [V] | Sí: saldos, avisos de deuda [V] | Sí, por mail/WhatsApp [V] | Sí: gastos y descuentos [V] | Sí: "gestión de incidentes" [V] | Mail y WhatsApp [V] | ? | Sí, ambos [V] | No mencionado [V] | No mencionada [V] |
| Forux | AR | Inmobiliarias y propietarios | Sí (ICL, IPC, UVA, RIPTE, custom) [V] | Sí: mora a fecha de pago, pago dividido [V] | Sí, numerados [V] | ? | ? | Gmail/Google Calendar [V] | iOS; Android "próximo" [V] | Sí, ambos [V] | Mercado Libre, Zonaprop (extensión Chrome) [V] | ? |
| Rents | AR | Propietarios con 1-10 alquileres | Sí (ICL, IPC, UVA) [T Capterra] | Registro de pagos [T] | Sí, digitales + ARCA [T] | ? | ? | ? | Web y móvil [T] | ? | ? | ? |
| Gestion Domus | AR | Inmobiliarias 10 a cientos de contratos | Sí (ICL, IPC) [T Capterra] | Sí: mora, liquidaciones, pagos online [T] | ? | ? | ? | ? | ? | ? | ? | ? |
| YoFacturo (alquileres) | AR | Quien gestiona 10-500 contratos | **No** (carga manual) [V] | Cuenta corriente, recordatorios WhatsApp 3/7/15 días, link Mercado Pago [V] | Factura electrónica con CAE [V] | Expensas como ítems de la factura [V] | No [V] | WhatsApp [V] | App (sin detalle de alquileres) [V] | No mencionado [V] | No [V] | No mencionada |
| InmoPC / InmoSuite | AR | Inmobiliarias con foco en alquileres | Sí [T developargentina] | ? | ? | ? | ? | No WhatsApp [T] | No (escritorio) [T] | ? | Sí [T] | ? |
| Tokko Broker | AR / región | Inmobiliarias (CRM) | Parcial [T] | ? | ? | ? | ? | WhatsApp parcial [T] | App iOS [T] | ? | Sí [T] | No encontrada |
| Navent CRM (Zonaprop/Argenprop) | AR | Inmobiliarias que ya publican | No [T] | No | No | No | No | No | ? | ? | Solo propios [T] | Cerrado [T] |
| Leasity | CL | Administradores de arriendos | Sí: UF, IPC o tasa fija [T docs de ayuda] | ? | ? | ? | ? | ? | ? | Propietarios ven pagos y documentos [T] | ? | ? |
| Houm | CL, CO | Propietarios individuales | n/a (es servicio, no software) | Cobra el arriendo por el dueño [T] | ? | Gestiona mantenimiento [T] | Sí (servicio) [T] | ? | App [I] | ? | Tienda oficial en Portal Inmobiliario [V link] | No |
| QuintoAndar | BR | Propietarios e inquilinos | n/a | Garantiza el pago el día 12 [T] | ? | ? | ? | ? | App [I] | ? | Es su propio portal | No |
| Buildium (ref.) | EEUU | Administradores | n/a | Sí (EFT, tarjeta) [V] | ? | Contabilidad completa [V] | Mantenimiento [V] | ? | ? | Portales [V] | Syndication de avisos [V] | Open API solo en Premium [V] |
| TenantCloud (ref.) | EEUU | Propietarios y administradores | n/a | Cobro de renta [V] | ? | Contabilidad (Pro) [V] | ? | ? | ? | ? | Listing [V] | ? |

## 3. Fichas por plataforma

### Argentina

**Krenta** - https://krenta.com
- Qué es: software de administración de alquileres para inmobiliarias y administraciones de Buenos Aires, mediano y largo plazo; no temporarios. [V]
- Funciones: carga de contratos desde PDF con IA, indexación IPC/ICL, recibos y liquidaciones por mail/WhatsApp, saldos de inquilinos y propietarios, avisos de pago con alias, portal para inquilinos y propietarios, control de caja, factura ARCA de honorarios, alertas de vencimiento, incidentes. [V]
- Precio (mensual, ARS, actualizado trimestralmente por IPC): Inicial $40.500 (40 contratos), Profesional $63.000 (120), Corporativo $83.000 (300; +100 contratos = $14.000). Todas las funciones en todos los planes. [V]
- Portales/API: no menciona ninguno. [V]

**Forux** - https://forux.com.ar
- Qué es: gestión para inmobiliarias argentinas, combina administración de alquileres con CRM comercial. [V]
- Funciones: ajustes ICL, IPC, UVA, RIPTE y personalizados con periodicidad por contrato; mora calculada; recibos numerados; liquidación al propietario con comisión; contratos en pesos y dólares; copropiedad; portales de propietario e inquilino; ARCA; carga de cartera con IA desde Excel/PDF/fotos. [V]
- Publica en la web propia, Mercado Libre y Zonaprop, con sincronización de precios y estados; Zonaprop mediante extensión de Chrome (señal de que no hay API oficial para ellos). [V; la lectura sobre la extensión es [I]]
- Precio (mensual, ARS): Inicial $59.900 (20 propiedades), Pro $99.900 (75), Premium $159.900 (ilimitadas, con web y portales), Comercial $89.900; web y portales +$39.900 en Inicial/Pro; 14 días de prueba. [V]
- App: iPhone/iPad; Android próximamente. [V]
- Es el competidor más completo y el único relevado que cubre contratos en dólares y UVA.

**Rents** - sitio oficial no confirmado (ficha: https://www.capterra.co.uk/software/1110826/Rents)
- App web y móvil gratuita para propietarios argentinos con 1 a 10 alquileres: ajuste ICL/IPC/UVA con datos BCRA/INDEC, contratos, pagos, recibos digitales, factura ARCA. [T Capterra vía búsqueda; no pude abrir la ficha]
- Es el competidor más directo de nuestro público (propietario particular). Verificar si es realmente gratis y qué limita.

**Gestion Domus** - sitio oficial no encontrado (ficha: https://www.capterra.co.uk/software/1236945/Gestion-Domus)
- Inmobiliarias y administradores de terceros, 10 a cientos de contratos; ICL e IPC, mora, liquidaciones, ARCA, pagos online. [T Capterra]

**YoFacturo (módulo alquileres)** - https://yo-facturo.com/alquileres/
- Facturación recurrente automática, contratos PDF con firma electrónica, cuenta corriente por inquilino, recordatorios por WhatsApp a 3/7/15 días con link de Mercado Pago. [V]
- No ajusta por ICL/IPC (carga manual), no liquida al propietario, no administra consorcio. [V]
- Precio mensual ARS: $20.000 / $50.000 / $75.000 / $150.000 / a medida; 30 días de prueba. [V]

**InmoPC / InmoSuite, Tokko Broker, Navent CRM** - ver https://www.developargentina.com/blog/software-inmobiliaria-argentina-2026
- Precios estimados por un tercero que vende desarrollo a medida (sesgo): InmoPC ARS 15.000-80.000/mes, Tokko USD 80-300/mes por inmobiliaria, Navent CRM incluido en algunos planes premium de Zonaprop. [T, baja confianza]
- Sin links oficiales verificados.

**Mapaprop** - https://help.mapaprop.com (documentación)
- CRM inmobiliario que publica en Zonaprop y Argenprop (ver sección 4). Útil como evidencia de cómo se integran los portales. [V changelog]

**Roomix** - https://roomix.ai/portales-inmobiliarios-argentina
- Buscador con IA, con listado comparativo de portales argentinos; tiene MCP oficial para ChatGPT/Claude. Es parte interesada (se describe a sí mismo). [T]

### Chile

**Leasity** - https://www.leasity.com (la home no devolvió contenido); ayuda: https://intercom.help/leasity/es/articles/6461430-que-es-leasity
- Software de administración de arriendos. Reajuste automático por UF, IPC o tasa fija; para contratos en UF elige qué UF aplicar; propietarios ven pagos y documentos. [T, centro de ayuda de la empresa]

**Houm** - https://www.houm.com (no abierto); tienda oficial: https://www.portalinmobiliario.com/tienda-oficial/arriendo/casa/profesional/_CategID_1459_Tienda_houm_af_to
- Corredora y administradora digital en Chile y Colombia; ~20.000 propiedades. Corretaje: ~50% del primer mes; administración: ~7-9% mensual (según un sitio tercero). Cobra el arriendo, gestiona mantenimiento, garantía de pago. [T; tarifas sin verificar en su sitio]
- Vende vía Portal Inmobiliario como tienda oficial. Hay reclamos de propietarios en https://www.reclamos.cl/houm/reclamo/2023/oct/houm-p-sima-gesti-n-nula-administraci-n [V que existen]

**BReal** (software de administración sobre Salesforce, contratos, edificios y centros comerciales). Fuente: https://www.df.cl/df-mas/punto-de-partida/una-plataforma-para-administrar-arriendos-la-nueva-inversion-de-fen-y [T; sin sitio oficial]

### Brasil

**QuintoAndar** - https://www.quintoandar.com.br
- Inmobiliaria digital y marketplace. Publicar es gratis. Propietario paga corretaje de un alquiler completo (una vez) y administración de hasta 9,3% mensual (mínimo R$160) según guía de la propia empresa. Asume el riesgo de impago (paga el día 12). Inquilino paga "Fiança Simples" en vez de fiador. Desde 2022 ofrece "aluguel sem administração" (el propietario gestiona; el inquilino igual contrata la fianza). [T/V guías de la empresa; cifras de 2022, pueden haber cambiado]
- Fuentes: https://forbes.com.br/forbes-money/2022/08/quintoandar-amplia-modelo-de-negocio-e-lanca-aluguel-sem-administracao/ ; https://www.quintoandar.com.br/guias/?p=2434760

### Uruguay, Perú, Colombia, México

- Uruguay: no encontré un SaaS de administración de alquileres local. InfoCasas (grupo 360Latam) y Gallito son los portales; Gallito lanzó un CRM inmobiliario (según LinkedIn). **No confirmado.**
- Perú: no se encontró nada relevante en las búsquedas hechas. **No investigado en profundidad.**
- Colombia: Houm opera ahí. WASI es CRM inmobiliario usado para publicar en FincaRaíz y Metrocuadrado con credenciales de cada portal [T: https://colombiamove.com/blog/inmobiliaria-wasi-sincronizacion-automatica-colombia-move/]. Nota: WASI es también parte del nombre de la carpeta de este proyecto; no hay relación verificada.
- México: Pulppo (fundado por ex-Tokko e Inmuebles24, adquirido por Habi) apunta a corredores, no a administración de alquileres. [T: https://onlinemarketplaces.com/articles/ten-questions-with-augustin-iglesias-co-founder-of-pulppo]. No hay plataforma de gestión relevada.

### Referentes globales (solo comparación)

**Buildium** - https://www.buildium.com/pricing [V]
- Essential desde USD 65/mes, Growth desde 202, Premium desde 420. Cobra aparte screening (USD 17-35), tarjeta 2,99%, EFT, firma por documento. Syndication de avisos incluido (planes sin confirmar). **Open API solo en Premium.** Growth/Premium exigen onboarding.
- Lección: monetizan con planes por unidades más comisiones de pago.

**TenantCloud** - https://www.tenantcloud.com/pricing [V]
- Gratis (listing, screening, cobro de renta); Essentials desde USD 12,42/mes (contratos, e-firma); Pro desde 16,58 (contabilidad); Business desde 100. Anual por tramo de unidades: USD 149-349 (Essentials) y 199-999 (Pro).
- Lección: plan gratis para captar propietario chico y subir con funciones.

**Avail** - https://www.avail.co [NO verificado: el sitio no se pudo abrir]. Se lo conoce como herramienta gratuita para propietarios chicos en EEUU; no confirmé su estado actual ni precios.

## 4. Integraciones con portales de propiedades

| Portal | País | ¿API / feed? | Acceso | Fuente | Estado |
|---|---|---|---|---|---|
| Mercado Libre Inmuebles | AR, BR, CL, MX, CO, UY, etc. | **API REST pública y documentada**: crear, actualizar, pausar, consultar avisos (POST /items; categoría MLA1459 en AR; hasta 80 fotos) | Requiere app registrada, access_token, usuario de prueba habilitado por soporte y **comprar un paquete de publicación** antes de publicar | https://developers.mercadolibre.com.ar/es_ar/api-docs-es/introduccion-guia-de-inmuebles ; https://developers.mercadolibre.com.ar/es_ar/api-docs-es/publica-inmueble ; BR: https://developers.mercadolivre.com.br/devcenter/introducao-guia-de-imoveis | [V en resumen de búsqueda; no abrí las páginas (403)] |
| Zonaprop | AR | Sin API pública documentada. Hay integración para CRMs: Mapaprop publica por "Connect with Zonaprop", sincroniza 12 veces/día y XML 24 veces/día | Por cuenta del portal; "API de publicación para integradores" de Mapaprop: contactar a Mapaprop | https://help.mapaprop.com/en/help/versiones-del-sistema ; https://help.mapaprop.com/en/api | [V que Mapaprop lo hace; condiciones comerciales con Navent no confirmadas] |
| Argenprop | AR | Sin API pública. Mapaprop publica (solo inmobiliarias argentinas, plan Plus) | Cuenta de Argenprop conectada | https://help.mapaprop.com/en/help/versiones-del-sistema | [V parcial] |
| Properati | AR y LATAM | Sin API de publicación oficial encontrada. Publicación vía Proppit (agrega Properati, Trovit, Mitula, Nestoria, Lamudi) | Intermediario Proppit | https://help.mapaprop.com/en/help/propiedades/publicacion/properati ; https://ayuda.alterestate.com/integraciones/portales-inmobiliarios/como-publicar-en-proppit | [T] |
| Portal Inmobiliario (CL) | CL | No encontré API propia. Es de Mercado Libre: [I] se publicaría por la API de ML de Chile | - | https://www.portalinmobiliario.com | [I, sin verificar] |
| ZAP Imóveis / Viva Real | BR | API oficial no encontrada. Vista CRM dice integrarse con ZAP | Probable acuerdo comercial con el grupo | https://vistasoft.com.br/crm-mercado-imobiliario | [T; pertenencia del grupo con fuentes contradictorias] |
| FincaRaíz / Metrocuadrado | CO | API pública no encontrada; CRMs conectan con credenciales del portal | Acuerdo/credenciales | https://colombiamove.com/blog/inmobiliaria-wasi-sincronizacion-automatica-colombia-move/ | [T] |
| InfoCasas / Gallito | UY | No encontrado | - | - | No confirmado |
| Urbania / Adondevivir | PE | No encontrado | - | - | No investigado |

Advertencia: existen scrapers en Apify de Zonaprop, Properati, ZAP, Metrocuadrado. Son no oficiales y pueden violar términos; no son una vía recomendable.

Conclusión de la sección: la única integración abierta y documentada es Mercado Libre. El resto va por acuerdo comercial o por intermediarios tipo Mapaprop/Proppit.

## 5. Verificado vs. inferido

Verificado (página oficial del producto): precios y funciones de Krenta, Forux, YoFacturo, Buildium, TenantCloud; changelog de Mapaprop sobre Zonaprop/Argenprop.

De terceros (sin contrastar): Rents, Gestion Domus, InmoPC, Tokko, Navent CRM, Leasity, Houm (tarifas), QuintoAndar (cifras 2022), BReal, todos los datos de Colombia, Uruguay y México.

Inferido: que Zonaprop no tiene API pública para integradores (por la extensión de Chrome de Forux y el modelo "contactar a Mapaprop"); que Portal Inmobiliario se publica vía API de ML; que existe un hueco en reclamos + crédito a descontar + cronograma proyectado.

No confirmado: Avail; sitios oficiales de Rents, Gestion Domus, Leasity; si Rents es gratuito; API de Tokko; ofertas en Perú y Uruguay; programa de integradores de ZAP/Viva Real.

## 6. Comparación contra el MVP de la spec

| Función del MVP (spec.md) | Cubierta por competidores AR | Comentario |
|---|---|---|
| Contratos configurables con modelo y firma | Parcial (YoFacturo: PDF con firma electrónica; Krenta: carga de PDF con IA) | Nadie publica "generador de contrato modelo" |
| ICL/IPC/% fijo/manual con proyección | ICL/IPC sí; Forux agrega UVA/RIPTE | La **proyección** a futuro no figura en ninguna ficha |
| Cronograma con cuotas estimadas que pasan a confirmadas | No figura | Posible diferenciador [I] |
| Pagos parciales con saldo | Krenta/Forux manejan saldos | Probable paridad |
| Gastos con responsable inquilino/propietario | Krenta registra gastos y descuentos | Responsable precargado + reflejo en contrato: no visto |
| Reclamos con fotos, urgencia, aprobación y crédito | Krenta: "incidentes" sin detalle | Posible diferenciador [I] |
| Notificaciones | Mail/WhatsApp en Krenta, YoFacturo | WhatsApp está "Futuro" en servicios.md; es la norma del mercado |
| Propiedades de tipos variados con campo flexible | No figura | - |

## 7. Ideas para nosotros

Propuestas, no decisiones.

Copiar:
- Plan gratuito o muy barato para propietario chico (TenantCloud, Rents): es el nicho desatendido en AR. Escalar por cantidad de contratos, como Krenta (todas las funciones en todos los planes, precio por tramo).
- Carga de contratos desde PDF con IA (Krenta, Forux) para onboarding rápido; costoso de construir, evaluar para etapa posterior.
- Recordatorios de cobro escalonados por WhatsApp (YoFacturo: 3/7/15 días); coincide con nuestro "WhatsApp: Futuro".
- Portal separado para inquilino y propietario (Krenta, Forux): ya está en nuestro modelo de roles.
- UF como moneda/índice en Chile si se expande (Leasity); nuestro modelo con moneda ISO por contrato y tipo de ajuste extensible lo soporta.

Evitar:
- Competir como inmobiliaria con garantía de pago (Houm, QuintoAndar): requiere capital, licencias y riesgo de crédito; hay quejas públicas de propietarios.
- Precios fijos en ARS sin cláusula de actualización: Krenta los ajusta por IPC trimestral; si cobramos, definir moneda y ajuste del plan.
- Scrapers de portales: riesgo legal y de rotura.

Integrar:
- Mercado Libre Inmuebles es la única API pública verificable; candidata si se decide publicar avisos. Antes confirmar costo del paquete de publicación y alcance por país.
- Para Zonaprop/Argenprop, evaluar intermediarios (Mapaprop) o contactar a Navent; no hay camino abierto.
- Índices BCRA/INDEC: todos los competidores los usan; confirmar fuente técnica en un informe aparte (no cubierto aquí).

Diferenciación posible (a validar con demos): proyección del alquiler con cuotas estimadas que pasan a confirmadas; reclamos con reembolso parcial como crédito en la próxima cuota; tipos de propiedad y modalidad (largo plazo/reserva) por contrato.

Próximos pasos de research sugeridos: abrir demos/pruebas gratuitas de Forux (14 días), YoFacturo (30 días) y Rents para capturar pantallas y flujos; informe técnico de la API de Mercado Libre Inmuebles; informe de índices ICL/IPC (BCRA/INDEC); relevamiento de Perú y Uruguay.

## 8. Fuentes (consultadas 2026-12-19)

- https://krenta.com
- https://forux.com.ar
- https://yo-facturo.com/alquileres/
- https://www.developargentina.com/blog/software-inmobiliaria-argentina-2026
- https://roomix.ai/portales-inmobiliarios-argentina
- https://help.mapaprop.com/en/help/versiones-del-sistema
- https://help.mapaprop.com/en/api
- https://help.mapaprop.com/en/help/propiedades/publicacion/properati
- https://ayuda.alterestate.com/integraciones/portales-inmobiliarios/como-publicar-en-proppit
- https://developers.mercadolibre.com.ar/es_ar/api-docs-es/introduccion-guia-de-inmuebles (resumen de búsqueda)
- https://developers.mercadolibre.com.ar/es_ar/api-docs-es/publica-inmueble (resumen de búsqueda)
- https://developers.mercadolivre.com.br/devcenter/introducao-guia-de-imoveis (resumen de búsqueda)
- https://www.capterra.co.uk/software/1110826/Rents (resumen de búsqueda)
- https://www.capterra.co.uk/software/1236945/Gestion-Domus (resumen de búsqueda)
- https://intercom.help/leasity/es/articles/6461430-que-es-leasity (resumen de búsqueda)
- https://www.df.cl/df-mas/punto-de-partida/una-plataforma-para-administrar-arriendos-la-nueva-inversion-de-fen-y
- https://www.cbinsights.com/company/houm
- https://www.reclamos.cl/houm/reclamo/2023/oct/houm-p-sima-gesti-n-nula-administraci-n
- https://forbes.com.br/forbes-money/2022/08/quintoandar-amplia-modelo-de-negocio-e-lanca-aluguel-sem-administracao/
- https://www.quintoandar.com.br/guias/?p=2434760
- https://vistasoft.com.br/crm-mercado-imobiliario
- https://colombiamove.com/blog/inmobiliaria-wasi-sincronizacion-automatica-colombia-move/
- https://onlinemarketplaces.com/articles/ten-questions-with-augustin-iglesias-co-founder-of-pulppo
- https://www.buildium.com/pricing
- https://www.tenantcloud.com/pricing
