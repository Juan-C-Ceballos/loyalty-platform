# Prototipo (Claude Design)

[English](../../en/design/prototype.md) · **Español**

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
| Dashboard · Branding | Dashboard de la organización | Nombre del club, logo, color principal con vista previa en vivo, reglas de puntos, vencimiento, niveles, promociones |

## Desempaquetado

Para leer el código de cada pantalla (por ejemplo, para extraer textos o design tokens):

```powershell
node design/prototype/tools/unpack.cjs <folder-with-the-html> <output>
```

Cada pantalla es a su vez un bundle: se ejecuta el script de nuevo sobre el `.html` extraído.
