# Volumen del piloto

[English](../../en/notes/2026-12-20-pilot-volume.md) · **Español**

Dato del propietario del producto: el local piloto hace unas **300 pizzas por día**, además de muchos otros platos de la carta. Estimación construida a partir de ese dato (los supuestos están marcados; Q-20 los confirma):

| Paso | Supuesto | Resultado |
|---|---|---|
| Comensales por día | Aproximadamente una pizza por comensal (otros piden otros platos) | ≥ 300 |
| Consumos (tickets) por día | 2,5 comensales por ticket | ~120 |
| Consumos por año, un local | 360 días de apertura | ~43.000 |
| Consumos por año, 50 locales | — | ~2,2 millones |
| Movimientos del libro de puntos por año | 30 % de los tickets de miembros del programa, más canjes y vencimientos | < 1 millón |
| Miembros por local | Cada comensal visita el local ~4 veces por año → ~27.000 comensales distintos; se suma entre el 10 y el 30 % | 2.700–8.100 |
| Miembros, 50 locales | — | ~135.000–405.000 |
| Pico de carga | 40 % de los tickets en un pico de cena de dos horas, 50 locales | ~1.250 escaneos de QR por hora (uno cada ~3 segundos) |

Conclusiones:
- D-27 se sostiene: unos pocos millones de movimientos por año es un límite superior con margen.
- La cantidad de miembros puede llegar a varios cientos de miles: los índices y el saldo cacheado por billetera hacen falta desde el inicio.
- El pico de carga es bajo para una sola instancia del backend y una base PostgreSQL; no se necesita infraestructura especial.
- Pendiente (Q-20): si las 300 pizzas incluyen takeaway y delivery (fuera de alcance, REQ-93), la cantidad real de tickets por día y la proporción esperada de comensales que se suman al programa.

## Actualización 2026-12-24

El product owner dio cifras reales: **100–115 comensales por día en invierno y 180–200 en verano**. Las 300 pizzas incluyen delivery y take away, que están fuera de alcance. Se sumaría entre el **5 % (moderado) y el 10 % (optimista)** de los comensales. Estos datos reemplazan la tabla anterior:

| Paso | Supuesto | Resultado |
|---|---|---|
| Comensales por día, promedio anual | Medio año en cada nivel | ~150 |
| Consumos por día | 2,5 comensales por ticket | ~60 |
| Miembros, un local | ~4 visitas por año → ~13.500 comensales distintos; se suma entre el 5 y el 10 % | ~700–1.300 |
| Miembros, 50 locales de este tamaño | — | ~34.000–67.000 |

La primera estimación era varias veces más alta que la realidad. El objetivo de D-27 sigue cubriendo este volumen con margen.
