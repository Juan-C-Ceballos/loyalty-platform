# Marca

[English](../../en/design/brand.md) · **Español**

Identidad visual de la plataforma. **Provisoria (v0)** hasta que se defina el design system (ver `plan.md`); el nombre y el logo del producto dependen de Q-01. Toda página HTML y toda pantalla usan estos tokens, nunca valores escritos a mano (D-14).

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
- **Temas**: claro por defecto; el tema oscuro se aplica con `data-theme="dark"` en el elemento raíz y sigue la preferencia del sistema hasta que el cliente elige.

## Tokens (v0)

```css
:root {
  /* Colors */
  --color-primary: #0F766E;      /* tenant-overridable */
  --color-on-primary: #FFFFFF;   /* tenant-overridable */
  --color-secondary: #9A3412;    /* tenant-overridable */
  --color-on-secondary: #FFFFFF; /* tenant-overridable */
  --color-text: #1F2328;
  --color-text-muted: #59636E;
  --color-bg: #FFFFFF;
  --color-surface: #F6F7F9;
  --color-border: #D0D7DE;
  --color-success: #067647;
  --color-warning: #B54708;
  --color-danger: #B42318;

  /* Typography */
  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-md: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.75rem;
  --line-height: 1.5;

  /* Spacing (4 px base), radius, focus */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-6: 24px; --space-8: 32px;
  --radius: 8px;
  --focus-ring: 0 0 0 3px rgba(15, 118, 110, 0.4);

  /* Motion */
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 400ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
}

[data-theme="dark"] {
  --color-primary: #5EC4B6;
  --color-on-primary: #0B1F1C;
  --color-secondary: #FDBA74;
  --color-on-secondary: #1F1206;
  --color-text: #E8EAED;
  --color-text-muted: #A8B0B9;
  --color-bg: #14171A;
  --color-surface: #1E2227;
  --color-border: #3A414A;
  --color-success: #4ADE80;
  --color-warning: #FBBF24;
  --color-danger: #F87171;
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
