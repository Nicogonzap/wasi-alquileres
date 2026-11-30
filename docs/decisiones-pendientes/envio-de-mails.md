# Envío de mails (SMTP propio)

**Estado:** en espera desde 2026-11-29, por decisión de Nico.

**Problema:** los mails de ingreso (código de 6 dígitos) y las notificaciones necesitan un proveedor de envío propio.

**Impacto de esperar:**
- El SMTP por defecto de Supabase sirve para desarrollo: permite unos 2 mails por hora y solo envía a direcciones del equipo del proyecto.
- Antes de abrir la plataforma a usuarios reales hay que resolverlo; si no, el ingreso por mail no funciona. El ingreso con Google no depende de esto.
- Requiere un dominio propio verificado (ver [dominio.md](dominio.md)).

**Opciones relevadas** (detalle en docs/research/2026-11-29-autenticacion.md):
- Resend: 3.000 mails por mes gratis, guía oficial con Supabase, el setup más simple. Era la recomendación.
- Amazon SES: lo más barato a gran volumen, con más setup.
- Postmark o Brevo: alternativas con buena entrega.

**Cambiarlo después:** cuesta muy poco (credenciales en variables de entorno).
