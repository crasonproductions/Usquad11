# Corrección de imágenes: progreso

## Etapa 1: inventario e importación (23/12/2026). Terminada.

### ZIP revisados
- uSquad11.zip: proyecto (sin carpeta assets)
- carasnuevas.zip: 107 imágenes y 4 páginas de SoFIFA (.mht)
- assets.zip: 281 archivos del proyecto

### Recursos incorporados y carpetas modificadas
- img/caras/: 72 caras nuevas, en su formato original (de 33 a 105)
- docs/: inventario-imagenes.json (detalle archivo por archivo y cartas de SoFIFA)
- No se modificó código, giros, diseño, eventos ni tienda.

### Cantidades
- Caras en img/caras: 105 archivos (16 conectadas hoy)
- Imágenes completas de jugador conectadas: 153, más 3 sin usar (Seedorf, Drogba y Chiesa en assets/navidad/mercado)
- Jugadores distintos en el juego: 886; con ruta de imagen definida: 274 (incluye rutas cuyos archivos faltan)
- Caras nuevas con jugador en el juego: 45; de ellos sin ninguna imagen hoy: 18
- Duplicadas exactas omitidas: 32

### Jugadores identificados sin imagen que ya tienen cara disponible
Mohamed Salah, Eric Cantona, José Luis Chilavert, Marcel Desailly, Dida, Eden Hazard, Hugo Sánchez, N'Golo Kanté, Claude Makélélé, Jean-Pierre Papin, Fernando Redondo, Dejan Savićević, Paul Scholes, Hristo Stoichkov, Yaya Touré, Edwin van der Sar, Nemanja Vidić, Zvonimir Boban

### Caras instaladas de jugadores que no están en el juego
Michael Olise, ambrosini, Mauro Arambarri, Santiago Ascacíbar, barnes, costacurta, Daniele Massaro, Demetrio Albertini, ekitike, eranio, Filippo Galli, gilardino, inzaghi, Marek Jankulovski, Massimo Oddo, Adrián Martínez, marco simone, neal, neville, Christian Panucci, Frank Rijkaard, roberto donadoni, souness, thiago almada, Ruud van Nistelrooy

### Pendiente
- Conectar las caras nuevas al juego (etapa siguiente).
- Faltan assets/comunes y assets/realfaces: el código las usa y no vinieron en ningún ZIP.
- Confirmar rossi.png (Sebastiano o Paolo) y villa.png (Sebastián o David).
- 262285.png y 821.png no tienen nombre: no se instalaron.
- George Best: la cara nueva difiere de la instalada; se conservó la anterior.
- Di Stéfano: su cara está instalada, pero el juego usa assets/alfredo-di-stefano.jpg. Decidir cuál va.
- Cartas de SoFIFA: registradas en el inventario, no creadas en el juego.

## Etapa 2: caras conectadas y reemplazos (23/12/2026). Terminada.

- 18 jugadores que no tenían imagen ahora usan su cara nueva (js/caras.js).
- 34 cartas sin imagen (GRL 75-85) pasaron a jugadores reales con cara nueva (js/app.js). Conservan id, GRL, potencial y rareza; todas eran de jugadores inventados.
- Sin tocar: bienvenida, regalo de bienvenida, navideñas, tienda, bundles, eventos y diseño de cartas.
- index.html: versión de app.js y caras.js actualizada para evitar la caché.
- En 6 nombres (Olise, Arambarri, Ascacíbar, Adrián Martínez, Ekitiké, Almada) la cara nueva reemplaza la ruta a assets/comunes, que no vino en los ZIP.
- Comprobación en Node (sin navegador): las 52 rutas existen, las cartas quedaron conectadas, no cambió ninguna imagen anterior, se mantienen ids y total de cartas, y la sintaxis es válida. navidad-extra.js, mercado.js y entrenadores.js no se ejecutan completos en ese entorno simulado.

| Carta | Antes | Ahora | Pos | Nac | GRL |
|---|---|---|---|---|---|
| d_eng:60 | Renan Sampaio | Joe Cole | MCO | GB | 83 |
| n_elite:21 | Vitor Lacerda | Michael Olise | ED | FR | 82 |
| n_estrellas:6 | Elián Villalba | Mauro Arambarri | MC | UY | 78 |
| n_leyendas:70 | Reece Merrick | Santiago Ascacíbar | MCD | AR | 77 |
| d_noche:10 | Vitor Farias | César Azpilicueta | LD | ES | 83 |
| d_arsenal:5 | Yuto Adeyo | Sol Campbell | DFC | GB | 84 |
| n_elite:41 | Harvey Colwell | Ricardo Carvalho | DFC | PT | 84 |
| d_noche:9 | Otávio Peixoto | Ray Clemence | POR | GB | 84 |
| n_estrellas:64 | Jannik Eichholz | Ashley Cole | LI | GB | 81 |
| n_ac_milan:80 | Gael Sosaya | Daniele Massaro | DC | IT | 82 |
| n_ac_milan:47 | Ciro Sosaya | Demetrio Albertini | MCD | IT | 77 |
| n_ac_milan:26 | Adrien Lacombe | Filippo Galli | DFC | IT | 82 |
| d_arsenal:53 | Harvey Colwell | Alan Hansen | DFC | GB | 84 |
| n_ac_milan:46 | Jannik Eichholz | Marek Jankulovski | LI | CZ | 81 |
| d_world:94 | Bruno Robledo | Massimo Oddo | LD | IT | 81 |
| d_world:7 | Samir Adeyo | Adrián Martínez | DC | AR | 78 |
| d_nat:6 | Thijs de Lange | Paco Gento | EI | ES | 82 |
| d_world:68 | Renan Bastos | Christian Panucci | LD | IT | 82 |
| d_eng:13 | Caio Lacerda | Frank Rijkaard | MCD | NL | 84 |
| d_eng:22 | Lautaro Robledo | Bryan Robson | MC | GB | 84 |
| d_world:63 | Elián Peralta | Jaap Stam | DFC | NL | 83 |
| n_hala_madrid:8 | Julián Peralta | Ruud van Nistelrooy | DC | NL | 82 |
| n_elite:27 | Julián Berrueta | Massimo Ambrosini | MCD | IT | 83 |
| d_arsenal:7 | Dante Ledesma | John Barnes | EI | GB | 82 |
| n_ac_milan:52 | Harvey Colwell | Alessandro Costacurta | DFC | IT | 82 |
| n_estrellas:40 | Franco Ocampos | Hugo Ekitiké | DC | FR | 82 |
| d_world:25 | Luka Barkov | Stefano Eranio | MD | IT | 80 |
| n_ac_milan:83 | Alan Aldana | Alberto Gilardino | DC | IT | 82 |
| n_ac_milan:40 | Lautaro Villalba | Filippo Inzaghi | DC | IT | 81 |
| n_elite:78 | Renan Bastos | Phil Neal | LD | GB | 82 |
| n_ac_milan:60 | Finn Dorfmann | Marco Simone | DC | IT | 81 |
| d_nat:18 | Kenji Petrak | Roberto Donadoni | MD | IT | 77 |
| d_noche:12 | Luka Novak | Graeme Souness | MC | GB | 83 |
| d_world:23 | Kenji Barkov | Thiago Almada | MCO | AR | 78 |

### Pendiente
- neville.png (Gary o Phil), rossi.png y villa.png: identidad ambigua, sin asignar.
- Faltan assets/comunes y assets/realfaces en los ZIP.
- Quien ya tenga guardada una de esas 34 cartas verá al jugador nuevo.
