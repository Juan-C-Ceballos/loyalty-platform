# Marca

[English](../../en/design/brand.md) · **Español**

Identidad visual de la plataforma. **Provisoria (v0.1, D-30: neutros cálidos, radios grandes, sombras y colores por tipo de movimiento)** hasta que se defina el design system (ver `plan.md`); el nombre y el logo del producto dependen de Q-01. Toda página HTML y toda pantalla usan estos tokens, nunca valores escritos a mano (D-14).

## Dos capas

```mermaid
flowchart TD
  P["Marca de la plataforma<br/>tokens fijos: neutros, estados, tipografía, espaciado"] --> D["Panel del staff, páginas de revisión, documentación"]
  P --> C["App del cliente"]
  T["Tema del tenant<br/>logo, colores principal y secundario, tema oscuro activado o no"] --> C
```

- **Marca de la plataforma**: la apariencia propia del producto. Se usa tal cual en el panel del staff, las páginas de revisión y la documentación.
- **Tema del tenant**: cada organización define su logo, sus colores principal y secundario y si los clientes pueden cambiar al tema oscuro (`docs/es/product/configuration.md`, D-24). Solo reemplaza `--color-primary`, `--color-secondary` y sus pares `--color-on-*` en la app del cliente. El resto de los tokens queda fijo, para que cada restaurante tenga una app coherente y accesible.
- Un color del tenant se acepta solo si su contraste con su par `--color-on-*` llega a 4,5:1 en ambos temas; si no, la plataforma calcula una variante ajustada.
- **Tema de la billetera activa** (D-32): en la app del cliente se aplica el tema de la organización dueña de la billetera activa; el fondo toma un tinte sutil de su color principal (`color-mix`), así cambiar de billetera cambia visiblemente la app.
- **Temas**: claro por defecto; el tema oscuro se aplica con `data-theme="dark"` en el elemento raíz y sigue la preferencia del sistema hasta que el cliente elige.

## Tokens (v0.1)

```css
:root {
  /* Colors */
  --color-primary: #4A6741;      /* tenant-overridable */
  --color-on-primary: #FFFFFF;   /* tenant-overridable */
  --color-secondary: #A8431F;    /* tenant-overridable */
  --color-on-secondary: #FFFFFF; /* tenant-overridable */
  --color-text: #2A2420;
  --color-text-muted: #6B6058;
  --color-bg: #FFFDFA;
  --color-surface: #F6F1EA;
  --color-border: #E2D8CC;
  --color-success: #1F7A4D;
  --color-warning: #A15C07;
  --color-danger: #B42318;

  /* Points transaction types (D-30): always shown with an icon and a label too */
  --color-earn: #1F7A4D;
  --color-redeem: #6D4AB8;
  --color-expire: #756A60;
  --color-adjust: #2F5FA7;

  /* Typography */
  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-md: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.75rem;
  --line-height: 1.5;

  /* Spacing (4 px base), radius, elevation, focus */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-6: 24px; --space-8: 32px;
  --radius: 8px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --shadow-1: 0 1px 3px rgba(42, 36, 32, 0.08);
  --shadow-2: 0 8px 24px rgba(42, 36, 32, 0.12);
  --focus-ring: 0 0 0 3px rgba(74, 103, 65, 0.4);

  /* Motion */
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 400ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
}

[data-theme="dark"] {
  --color-primary: #A9C79B;
  --color-on-primary: #15210F;
  --color-secondary: #F2A07B;
  --color-on-secondary: #2B1207;
  --color-text: #F2ECE4;
  --color-text-muted: #B8AEA3;
  --color-bg: #1A1714;
  --color-surface: #24201C;
  --color-border: #3D362F;
  --color-success: #6FD39B;
  --color-warning: #F2C14E;
  --color-danger: #F38B7E;
  --color-earn: #6FD39B;
  --color-redeem: #B9A2F0;
  --color-expire: #B8AEA3;
  --color-adjust: #8FB4EE;
  --shadow-1: 0 1px 3px rgba(0, 0, 0, 0.4);
  --shadow-2: 0 8px 24px rgba(0, 0, 0, 0.5);
  --focus-ring: 0 0 0 3px rgba(169, 199, 155, 0.5);
}

@media (prefers-reduced-motion: reduce) {
  :root { --duration-fast: 0ms; --duration-base: 0ms; --duration-slow: 0ms; }
}
```

## Breakpoints

Mobile first: los estilos base apuntan a teléfonos y estos anchos mínimos agregan layout. Las variables CSS no se pueden usar en media queries, por eso los valores quedan fijos aquí y se replican en la configuración del frontend.

| Nombre | Ancho mínimo | Uso típico |
|---|---|---|
| `sm` | 640 px | Teléfonos grandes |
| `md` | 768 px | Tablets: el panel del staff empieza aquí |
| `lg` | 1024 px | Notebooks |
| `xl` | 1280 px | Escritorio |

## Reglas
- **Accesibilidad**: WCAG 2.2 AA. Contraste de texto de al menos 4,5:1, áreas táctiles de al menos 44 × 44 px, foco visible y nunca el color como única forma de indicar un estado.
- **Mobile first**: la app del cliente y las páginas de revisión se diseñan para el teléfono y después se amplían.
- **Tono**: impersonal y formal (D-11).
- **Movimiento**: solo `transform` y `opacity`, con los tokens de movimiento; las duraciones bajan a cero con `prefers-reduced-motion` (D-15).
- **Carga**: skeletons con el layout final, nunca una pantalla en blanco o un spinner solo (D-15).
- **Íconos**: un único set de íconos de contorno (se elige en el design system); no se usan emojis como íconos.
- **Diagramas**: Mermaid con su tema por defecto (D-12).
- **Movimientos de puntos**: cada tipo tiene su propio color, ícono y etiqueta (puntos ganados, canje, vencimiento, ajuste); los fondos con tinte se derivan con `color-mix`, nunca con valores hexadecimales nuevos (D-30).
- **Barras de desplazamiento**: finas, con `--color-primary` sobre un fondo transparente, así siguen el tema de la organización (D-30).
- **Navegación** (D-31): todo panel web usa una barra lateral compactable (etiquetas completas o solo íconos; la elección se recuerda); la app del cliente usa navegación inferior con un botón central de escaneo en teléfonos y la barra lateral compactable desde `md`.
- **Billeteras** (D-32): se muestran como tarjetas apiladas; la activa queda adelante y las demás asoman detrás; al cambiar, la siguiente pasa al frente con una transición breve.
