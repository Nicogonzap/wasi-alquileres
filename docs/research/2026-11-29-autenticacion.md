# Autenticación: métodos de ingreso y servicios extra

Fecha: 2026-11-29. Fuentes consultadas el 2026-11-29 (resúmenes de búsqueda web; las cifras de precios de terceros están marcadas). Este informe compara; no decide. Supabase Auth ya está aprobado.

Contexto: propietarios, inquilinos y gestores en Argentina, muchos poco técnicos; los inquilinos suelen ser invitados por el propietario a un contrato.

## 1. Métodos y soporte en Supabase Auth

| Método | Soporte en Supabase (verificado salvo nota) | Servicio extra | Notas para este público |
| --- | --- | --- | --- |
| Email + contraseña | Soportado | SMTP propio para producción (ver 3) | Conocido, pero el olvido de contraseña genera soporte |
| Magic link / OTP por mail | Soportado (inferido por doc general; no se abrió la página puntual) | SMTP propio | Sin contraseña; el OTP de 6 dígitos evita problemas de links abiertos en otro navegador/app (inferido) |
| Google | Soportado, web y nativo con `signInWithIdToken` [Supabase: native auth](https://supabase.com/blog/native-mobile-auth) | Cuenta de Google Cloud (gratis) | Muy extendido en Argentina (inferido) |
| Apple | Soportado, web y nativo [doc Apple](https://supabase.com/docs/guides/auth/social-sign-in/auth-apple) | Apple Developer Program (pago anual; monto no verificado aquí) | Obligatorio en la app iOS si hay login social (ver 4) |
| Teléfono por SMS | Soportado con Twilio, Twilio Verify, MessageBird, Vonage y TextLocal (comunitario) [Supabase: phone login](https://supabase.com/docs/guides/auth/phone-login) | Cuenta en proveedor de SMS | Costo por mensaje y entregabilidad en AR |
| Teléfono por WhatsApp | Nativo solo con Twilio / Twilio Verify; otros proveedores vía Send SMS Hook (endpoint propio) [Send SMS hook](https://supabase.com/docs/guides/auth/auth-hooks/send-sms-hook) | Twilio + WhatsApp Business (plantillas aprobadas por Meta; requisitos no verificados aquí) | Canal más usado en AR (inferido), pero más burocracia |
| Passkeys | En beta/experimental desde 2026-05-28; la API puede cambiar [changelog](https://supabase.com/changelog/46458-passkeys-for-supabase-auth-beta), [doc](https://supabase.com/docs/guides/auth/passkeys) | Ninguno | Aún no recomendable como único método |

No verificado: cuáles de estos métodos están disponibles en el plan gratuito de Supabase (las hooks sí figuran para Free y Pro según la doc del hook).

## 2. Costos de SMS/WhatsApp a Argentina

- Twilio SMS Argentina: la página oficial no mostró la tabla; una fuente de terceros (Sent, 2024-2025, competidor) cita USD 0,0935 por SMS con descuentos por volumen hasta ~0,025. Dato secundario, a confirmar en [Twilio SMS AR](https://www.twilio.com/sms/pricing/ar).
- Twilio Verify: USD 0,05 por verificación exitosa + tarifa del canal (SMS US citado en 0,0079-0,0083; el de Argentina se suma). [Twilio Verify pricing](https://twilio.com/verify/pricing).
- MessageBird/Bird, Vonage, WhatsApp (tarifa por conversación/plantilla de Meta): no se obtuvieron precios. No confirmado.
- Inferido: a ~USD 0,10 por login, el SMS es caro para una app de alquileres con pocos ingresos; mal candidato como método principal. Además se puede acotar a un login por dispositivo/semana con sesiones largas.

## 3. Mails de auth: límites y SMTP propio

### Verificado
- SMTP por defecto de Supabase: 2 mails por hora (la doc dice que puede cambiar sin aviso); sirve solo para pruebas. Con SMTP propio el tope inicial es 30 por hora, configurable en Authentication > Rate Limits. [Rate limits](https://supabase.com/docs/guides/auth/rate-limits), [SMTP](https://supabase.com/docs/guides/auth/auth-smtp). Fuentes antiguas citan otras cifras (3-4/hora): [discusión #15896](https://github.com/orgs/supabase/discussions/15896).

### Alternativas SMTP (cifras de comparativas de terceros; confirmar en cada sitio)
| Servicio | Plan gratis | Pago aprox. | Notas |
| --- | --- | --- | --- |
| Resend | 3.000/mes (una fuente menciona tope de 100/día) | ~USD 20/mes por 50.000 | Guía oficial para Supabase: [Resend + Supabase](https://resend.com/blog/how-to-configure-supabase-to-send-emails-from-your-domain); buena DX; corre sobre SES |
| Postmark | 100/mes | ~USD 15/mes por 10.000 | Fuerte en entregabilidad transaccional; gratis mínimo |
| Amazon SES | Hasta 3.000/mes por 12 meses en algunas cuentas | ~USD 0,10 por 1.000 (una fuente indica 0,16 para cuentas nuevas desde 2026-07: contradictorio) | Más barato, más setup (salida de sandbox, DNS) |
| Brevo | Fuentes discrepan: 300/día o 4.000/mes | Planes por volumen | Guía: [Brevo + Supabase](https://developers.brevo.com/docs/supabase-smtp-integration); también marketing |

Fuente comparativa: [DEV 2026](https://dev.to/devtoolpicks/resend-vs-postmark-vs-mailgun-for-solo-developers-in-2026-5gfl), [Resend pricing](https://resend.com/pricing.md).
- Todos requieren dominio propio con SPF/DKIM/DMARC (inferido; práctica estándar). Entregabilidad en bandejas argentinas (Gmail/Hotmail): no verificada.
- Esto sirve también para la decisión pendiente "Envío de mails": el mismo proveedor puede enviar mails de producto (recordatorios, invitaciones) por API.

## 4. App nativa (etapa 4)
- Regla 4.8 de App Store: si la app usa un login de terceros/social como cuenta principal, debe ofrecer una alternativa con funciones de privacidad; Apple indica que Sign in with Apple las cumple. La guía no nombra a Apple expresamente, y hay reportes de rechazos aun con alternativas. [Apple: noticia 2019](https://developer.apple.com/news/?id=09122019b), [foro Apple](https://developer.apple.com/forums/thread/760113). No verifiqué el texto vigente en 2026: leer las App Review Guidelines antes de enviar.
- Supabase recomienda el flujo nativo (ID token) y no el navegador en móvil; el nombre completo de Apple solo llega en el flujo nativo, primera vez. [Supabase: Apple](https://supabase.com/docs/guides/auth/social-sign-in/auth-apple), [Expo quickstart](https://supabase.com/docs/guides/auth/quickstarts/with-expo-react-native-social-auth).
- Consecuencia (inferida): si solo se ofrece email/OTP, no se necesita Apple; si se agrega Google, habrá que sumar Apple en iOS.

## 5. Invitación a un contrato de alguien sin cuenta

### Verificado
- `supabase.auth.admin.inviteUserByEmail()` envía un mail de invitación, exige service role (solo servidor) y admite metadata y redirect. Hay reportes comunitarios de timeouts 504. [Doc JS](https://supabase.com/docs/reference/javascript/auth-admin-inviteuserbyemail).
- No pude confirmar qué hace con un mail que ya tiene cuenta. Hay que probarlo.

### Patrón propuesto (inferido, a validar con prototipo)
1. El administrador del contrato crea una fila `invitaciones` (contrato, rol, email o teléfono, token de un solo uso, vencimiento) en una tabla propia con RLS.
2. Se envía un mail (o link por WhatsApp compartido manualmente) con el link y el token. Un link copiable permite invitar por teléfono sin pagar SMS.
3. Al ingresar, la persona se registra o inicia sesión por cualquier método; una función de servidor valida el token y crea la membresía. Si ya tiene cuenta, solo se asocia (soporta que un propietario sea inquilino de otro contrato).
4. Ventaja de no depender de `inviteUserByEmail`: funciona igual para cuentas existentes y para teléfono, y evita crear usuarios fantasma.
- Riesgo: asociar por email exige que el email esté verificado; con login social o varios métodos, evitar vincular cuentas por mail sin verificar (inferido; revisar manejo de identidades vinculadas de Supabase).

## 6. Next.js App Router (@supabase/ssr)
- Verificado en docs: en servidor usar `getUser()` para proteger páginas, no `getSession()` (sale de cookies, spoofeable); los Server Components no pueden escribir cookies, por eso hace falta middleware que refresque tokens; Next 16 renombró `middleware` a `proxy`; encadenar middlewares (ej. i18n) puede perder cookies; cuidado con caché/CDN/ISR en rutas con auth. [Guía SSR](https://supabase.com/docs/guides/auth/server-side/nextjs), [discusión #34842](https://github.com/orgs/supabase/discussions/34842).
- No confirmado: uso recomendado de `getClaims()` frente a `getUser()` en la versión actual de `@supabase/ssr`; revisar la doc oficial al implementar.
- Inferido: el mismo proyecto Supabase sirve a web y a Expo; sesiones por cookies (web) y almacenamiento seguro (nativo).

## 7. Qué usan plataformas similares en Argentina/región
No verificable con las búsquedas realizadas: no se encontró documentación oficial de login de Zonaprop, Properati, Mercado Libre Inmuebles ni de plataformas de gestión de alquileres argentinas. Queda pendiente revisar directamente sus pantallas de ingreso (tarea para otra pasada).

## Ideas para nosotros
- Base propuesta para MVP: email + código OTP/magic link (sin contraseña) y/o email + contraseña; más Google como opción. Es el conjunto más barato y sin burocracia. Decidir si se ofrece contraseña, dado el público poco técnico.
- Evitar por ahora: SMS (caro, ~USD 0,09 por mensaje citado por terceros) y WhatsApp nativo (solo Twilio y plantillas de Meta). Dejarlos como etapa posterior vía Send SMS Hook; el canal WhatsApp ya figura como "Futuro" en servicios.md.
- Evitar passkeys como método único: beta. Reevaluar en etapa 4.
- Si se agrega Google, planificar Sign in with Apple para la app iOS (etapa 4); si no, no hace falta.
- SMTP propio desde el día cero (el default de 2/hora no sirve): candidatos Resend (menor fricción, guía oficial) o Amazon SES (más barato a escala, más setup). Se puede reutilizar para la decisión "Envío de mails".
- Invitaciones: tabla propia de invitaciones con token + link; no depender de `inviteUserByEmail`; probar el caso de cuenta existente.
- SSR: seguir la guía oficial al pie de la letra (middleware/proxy para refrescar, `getUser()` en servidor).
- Propuesta de memoria (a aprobar por Nico): "2026-11-29: Auth sin SMS en el MVP; mails de auth por SMTP propio (proveedor a decidir)". No guardar hasta que Nico lo apruebe.
- Pendiente de verificar: precios actuales de Twilio AR/WhatsApp/Bird/Vonage, planes de Supabase por método, entregabilidad de mails en AR, login de portales argentinos.
