# Idea: confirmación del cliente y encuesta de satisfacción

[English](../../en/notes/2026-12-28-customer-confirmation-and-survey.md) · **Español**

> Decidido después: D-54, D-48 (Q-35).

Idea del responsable del proyecto con una propuesta, **a revisar**. Después de escanear el QR de una compra, el cliente demuestra quién es, confirma que quiere recibir los puntos y puede responder una encuesta breve.

## Confirmación

1. El cliente escanea el QR. Si no tiene la sesión abierta, ingresa con un código por email o con Google (D-34).
2. Una pantalla muestra el local, la fecha, el monto, los puntos y la cuenta que los recibirá.
3. El cliente confirma. Recién entonces se acreditan los puntos y el código deja de servir (D-21: repetir la solicitud no tiene efecto).
4. Con "No es mi compra" no se acredita nada y el código sigue disponible para su dueño hasta que venza.

- **Qué demuestra**: que la persona controla la cuenta. No demuestra que haya pagado: quien tenga el código primero puede reclamarlo. El código aleatorio de un solo uso, el aviso al cliente y el reporte de reclamos (D-55) reducen ese riesgo.
- **Sin pasos extra por defecto**: con la sesión abierta alcanza un toque. Solo se pide un nuevo código por email en un dispositivo nuevo o por encima de un monto configurable.
- **Canjear necesita más protección que sumar**, porque gasta el saldo.
- **Si el camarero escanea el código del cliente**, el cliente ya se identificó: los puntos se acreditan en el momento, con un aviso y la opción de informar un error. Esperar una confirmación demoraría al camarero.
- No se sugiere una verificación de identidad oficial (BankID): pide más datos personales de los que el riesgo justifica.

## Encuesta

- Aparece después de acreditar los puntos, nunca antes: **los puntos no dependen de responder**.
- Varias preguntas configurables, cada una con o sin escala del 1 al 5 y campo de texto (D-48). Sugerido: al menos uno de los dos por pregunta, tres preguntas como máximo por defecto, y una encuesta completa que siempre se puede omitir: "obligatorio" vale solo para quien responde.
- Una respuesta por compra, solo para compras confirmadas, así cada opinión proviene de una venta real.
- Una frecuencia máxima por cliente, por ejemplo una vez cada 30 días (configurable).
- Una puntuación baja avisa al gerente del local, para contactar al cliente a tiempo.
- Si responder tiene un premio, es el mismo para cualquier puntuación.
- Las respuestas son datos personales: se incluyen en la exportación y en la eliminación de la cuenta.

## Por definir

- Si la encuesta entra en el MVP o queda para después. Sugerido: la confirmación en el MVP y la encuesta inmediatamente después.
- Si el gerente ve el nombre del cliente: decidido, es configurable (D-48). Sugerido: en modo anónimo no se guarda el cliente junto con la respuesta, y un cambio de modo vale solo para las respuestas nuevas.
- El monto a partir del cual se pide un nuevo código.
