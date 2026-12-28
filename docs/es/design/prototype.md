# Prototipo

[English](../../en/design/prototype.md) · **Español**

## Versión 2 (vigente)

`design/prototype/v2/index.html`: un prototipo HTML autocontenido y navegable que refleja las decisiones D-14 a D-32. Se abre en un navegador; no necesita servidor.

- **Vistas**: app del cliente en un marco de teléfono (ingreso con código o Google, inicio con billeteras apiladas que rotan y cambian el tema de la app, escaneo, puntos ganados, recompensas, código de canje, movimientos con un color por tipo, perfil) y dos paneles web con barra lateral compactable: panel del local y la organización (caja con teclado numérico y QR para el cliente, validación de canjes, personal con roles fijos, programas y locales, tema con control de contraste, reportes) y backoffice de la plataforma (organizaciones y ajustes de planes).
- **Muestra**: solo tokens de la marca, el tema de una organización de ejemplo sobre la marca de la plataforma, temas claro y oscuro, español e inglés mediante un diccionario de i18n, skeleton loading, animaciones que respetan el movimiento reducido y mensajes de estado con ícono y texto.
- **Límites**: datos ficticios; los códigos QR son ilustrativos y no se pueden escanear.

## Versión 1 (mock de Claude Design, histórico)

`loyalty-club-mock.html` es el export original, un único archivo HTML empaquetado (~1.5 MB). Se abre en un navegador para ver las pantallas. Usa un grupo de ejemplo inventado, "Grupo Fuoco".

> Los textos de la interfaz del mock están en **español** (se generó antes de D-02). Debe usarse solo para layout, flujos y componentes; los textos reales viven en los archivos de i18n (`docs/es/architecture/i18n.md`). Debe regenerarse en inglés cuando se revise el diseño.

## Pantallas

| Pantalla | Área | Qué muestra |
|---|---|---|
| Cliente · Inicio | PWA del cliente | Saldo, nivel, botón de escanear, recompensas ya al alcance, últimas transacciones |
| Cliente · Puntos acreditados | PWA del cliente | Confirmación después de escanear el QR del ticket |
| Cliente · Recompensas | PWA del cliente | Por local, filtro Comida/Merch; las recompensas fuera de alcance muestran cuántos puntos faltan |
| Cliente · Código de canje | PWA del cliente | QR y código para mostrar al cajero, con vencimiento |
| Dashboard · Caja | Dashboard del local | Ingresar monto y ticket, generar un QR de un solo uso, validar canjes, transacciones del día |
| Dashboard · Branding | Dashboard de la organización | Nombre del programa, logo, color principal con vista previa en vivo, reglas de puntos, vencimiento, niveles, promociones |

## Desempaquetado

Para leer el código de cada pantalla (por ejemplo, para extraer textos o design tokens):

```powershell
node design/prototype/tools/unpack.cjs <folder-with-the-html> <output>
```

Cada pantalla es a su vez un bundle: se ejecuta el script de nuevo sobre el `.html` extraído.
