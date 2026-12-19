# Propuestas de decisión (NO aplicadas) - ux-ui

Ninguna está aprobada. Hasta que Nico decida, el boceto usa valores provisorios y SVG propios.

## 1. Librería de iconos
Problema: íconos de línea consistentes, livianos y con buen soporte de React (Next.js) y luego React Native.

| Opción | Pros | Contras |
| --- | --- | --- |
| Lucide | Línea, muy consistente, miles de íconos, tree-shaking, licencia permisiva, existe versión React Native | Estilo algo "genérico" |
| Phosphor | Seis pesos (línea, relleno, duotono), útil para estado activo/inactivo del menú, gran variedad | Más peso si se importa mal; mantenimiento más lento |
| Material Symbols (Google) | Muy completo, ejes de peso/relleno, familiar para usuarios Android | Archivo grande si se usa la fuente; estilo muy Google |

Recomendación: Lucide (consistencia y livianeza; versión RN para etapa 4). Costo de cambiarla después: bajo-medio (reemplazo de imports si se usa una capa propia de componente Icono; alto si se importa suelto por toda la app).

## 2. Librería de componentes UI
Problema: acelerar pantallas accesibles (sheets, diálogos, tabs, formularios) sin perder control visual.

| Opción | Pros | Contras |
| --- | --- | --- |
| shadcn/ui (sobre Radix + Tailwind) | Accesibilidad de Radix, código propio en el repo, estilos totalmente editables, modo oscuro simple, buen encaje con Next.js | Requiere Tailwind; se mantiene el código copiado |
| Mantine | Muy completo (fechas, formularios, notificaciones, drawers), accesible, tema configurable | Estilo más marcado; peso mayor; menos flexible visualmente |
| Material UI (MUI) | Maduro, enorme documentación | Look de Google difícil de despegar; bundle pesado |

Recomendación: shadcn/ui + Tailwind (control de la identidad propia y accesibilidad). Costo de cambiar después: alto una vez hechas muchas pantallas; conviene decidir antes del frontend. Nota: Tailwind y Radix serían también decisiones de librería a aprobar.

## 3. Criterio de paleta y tipografía
Paleta (propuesta de criterio, no colores finales):
- Un color primario con carácter confiable (familia azul/verde azulado, evitar el amarillo de Mercado Libre y el celeste de Mercado Pago), un acento para acciones positivas, y semánticos fijos: éxito, advertencia, error, información.
- Neutros cálidos o fríos con fondo claro y oscuro definidos desde el comienzo (tokens, no valores sueltos).
- Contraste AA (4.5:1 texto, 3:1 componentes) verificado en claro y oscuro; estados nunca solo por color.
- Colores de estado de pago consistentes en toda la app.
Tipografía:
- Sans serif con números tabulares (montos alineados), buena legibilidad y soporte de español.
- Candidatas libres: Inter, Plus Jakarta Sans, DM Sans. Recomendación: Inter (legibilidad de cifras, variable, tabular). Alternativa con más personalidad: Plus Jakarta Sans.
- Escala: título pantalla 24, saldo/monto destacado 32 en peso fuerte, cuerpo 16, secundario 14, mínimo 12.
- Decisión relacionada: cómo se cargan las fuentes (Next.js permite alojarlas sin servicios externos).
Costo de cambiar después: bajo si todo va por tokens; alto si hay valores sueltos.

## 4. Pendiente sobre herramientas de diseño
La plataforma de diseño (Figma u otra) sigue "a decidir"; por ahora los entregables son Markdown y HTML estático.
