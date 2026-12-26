# Auditoría de economía

## Métodos verificados

### Partidos Rivals
Las recompensas por partido son iguales en las divisiones 10–1 y no dependen de los goles:

- Victoria: **250 UCoins rojas y 20 oro**.
- Empate: **100 UCoins rojas y 10 oro**.
- Derrota: **50 UCoins rojas y 0 oro**.

Las recompensas de ascenso son únicas y dependen del modo. En VS IA:

- UCoins rojas: 7500, 6500, 5500, 5000, 4500, 3500, 3000, 2500 y 2000.
- Oro: 1050, 650, 450, 350, 300, 250, 200, 150 y 100.
- Incluyen una carta de la división.
- `paid[d]` impide reclamar dos veces el mismo premio de división.

Desde División 10 (100 puntos) hacen falta **35 victorias** como mínimo para llegar a División 1, con el progreso y umbrales actuales. Esas victorias pagan 8750 UCoins y 700 oro; al reclamar los nueve ascensos de VS IA se suman 40000 UCoins y 3500 oro. Total de la escalada: **48750 UCoins y 4200 oro**, más cartas.

Las recompensas semanales son únicas por semana:

- 3 victorias: 1500 oro y 10 fichas de mejora.
- 6 victorias: 3000 oro y 25 fichas de mejora.
- 10 victorias: 6000 oro y 60 fichas de mejora.

### Misiones

Las misiones diarias generales entregan, al completar y reclamar:

- D1: 1000 oro.
- D2: 500 XP de cuenta.
- D3: 1 giro de Estrellas.
- D4: 1000 oro.
- D5: 100 fichas de mejora.

Además existe el inicio de sesión diario: 300 UCoins rojas, 50 oro y 30 XP.

Las misiones de Navidad completables entregan estrellas, UCoins, oro y fichas. Las cinco misiones principales iniciales suman recursos proporcionales al progreso. Los objetivos tienen una base y un estado `got` que impide reclamar dos veces.

Las misiones semanales y de temporada permanecen sin cambios: 1500–10000 UCoins rojas, 4000–15000 oro y 500–1500 fichas según la misión existente.

### Otros métodos

- Mina de la Arena: 1 cofre por 1 hora real, no acumulable.
- Playa: recompensas de camino, desafíos y cofres según `ST` y `NODE`.
- Gauntlet: recompensas únicas por hitos 3, 5, 8, 10, 13, 15, 18 y 20.
- Camino de Gloria: premios únicos por zona y reclamo con intervalo de 24 horas.
- Árbol: premios por piso y premio final, protegidos por progreso.
- Desafíos Prime, Playa de Oro y VS Doom: un premio por nivel ganado la primera vez.
- Pase Estelar: 100 niveles con total fijo de 10000 UCoins rojas, 10000 oro y 5000 fichas en su tabla gratuita/premium.

## Simulación conservadora de Rivals

Se usa la recompensa fija de victoria. El tiempo real por partido no está fijado de manera uniforme; el juego permite 2×1:00, 2×1:30 y 2×3:00, por lo que se muestran escenarios de volumen.

| Tiempo | 10 partidos/h | 20 partidos/h | 30 partidos/h |
|---:|---:|---:|---:|
| 1 hora | 2500 UCoins, 200 oro | 5000 UCoins, 400 oro | 7500 UCoins, 600 oro |
| 2 horas | 5000 UCoins, 400 oro | 10000 UCoins, 800 oro | 15000 UCoins, 1200 oro |
| 3 horas | 7500 UCoins, 600 oro | 15000 UCoins, 1200 oro | 22500 UCoins, 1800 oro |
| 5 horas | 12500 UCoins, 1000 oro | 25000 UCoins, 2000 oro | 37500 UCoins, 3000 oro |

Estas cifras no incluyen:

- Recompensas únicas de ascenso.
- Misiones diarias.
- Inicio de sesión.
- Misiones semanales/de temporada.
- Mina de la Arena.
- Cofres y desafíos no repetibles.

No incluyen ascensos, recompensas semanales ni pérdidas o empates. Son ganancias repetibles por victorias.

## Gastos reales

Precios y tamaños de las cajas de giros:

