# App nativa

**Estado:** sin definir (etapa 4). Registrado el 2026-11-29.

**Ya decidido:** se hace después del MVP; la web es instalable (PWA) mientras tanto (2026-11-28). La spec menciona React Native/Expo, pero la tecnología no está confirmada.

**Problema:** decidir si hace falta una app en las tiendas, cuándo y con qué tecnología.

**A investigar con research antes de proponer:**
- Si la PWA alcanza (push en iOS y Android, cámara para comprobantes, instalación) o si hace falta app de tienda.
- Tecnología: React Native/Expo, envolver la web (por ejemplo Capacitor) u otra.
- Costos y requisitos de publicar en App Store y Google Play.
- Sign in with Apple: obligatorio en iOS porque se ofrece ingreso con Google.

**Preparación ya tomada:** la lógica de negocio vive en packages/shared para que la reutilice cualquier app.
