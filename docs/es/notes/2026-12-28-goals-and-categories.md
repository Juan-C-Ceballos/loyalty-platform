# Idea: objetivos del negocio, categorías de productos y otros rubros

[English](../../en/notes/2026-12-28-goals-and-categories.md) · **Español**

> Decidido después: D-47, D-50, D-51.

Ideas del responsable del proyecto con una propuesta, **a revisar**. El punto de partida es siempre la misma pregunta: ¿qué quiere lograr el negocio?

## Del objetivo a la regla

| Objetivo | Regla | Necesita los productos del ticket | Cómo se mide |
|---|---|---|---|
| Bajar stock | Porcentaje mayor en una categoría, con fechas y un máximo de unidades | Sí | Unidades vendidas y margen después del beneficio |
| Promocionar un plato o un conjunto de productos | Categoría promocional con fechas | Sí | Proporción de tickets que lo incluyen |
| Lanzar un producto nuevo | Beneficio extra en la primera compra | Sí | Primeras compras y compras repetidas |
| Llenar días u horas flojas | Porcentaje mayor por día, horario o temporada | No | Ventas de esa franja frente a las anteriores |
| Lograr que el cliente vuelva | Beneficio para la segunda visita, con plazo | No | Socios que vuelven en 60 días |
| Subir el ticket promedio | Beneficio a partir de un monto | No | Ticket promedio de los socios |
| Recuperar clientes inactivos | Beneficio personal por email, con consentimiento (D-37) | No | Socios recuperados y costo por socio |
| Mover clientes entre locales o marcas | Beneficio por la primera visita a otro local | No | Socios activos en más de un local |
| Conseguir socios | Beneficio de bienvenida | No | Altas y socios con segunda compra |

Seis de los nueve objetivos funcionan solo con el monto del ticket: la primera versión no depende del sistema de comandas.

## Categorías de productos

- Alcance: común a todos los locales del programa, o específica de un local.
- Tipo: habitual o promocional.
- Un producto entra y sale de una categoría con fechas de inicio y fin. Las compras pasadas conservan el porcentaje que tenían.
- Si aplican varios porcentajes, se usa el más alto y nunca se suman (sugerido).

## Otros rubros

| Rubro | Frecuencia de compra | Qué premiar |
|---|---|---|
| Restaurante | Alta | Visitas, horas flojas, platos |
| Gimnasio | Mensual | Asistencia, renovación, referidos |
| Línea blanca | Cada varios años | Modelos a liquidar, accesorios, garantía, servicio técnico |
| Concesionaria de autos | Cada varios años | Taller, accesorios, referidos, renovación |
| Inmobiliaria | Muy baja | Referidos y convenios con mudanzas, línea blanca o muebles; a revisar según las normas del sector |

Consecuencia para el modelo: la regla parte de un **evento** (compra, visita, renovación, referido), no solo de una compra.

## Cómo implementarlo en un local

1. Medir cuatro semanas sin beneficios, para tener con qué comparar.
2. Empezar con el monto: porcentaje base, beneficio de bienvenida y una regla para horas flojas.
3. Sumar categorías y platos cuando el sistema de comandas envíe los productos.
4. Sumar convenios con otras marcas.

En cada paso hay un límite para el costo de los beneficios, como porcentaje de las ventas a socios. El alcohol queda excluido hasta confirmarlo ([investigación](2026-12-28-loyalty-programs-research.md)); sin integración, el camarero carga el monto sin alcohol.