| Caja | Jugadores | x1 | x10 | Completar |
|---|---:|---:|---:|---:|
| Regalo de bienvenida | 4 opciones | Gratis (1 giro) | — | Gratis (1 jugador) |
| Leyendas | 100 | 120 | 1080 | 10800 |
| Estrellas | 80 | 100 | 900 | 7200 |
| Élite | 80 | 250 | 2250 | 18000 |
| Visca Barça | 70 | 120 | 1080 | 7560 |
| Navideña | 100 | 1 ticket | 10 tickets | 100 tickets |
| Ultimate GOATs | 200 | 180 | 1620 | 32400 |
| Golden Fantasía | 30 | 100 | 900 | 2700 |
| Tiki Taka Side A | 50 | 120 | 1080 | 5400 |
| Mejor Mediocampo Mundial | 70 | 150 | 1350 | 9450 |
| Manchester City 2011-2012 | 50 | 100 | 900 | 4500 |
| Invincible Arsenal | 75 | 120 | 1080 | 8100 |
| PSG Histórico | 80 | 200 | 1800 | 14400 |
| European Champions: Night of Glory | 50 | 180 | 1620 | 8100 |
| European Club Attackers | 60 | 120 | 1080 | 6480 |
| English League Midfielders | 80 | 120 | 1080 | 9600 |
| Worldwide | 100 | 100 | 900 | 9000 |
| National Selection | 70 | 120 | 1080 | 7560 |
| Forza Milan | 90 | 180 | 1620 | 16200 |
| Internazionale Milan | 75 | 160 | 1440 | 10800 |
| Hala Madrid | 70 | 120 | 1080 | 7560 |

El giro x10 aplica descuento proporcional si quedan entre 2 y 9 jugadores. English League Midfielders cuesta 9600 si se compran 80 giros individuales; usando ocho giros x10, cuesta 8640.
- Jugadores directos: 18000, 30000 y 40000 UCoins rojas.
- Bundles: 75000, 100000, 120000 y 180000 UCoins rojas.
- Pase Premium: 500000 UCoins rojas.
- Fichas: 100 por 2000 UCoins, 300 por 5000, 700 por 10000.
- Oro: bolsa de 50 por 2500 UCoins, bolsa de 200 por 9000 UCoins.
- XP: paquetes de 300 por 2000 UCoins, 1000 por 6000 y 3000 por 16000.

## Totales de Navidad y Rivals

Totales de una finalización completa, sin repetir misiones diarias ni tableros:

| Fuente | UCoins rojas | Oro |
|---|---:|---:|
| Misiones principales de Navidad | 26500 | 1300 |
| Camino a la Gloria (nodos y zonas) | 142500 | 5700 |
| Gauntlet (hitos únicos) | 50000 | 2200 |
| Árbol Navideño (pisos y torre) | 20000 | 1600 |
| Torneos Playa de Oro, Prime y VS Doom | 42100 | 1720 |
| Un tablero completo de Regalos Diarios | 1650 | 3100 |
| Pase Gratis + Premium, recompensas fijas | 30000 | 30000 |
| **Total fijo** | **312750** | **45620** |

El pase tiene además 30 cajas de moneda por carril. Sus premios son aleatorios: valor esperado combinado **11340 UCoins y 828 oro**; por eso el total esperado de Navidad es **324090 UCoins y 46448 oro**. El carril Gratis aporta 10000 de cada moneda fija; el carril Premium aporta 20000 de cada una y cuesta **500000 UCoins**. El Pase Premium no se incluye como ingreso neto.

Las misiones diarias navideñas añaden **1000 UCoins y 100 oro por día**. Un inicio de sesión diario añade otros **300 UCoins y 50 oro**. Un tablero de regalos cuesta 20 Boletos Navideños y puede volver a abrirse; por eso no hay un total finito si se cuentan repeticiones.

Para subir de División 10 a 1 en VS IA hacen falta 35 victorias como mínimo: con premios de ascenso y de partido suman **48750 UCoins y 4200 oro**. Si también se reclaman los tres hitos semanales (3, 6 y 10 victorias) dentro de la misma semana, se agregan **10500 oro**. Navidad esperada + ascenso de Rivals = **372840 UCoins y 50648 oro**, antes del coste del Pase Premium y sin las recompensas diarias/semanales adicionales.

## Problemas encontrados y corregidos

1. El modo testeo de Navidad estaba habilitado permanentemente. Se dejó desactivado.
2. Los giros libres de eventos podían compartir una clave por premio idéntico. Ahora cada victoria usa una clave única por evento, etapa y posición.
3. Las cajas de giros no deben reducirse por falta de retrato. El filtro de caras no elimina jugadores ni modifica conteos.
4. David Villa y Ederson se mantienen excluidos de la lógica de giros donde correspondía, sin afectar sus registros generales ni categorías especiales.

## Resultado de balance

La economía no permite un gasto en oro ilimitado sin contenido. Los uCoins tienen utilidad real en cajas, jugadores, bundles y mejoras. Las recompensas únicas están protegidas por `paid`, `got`, `done`, `claimed` o contadores equivalentes.
