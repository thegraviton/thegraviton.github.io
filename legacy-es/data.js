// GRAVITON · datos del juego
// Vocabulario: palabra|etiquetas|dimensiones (5 dígitos 0-9)
// Dimensiones: tamaño · antigüedad · abstracción · velocidad · cotidianidad
window.VOCAB_RAW = `
brújula|nav,mag,inst,viaje,metal|28114
imán|mag,metal,cien,nav|27115
norte|nav,geo,viaje,mag|88604
mapa|nav,viaje,papel,geo|38117
sextante|nav,inst,mar,astro|27112
astrolabio|nav,inst,astro,hist|28111
navegación|nav,mar,viaje,trans|79753
orientación|nav,mente,viaje|59705
aguja|metal,inst,mag|18116
magnetismo|mag,cien,elec,energ|88804
gps|nav,digit,viaje,astro|61259
explorador|viaje,nav,hist|48335
polo|geo,frio,nav,mag|99502
rumbo|nav,viaje,mar|57604
barco|mar,trans,viaje|59146
estrella|astro,luz,energ,nav|99536
viaje|viaje,trans|59658
volcán|geo,fuego,calor,energ|79143
lava|geo,fuego,calor|59232
magma|geo,fuego,calor|69221
erupción|geo,fuego,energ|79363
montaña|geo,viaje|89106
cráter|geo,astro|79103
ceniza|fuego,geo|09124
terremoto|geo,energ|89464
fuego|fuego,calor,energ,luz|59368
roca|geo|59006
géiser|geo,agua,calor|58242
isla|geo,mar|79105
azufre|geo,cien|09102
calor|calor,energ,clima|59745
tierra|geo,planta,astro|99308
luz|luz,energ,optica|59699
costa|mar,geo|89106
puerto|mar,ciudad,trans|78126
linterna|luz,inst,casa|25116
mar|mar,agua,geo|99248
naufragio|mar,hist,viaje|58353
señal|comun,luz,nav|38667
torre|ciudad,casa|69105
lámpara|luz,casa,elec|26118
faro|mar,luz,nav,ciudad|58114
acantilado|geo,mar|89102
noche|oscur,tiempo,astro|99429
lluvia|clima,agua|69249
color|color,luz,arte|59709
prisma|optica,luz,color,cien|26102
sol|astro,luz,calor,energ|99439
cielo|astro,aire,clima|99509
refracción|optica,luz,cien|48791
gota|agua|09138
aurora|luz,astro,color,clima,mag|89451
tormenta|clima,agua,energ,sonido|79465
espectro|luz,color,cien,optica|57751
pintura|arte,color|28307
marea|mar,agua,astro,tiempo,geo|89325
luna|astro,noche,mar,tiempo|99418
océano|mar,agua,geo|99247
ola|mar,agua,energ|59256
playa|mar,geo,viaje|79108
gravedad|astro,cien,energ|98903
orilla|mar,geo|69105
agua|agua,vida|59149
corriente|agua,mar,energ,elec|78555
arena|geo,calor|09107
tsunami|mar,agua,geo,energ|88274
telescopio|optica,inst,astro,cien,luz|36103
lente|optica,inst,luz|17105
galaxia|astro,luz|99512
astronomía|astro,cien|59802
microscopio|optica,inst,cien|25102
planeta|astro,geo|99413
observatorio|astro,cien,ciudad|65102
galileo|astro,cien,hist,optica|47302
prismáticos|optica,inst,viaje|25104
cámara|optica,inst,arte,digit|24117
satélite|astro,trans,digit,comun|52183
sombra|luz,oscur,optica,cuerpo|49559
oscuridad|oscur,luz,vacio|99619
eclipse|astro,luz,oscur|99432
silueta|arte,oscur,cuerpo|37504
reflejo|reflejo,optica,luz|29698
farola|luz,ciudad,elec|42107
cuerpo|cuerpo,vida,salud|39219
árbol|planta,vida|59109
desierto|geo,calor,clima,vacio,viaje|89213
duna|geo,calor,aire|69112
camello|animal,viaje,calor|49124
oasis|agua,geo,vida,viaje|69103
sed|cuerpo,salud,calor|09707
sequía|clima,calor,agua|89703
cactus|planta,calor|38003
sahara|geo,calor,viaje|99102
marte|astro,geo,guerra,mito|99412
viento|aire,clima,energ|59468
espejismo|optica,calor,mente,luz|58702
nube|clima,agua,aire|79239
niebla|clima,agua,aire|79318
vapor|agua,calor,aire,energ|07343
nieve|clima,agua,frio|59226
relámpago|clima,luz,elec,energ|59492
humo|fuego,aire|08336
granizo|clima,agua,frio|08254
avión|trans,aire,viaje,maq|62186
aire|aire,vida,clima|99549
espejo|reflejo,optica,luz,casa|28109
cristal|optica,casa,geo|18106
vidrio|optica,casa|18107
imagen|arte,optica,reflejo|27706
plata|metal,dinero|08104
cara|cuerpo,emoc|29219
lago|agua,geo|79106
ventana|casa,luz,optica|27109
retrato|arte,reflejo|27305
eco|sonido,reflejo,geo,mito|49665
sonido|sonido,musica,cien|49779
voz|sonido,comun,cuerpo|29559
cueva|geo,oscur,hist|69103
grito|sonido,emoc,comun|09579
onda|sonido,energ,cien,mar|47775
música|musica,sonido,arte,emoc|49748
silencio|sonido,vacio,mente,emoc|59907
radar|sonido,inst,elec,nav|52193
murciélago|animal,sonido,oscur|28153
valle|geo|89105
oído|cuerpo,sonido,salud|19209
radio|comun,sonido,elec|42286
calendario|tiempo,medida,astro,papel,hist|29619
fecha|tiempo,medida|28709
día|tiempo,luz,astro|59709
mes|tiempo,medida,astro|69709
año|tiempo,medida,astro|79709
semana|tiempo,medida|69709
reloj|tiempo,medida,inst,maq|17129
tiempo|tiempo,cien,mente|99959
agenda|tiempo,papel,escrit|25107
estación|tiempo,clima,astro|79704
cumpleaños|tiempo,emoc,juego|07708
historia|hist,tiempo,escrit|99805
memoria|mente,tiempo,emoc,hist|39958
recuerdo|mente,emoc,tiempo|39958
cerebro|mente,cuerpo,cien,salud|29276
olvido|mente,emoc,vacio|39907
mente|mente,emoc|39969
pasado|tiempo,hist|99907
nostalgia|emoc,mente,tiempo|29905
foto|arte,optica,reflejo,digit|14118
diario|escrit,papel,tiempo,emoc|25307
sueño|mente,emoc,noche|29838
archivo|papel,hist,digit,escrit|35404
ordenador|digit,maq,elec|31289
libro|escrit,papel,arte|37208
ruido|sonido|49369
paz|emoc,mente,guerra|99905
calma|emoc,mente,clima|59906
vacío|vacio,astro,cien|99905
secreto|comun,mente,emoc|19806
soledad|emoc,mente,vacio|59906
meditación|mente,salud,emoc|29903
espacio|astro,vacio,cien|99805
casa|casa,ciudad|58009
perro|animal,vida,casa|28159
gato|animal,casa|28159
coche|trans,maq,ciudad|42269
tren|trans,maq,viaje|63265
bicicleta|trans,maq,salud|33148
cohete|trans,astro,maq,energ|61292
nave|trans,astro,viaje|62282
astronauta|astro,viaje,cien|31242
teléfono|comun,digit,elec|22279
internet|digit,comun|91789
carta|comun,papel,escrit|17217
papel|papel,escrit|17108
lápiz|escrit,arte|15109
imprenta|escrit,papel,maq,hist|46204
escritura|escrit,comun,hist|49705
palabra|comun,escrit,mente|29749
idioma|comun,mente,hist|79806
pan|comida|08109
café|comida,energ|07109
manzana|comida,planta|07109
fruta|comida,planta|08108
dinero|dinero,ciudad|48708
moneda|dinero,metal|18108
oro|metal,dinero,color|09104
hierro|metal,geo,mag|08104
cobre|metal,elec|08103
electricidad|elec,energ,cien|72898
batería|elec,energ,maq|13107
bombilla|luz,elec,casa|14108
energía|energ,cien|89859
átomo|cien,energ|09801
gravitón|cien,astro,energ|00891
agujero|vacio,astro|38503
universo|astro,vacio,cien|99805
cometa|astro,luz,viaje|59281
meteorito|astro,geo,fuego|39281
asteroide|astro,geo|69261
saturno|astro,mito|99412
júpiter|astro,mito,clima|99412
venus|astro,calor,mito|99412
mercurio|astro,metal,mito|89412
neptuno|astro,mar,mito|99412
dios|mito,mente|99902
mito|mito,hist,escrit|79803
dragón|mito,animal,fuego|69402
guerra|guerra,hist|89543
espada|guerra,metal|29202
castillo|hist,guerra,casa|78002
rey|hist,ciudad|29504
pirata|mar,hist,viaje|39243
ciudad|ciudad|89307
calle|ciudad,trans|58108
puente|ciudad,trans|78107
río|agua,geo|89357
bosque|planta,vida,geo|79105
flor|planta,color,vida|08108
semilla|planta,vida|09103
hoja|planta,papel|08108
raíz|planta,vida|18303
pájaro|animal,aire,vida|19158
pez|animal,mar,agua|19148
ballena|animal,mar,sonido|59135
delfín|animal,mar,sonido|39164
tiburón|animal,mar|49163
hormiga|animal,vida|09146
abeja|animal,planta,vida|09156
caballo|animal,trans,viaje|49166
león|animal,calor|39143
hielo|frio,agua|58107
frío|frio,clima|99608
invierno|frio,clima,tiempo|79707
verano|calor,clima,tiempo|79708
primavera|planta,clima,tiempo|79707
otoño|planta,clima,tiempo|79707
rayo|clima,luz,elec,energ|59492
trueno|clima,sonido|59454
arcoíris|luz,color,clima,agua,optica|79435
huracán|clima,aire,mar,energ|89472
temperatura|calor,frio,medida,cien|69808
termómetro|medida,inst,calor,salud|25105
metro|medida,trans,ciudad|35507
kilo|medida|26706
balanza|medida,inst,dinero|28104
regla|medida,inst,escrit|26106
número|mat,medida|19906
matemáticas|mat,cien|79903
geometría|mat,cien,arte|69901
círculo|mat,arte|29906
órbita|astro,cien,viaje|89564
corazón|cuerpo,emoc,salud|29259
sangre|cuerpo,vida,salud|19156
ojo|cuerpo,optica,luz|19159
mano|cuerpo|29109
pie|cuerpo|29109
risa|emoc,sonido|09668
amor|emoc,mente|59905
miedo|emoc,mente,oscur|59908
alegría|emoc|19806
tristeza|emoc|19906
hospital|salud,ciudad|73107
médico|salud,cien|39205
vacuna|salud,cien|04205
fútbol|juego,salud|46356
juego|juego,mente|29707
ajedrez|juego,mente,guerra|28703
dado|juego,mat|19305
piano|musica,sonido,arte|35206
guitarra|musica,sonido,arte|35207
tambor|musica,sonido|29205
canción|musica,sonido,emoc|29718
película|arte,optica,luz|23707
teatro|arte,ciudad|59704
museo|arte,hist,ciudad|64105
escuela|ciudad,mente|57107
ciencia|cien,mente|79900
robot|maq,digit,elec|31263
máquina|maq,energ|47404
motor|maq,energ,trans|35374
rueda|trans,maq,hist|29158
pirámide|hist,geo,arte|78002
fósil|hist,vida,geo|19002
dinosaurio|animal,hist,vida|69202
selva|planta,vida,clima|89205
glaciar|frio,agua,geo|89201
pingüino|animal,frio,mar|28123
cuerda|inst|17107
llave|casa,metal,inst|17109
puerta|casa|37109
vela|luz,fuego,casa|18107
hoguera|fuego,luz,calor|39305
chimenea|fuego,casa,calor|46106
cocina|comida,casa,fuego|38109
sal|comida,mar,geo|09108
azúcar|comida|07108
leche|comida|09108
diamante|geo,metal,dinero,optica|08102
perla|mar,dinero|08103
concha|mar,animal,sonido|18105
caracol|animal,mar,sonido|18015
constelación|astro,mito,nav|99603
horóscopo|astro,mito,mente|58705
globo|geo,aire,viaje|28124
clepsidra|tiempo,agua,inst,hist|29113
segundo|tiempo,medida|07809
minuto|tiempo,medida|07809
hora|tiempo,medida|07709
siglo|tiempo,hist,medida|79804
eternidad|tiempo,mente,mito|99901
futuro|tiempo,mente|99907
velocidad|cien,trans,medida|59895
distancia|medida,viaje|79807
peso|medida,cuerpo|59707
tamaño|medida|59707
láser|luz,optica,cien,elec|11292
neón|luz,ciudad,elec|12205
fotón|luz,cien,energ|00894
blanco|color|19907
negro|color,oscur|19907
azul|color,mar,aire|19907
rojo|color,fuego|19907
verde|color,planta|19907
luciérnaga|animal,luz,noche|08142
cine|arte,optica,ciudad|53607
pantalla|digit,luz,optica|23109
estatua|arte,hist|47003
bandera|comun,guerra|27206
mensaje|comun,escrit|17669
sirena|sonido,mar,mito|38345
alarma|sonido,tiempo|13348
campana|sonido,metal,musica|38205
susurro|sonido,comun|07428
biblioteca|escrit,papel,ciudad,hist|67105
pensamiento|mente|29979
idea|mente|19977
alma|mente,emoc,mito|39902
fantasma|mito,oscur,mente|39724
infinito|mat,vacio,mente|99900
nada|vacio,mente|99900
pausa|tiempo,musica|07907
paciencia|emoc,mente,tiempo|19905
monje|mente,hist|29204
templo|mito,hist,ciudad|69004
compás|nav,inst,mat|27104
eje|maq,trans,mat|27404
carro|trans,hist,viaje|49145
neumático|trans,maq|23257
engranaje|maq,metal,tiempo|17304
rodar|trans,viaje|09775
carreta|trans,hist,animal|48124
molino|maq,aire,energ,agua|68243
volante|trans,maq|23257
péndulo|tiempo,cien,inst|27342
cronómetro|tiempo,medida,inst|13246
despertador|tiempo,casa,sonido|13149
muñeca|cuerpo,juego|28208
llama|fuego,luz,calor|09368
incendio|fuego,calor,energ|79474
leña|fuego,planta,casa|39105
cerilla|fuego,casa|04157
surf|mar,juego,viaje|31265
espuma|mar,agua|09246
atlas|nav,geo,papel,mito|37204
plano|nav,papel,ciudad|38506
territorio|geo,guerra,hist|99803
país|geo,ciudad,hist|99708
ruta|nav,viaje,trans|78607
tesoro|dinero,mito,mar|39304
frontera|geo,guerra,viaje|88704
carretera|trans,viaje,ciudad|74358
mundo|geo,astro,vida|99708
edad|tiempo,cuerpo,medida|29807
espera|tiempo,emoc|39908
presente|tiempo,mente|09958
límite|mat,mente|59903
cero|mat,vacio|09904
ocho|mat|09904
paraguas|clima,agua,casa|26107
charco|agua,clima|38107
iceberg|frio,agua,mar|89102
congelador|frio,casa,elec|31107
escarcha|frio,agua,clima|08204
patín|juego,frio,trans|23254
joya|dinero,metal,arte|18104
carbono|cien,geo,vida|09702
piedra|geo,hist|09007
anillo|dinero,metal,emoc|18105
brillo|luz,optica,color|09797
mina|geo,metal,dinero|68103
rubí|geo,dinero,color|08102
esmeralda|geo,dinero,color|08102
tornado|clima,aire,energ|79472
brisa|aire,clima,mar|59447
melodía|musica,sonido,arte|29747
ritmo|musica,cuerpo,tiempo|29767
nota|musica,sonido,escrit|07806
concierto|musica,arte,ciudad|64705
baile|musica,cuerpo,emoc|49568
orquesta|musica,arte,sonido|65305
dormir|cuerpo,noche,salud|39919
cama|casa,noche|38009
pesadilla|mente,emoc,oscur,noche|29838
almohada|casa,noche|28009
fantasía|mente,arte,mito|39915
despertar|cuerpo,tiempo,luz|29848
deseo|emoc,mente|29907
cansancio|cuerpo,salud|29807
caída|cien,cuerpo,energ|29766
newton|cien,hist,astro|37802
masa|cien,medida|58902
einstein|cien,hist,astro|33802
mesa|casa|38009
silla|casa|38009
zapato|cuerpo,casa|27109
ropa|cuerpo,casa|38209
sombrero|cuerpo|27105
gafas|optica,cuerpo|26108
móvil|digit,comun,elec|10279
televisión|digit,arte,elec|32308
nevera|casa,frio,elec|42108
horno|comida,casa,calor|47107
bolígrafo|escrit|14108
cuaderno|escrit,papel|24107
mochila|viaje|24108
submarino|mar,trans,maq|62162
helicóptero|aire,trans,maq|51384
ancla|mar,metal,nav|38004
agujero negro|astro,vacio,oscur,cien|94711
vía láctea|astro,luz|99512
big bang|astro,energ,cien,hist|99891
supernova|astro,luz,energ,fuego|98591
nebulosa|astro,luz,color|98612
extraterrestre|astro,mito,vida|60822
ovni|astro,mito,trans|50832
química|cien|69902
física|cien,energ|79902
biología|cien,vida|59902
adn|vida,cien,salud|02902
célula|vida,cien,salud|09803
virus|salud,vida,cien|09755
bacteria|salud,vida|09825
lobo|animal|38164
oso|animal,frio|48143
águila|animal,aire|38184
búho|animal,noche,aire|28123
serpiente|animal,mito|29143
mariposa|animal,color,aire|09234
araña|animal|09146
chocolate|comida|05108
queso|comida|18108
huevo|comida,vida|19109
arroz|comida,planta|09109
vino|comida,hist|09107
sopa|comida,calor|18108
pueblo|ciudad,hist|69107
granja|animal,planta,comida|68105
fábrica|maq,ciudad,energ|74305
mercado|dinero,ciudad,comida|69108
aeropuerto|trans,viaje,aire|81306
estadio|juego,ciudad|72206
iglesia|mito,hist,ciudad|68106
palacio|hist,ciudad,arte|78103
cárcel|ciudad,guerra|68102
científico|cien,mente|34605
poeta|arte,escrit,emoc|38603
pintor|arte,color|38604
músico|musica,arte|38605
soldado|guerra|38404
capitán|mar,nav,guerra|38404
marinero|mar,nav,viaje|38404
piloto|aire,trans,nav|31484
verdad|mente,comun|99906
mentira|mente,comun|19907
justicia|mente,hist|99905
libertad|mente,hist,emoc|99905
poder|mente,guerra|99905
suerte|juego,mente|59906
destino|mente,mito,tiempo|99904
caos|vacio,mente,energ|99973
orden|mente,mat|59905
belleza|arte,emoc|59906
magia|mito,mente|59903
misterio|mente,oscur,mito|59904
`;

// Bodies visuals: CSS gradient + glow
window.PUZZLES = [
  // ── Semana A (lunes fácil → domingo difícil)
  { target:"brújula", accept:["compas"], cat:"Invento", diff:1,
    hints:["Señala sin tener dedos.","Tiene una aguja, pero no cose.","Los marineros la consultaban cuando las nubes tapaban las estrellas."],
    near:["imán","norte","mapa","sextante","astrolabio","navegación","orientación","aguja","magnetismo","gps","polo","rumbo","explorador","barco","estrella"],
    body:{ name:"Polaris", type:"Supergigante amarilla · sistema triple", dist:"≈ 430 años luz",
      fact:"Está casi alineada con el eje de la Tierra: por eso parece quieta y marca el norte. Por la precesión del eje, dentro de unos 12.000 años la «estrella polar» será Vega.",
      pun:"Hoy orbitas la estrella que nunca pierde el norte.",
      g:"radial-gradient(circle at 40% 38%, #fffbe6, #ffe27a 35%, #e0a02a 70%, #7a4a0a)", glow:"#ffd45a" } },
  { target:"volcán", accept:["volcan"], cat:"Lugar", diff:1,
    hints:["Tiene boca, pero no habla.","Duerme durante siglos y despierta de muy mal humor.","Escupe roca fundida."],
    near:["lava","magma","erupción","montaña","cráter","ceniza","terremoto","fuego","géiser","roca","azufre","isla","calor","tierra"],
    body:{ name:"Ío", type:"Luna de Júpiter", dist:"≈ 630 millones de km (media)",
      fact:"Es el mundo con más actividad volcánica del sistema solar: más de 400 volcanes activos, alimentados por el «amasado» de las mareas de Júpiter.",
      pun:"Un mundo con muy mal carácter… y mucho fondo.",
      g:"radial-gradient(circle at 38% 35%, #fff6b0, #f2d24a 30%, #d9832b 60%, #6e3a12)", glow:"#ffb347" } },
  { target:"faro", accept:[], cat:"Lugar", diff:2,
    hints:["Guarda la costa sin moverse de su sitio.","Guiña su único ojo cada pocos segundos.","Los barcos lo buscan en plena noche."],
    near:["luz","costa","barco","puerto","linterna","mar","naufragio","señal","torre","lámpara","acantilado","noche","isla","navegación"],
    body:{ name:"Púlsar del Cangrejo", type:"Estrella de neutrones (púlsar)", dist:"≈ 6.500 años luz",
      fact:"Gira unas 30 veces por segundo y barre el espacio con haces de radiación, como un faro cósmico. Es el resto de una supernova que astrónomos chinos registraron en el año 1054.",
      pun:"El faro más puntual de la galaxia.",
      g:"radial-gradient(circle at 50% 50%, #ffffff, #bfe6ff 18%, #4aa3ff 40%, #1a2a6c 75%)", glow:"#7cc8ff" } },
  { target:"arcoíris", accept:["arcoiris","arco iris"], cat:"Fenómeno", diff:3,
    hints:["Aparece cuando el sol y la lluvia firman una tregua.","Nadie ha llegado nunca a uno de sus extremos.","Siete franjas, una sola curva."],
    near:["lluvia","color","luz","prisma","sol","cielo","refracción","gota","espectro","nube","tormenta","aurora","pintura"],
    body:{ name:"Albireo", type:"Estrella doble · constelación del Cisne", dist:"≈ 430 años luz",
      fact:"Con un telescopio pequeño se ve como una pareja de colores: una estrella dorada y otra azul. Es una de las dobles más bonitas del cielo.",
      pun:"Dos colores que hacen buena pareja.",
      g:"radial-gradient(circle at 32% 50%, #ffe7a3 0 16%, transparent 17%), radial-gradient(circle at 70% 50%, #a8d4ff 0 11%, transparent 12%), radial-gradient(circle, #1a1440, #05040f)", glow:"#c9b3ff" } },
  { target:"marea", accept:[], cat:"Fenómeno", diff:4,
    hints:["Va y viene dos veces al día sin salir de casa.","La Luna tira de ella aunque esté a 384.000 km.","Sube y baja en la playa."],
    near:["luna","océano","mar","ola","playa","gravedad","orilla","agua","costa","corriente","arena","tsunami","puerto"],
    body:{ name:"Europa", type:"Luna de Júpiter", dist:"≈ 630 millones de km (media)",
      fact:"Bajo su corteza de hielo esconde un océano que probablemente contiene más agua líquida que todos los océanos de la Tierra. Lo mantienen líquido las fuerzas de marea de Júpiter.",
      pun:"Un océano escondido, y la marea a su favor.",
      g:"radial-gradient(circle at 38% 35%, #ffffff, #e9dfcf 35%, #b58d6a 70%, #4d3624)", glow:"#e6d3b8" } },
  { target:"telescopio", accept:[], cat:"Invento", diff:5,
    hints:["Acerca lo que nunca podrás tocar.","Galileo apuntó uno al cielo en 1609.","Tubo, lentes o espejos, y mucha paciencia nocturna."],
    near:["lente","estrella","galaxia","astronomía","microscopio","planeta","observatorio","galileo","prismáticos","luna","cielo","espejo","cámara","satélite"],
    body:{ name:"Galaxia de Andrómeda", type:"Galaxia espiral", dist:"≈ 2,5 millones de años luz",
      fact:"Es lo más lejano que puedes ver a simple vista. Se acerca a la Vía Láctea y ambas se fusionarán dentro de unos 4.500 millones de años.",
      pun:"Tan lejos y, sin embargo, de camino.",
      g:"radial-gradient(ellipse 60% 22% at 50% 50%, #fff6e0, #d9b8ff 30%, #5a3fa0 60%, transparent 75%), radial-gradient(circle, #0b0820, #020108)", glow:"#b89cff" } },
  { target:"sombra", accept:[], cat:"Fenómeno", diff:6,
    hints:["Es más alta al atardecer que a mediodía.","Existe solo porque algo se interpone.","Peter Pan perdió la suya."],
    near:["luz","oscuridad","sol","eclipse","silueta","noche","reflejo","linterna","farola","espejo","cuerpo","árbol"],
    body:{ name:"Sagitario A*", type:"Agujero negro supermasivo", dist:"≈ 26.000 años luz",
      fact:"Tiene unos 4 millones de veces la masa del Sol y está en el centro de la Vía Láctea. En 2022 el Event Horizon Telescope publicó la primera imagen de su «sombra».",
      pun:"La sombra más pesada de la galaxia.",
      g:"radial-gradient(circle, #000 0 30%, #ffb347 34%, #ff6a1a 42%, #4a1200 55%, #050208 70%)", glow:"#ff8a3d" } },
  // ── Semana C
  { target:"rueda", accept:[], cat:"Invento", diff:1,
    hints:["Lleva miles de años dando vueltas al mismo asunto.","Sin ella no habría carros, bicis ni engranajes.","Redonda, con eje y radios."],
    near:["eje","coche","carro","bicicleta","neumático","círculo","engranaje","tren","rodar","carreta","motor","molino","volante","radio"],
    body:{ name:"Saturno", type:"Gigante gaseoso", dist:"≈ 1.400 millones de km",
      fact:"Sus anillos son billones de trozos de hielo y roca girando a su alrededor. Su densidad media es menor que la del agua: en una bañera lo bastante grande, flotaría.",
      pun:"El señor de los anillos.",
      g:"linear-gradient(170deg, transparent 46%, #e8d6a8aa 47%, #c9a86a 50%, #e8d6a8aa 53%, transparent 54%), radial-gradient(circle at 40% 38%, #fff3d0, #e6c88a 35%, #b08a4a 65%, #4a3416 85%)", glow:"#e6c88a" } },
  { target:"reloj", accept:[], cat:"Invento", diff:2,
    hints:["Tiene manos, pero no aplaude.","Marca el paso sin moverse del sitio.","Tic, tac."],
    near:["tiempo","hora","minuto","segundo","alarma","calendario","engranaje","péndulo","clepsidra","cronómetro","despertador","muñeca","agenda","sol"],
    body:{ name:"Mercurio", type:"Planeta rocoso", dist:"Entre 77 y 222 millones de km",
      fact:"Da una vuelta al Sol en solo 88 días, pero gira tan despacio sobre sí mismo que un día solar allí dura unos 176 días terrestres: ¡dos de sus años!",
      pun:"El planeta donde el reloj se vuelve loco.",
      g:"radial-gradient(circle at 38% 35%, #f2f2f2, #b5b0a8 40%, #6e6860 70%, #26231f)", glow:"#c9c4bb" } },
  { target:"fuego", accept:["lumbre"], cat:"Fenómeno", diff:3,
    hints:["No lo inventamos, lo domamos, y cambió la cena para siempre.","Necesita oxígeno para vivir, igual que tú.","Prometeo lo robó a los dioses."],
    near:["llama","hoguera","calor","humo","ceniza","chimenea","vela","incendio","leña","lava","cerilla","volcán","luz","sol"],
    body:{ name:"El Sol", type:"Estrella enana amarilla", dist:"≈ 150 millones de km (8 minutos luz)",
      fact:"El Sol no arde como una hoguera: funde hidrógeno en helio en su núcleo y convierte unos 4 millones de toneladas de materia en energía cada segundo.",
      pun:"El fuego que no necesita cerillas.",
      g:"radial-gradient(circle at 45% 45%, #fffbe0, #ffe066 30%, #ff9a1a 60%, #c2410c 85%)", glow:"#ffb020" } },
  { target:"ola", accept:[], cat:"Fenómeno", diff:4,
    hints:["Rompe sin romperse.","Los surfistas se pasan horas esperándola.","El mar la trae y se la lleva."],
    near:["mar","playa","surf","océano","marea","espuma","tsunami","orilla","viento","agua","onda","barco","arena"],
    body:{ name:"GW150914", type:"Onda gravitacional · fusión de agujeros negros", dist:"≈ 1.300 millones de años luz",
      fact:"El 14 de septiembre de 2015, LIGO detectó por primera vez una «ola» en el propio espacio-tiempo: dos agujeros negros de unas 36 y 29 masas solares fundiéndose. Einstein la había predicho un siglo antes.",
      pun:"La ola más grande jamás surfeada… por un detector.",
      g:"repeating-radial-gradient(circle, #0a0820 0 6px, #5a4fd8 7px 8px, #0a0820 9px 14px), radial-gradient(circle, #fff 0 6%, transparent 7%)", glow:"#7c6cff" } },
  { target:"mapa", accept:[], cat:"Invento", diff:5,
    hints:["Te cabe un país en el bolsillo.","Tiene leyenda, pero no es un mito.","Escala, rosa de los vientos y una X que marca el tesoro."],
    near:["brújula","atlas","globo","plano","territorio","país","ruta","explorador","tesoro","gps","viaje","frontera","carretera","mundo"],
    body:{ name:"Vía Láctea", type:"Galaxia espiral barrada", dist:"Estás dentro (a ≈ 26.000 años luz del centro)",
      fact:"La sonda Gaia ha cartografiado la posición de casi 2.000 millones de estrellas de nuestra galaxia: el mapa más grande jamás hecho… y aun así es solo una pequeña parte del total.",
      pun:"Usted está aquí (más o menos).",
      g:"radial-gradient(ellipse 70% 18% at 50% 50%, #fff8e6, #f0d9a8 20%, #8a7bd0 45%, transparent 70%), radial-gradient(circle, #0d0a24, #020108)", glow:"#e0cfa0" } },
  { target:"tiempo", accept:[], cat:"Concepto", diff:6,
    hints:["Todos lo pierden; nadie lo encuentra.","Vuela cuando te diviertes.","Se mide en segundos, pero nadie lo ha visto."],
    near:["reloj","hora","pasado","futuro","segundo","eternidad","siglo","calendario","minuto","memoria","historia","edad","espera","presente"],
    body:{ name:"Cygnus X-1", type:"Agujero negro estelar", dist:"≈ 7.200 años luz",
      fact:"Fue el primer objeto aceptado de forma amplia como agujero negro. Cerca de un agujero negro el tiempo pasa más despacio: la gravedad estira los segundos.",
      pun:"Aquí el tiempo se toma su tiempo.",
      g:"radial-gradient(circle, #000 0 32%, #9ad0ff 36%, #3a5ad8 46%, #10143a 60%, #03030a 72%)", glow:"#6aa0ff" } },
  { target:"infinito", accept:[], cat:"Concepto", diff:7,
    hints:["Por mucho que avances, nunca llegas.","Su símbolo es un ocho que se ha tumbado a descansar.","Más allá de cualquier número."],
    near:["eternidad","universo","número","matemáticas","espacio","nada","vacío","límite","cero","ocho","tiempo","círculo","estrella"],
    body:{ name:"Universo observable", type:"Todo lo que podemos ver", dist:"≈ 93.000 millones de años luz de diámetro",
      fact:"Contiene cientos de miles de millones de galaxias. Nadie sabe si el universo completo es infinito: solo vemos la parte cuya luz ha tenido tiempo de llegar hasta nosotros.",
      pun:"Hasta el infinito… y lo que no vemos.",
      g:"radial-gradient(circle at 30% 40%, #ffd16655 0 4%, transparent 5%), radial-gradient(circle at 65% 30%, #9ad0ff66 0 3%, transparent 4%), radial-gradient(circle at 55% 70%, #ff8ad855 0 4%, transparent 5%), radial-gradient(circle, #1a1450, #050318 70%)", glow:"#8a7bff" } },
  // ── Semana D
  { target:"lluvia", accept:[], cat:"Fenómeno", diff:1,
    hints:["Cae sin hacerse daño.","Paraguas, charcos y olor a tierra mojada.","Gotas que bajan de las nubes."],
    near:["nube","agua","gota","paraguas","tormenta","charco","granizo","trueno","cielo","nieve","río","arcoíris","invierno"],
    body:{ name:"Venus", type:"Planeta rocoso", dist:"Entre 38 y 261 millones de km",
      fact:"Sus nubes son de ácido sulfúrico, pero esa lluvia nunca llega al suelo: se evapora antes por el calor. En la superficie hay unos 465 °C, más que en Mercurio.",
      pun:"Llueve, pero nunca moja.",
      g:"radial-gradient(circle at 38% 35%, #fff7d6, #f0d48a 35%, #c99a4a 65%, #5a3c14)", glow:"#f5d98a" } },
  { target:"hielo", accept:[], cat:"Fenómeno", diff:2,
    hints:["Se te convierte en agua entre las manos.","Flota aunque sea sólido.","Cubitos en la bebida."],
    near:["nieve","frío","agua","glaciar","invierno","iceberg","congelador","polo","pingüino","granizo","escarcha","cristal","patín"],
    body:{ name:"Plutón", type:"Planeta enano", dist:"≈ 5.900 millones de km (media)",
      fact:"La sonda New Horizons descubrió en 2015 que su famoso «corazón» es en parte un enorme glaciar de nitrógeno helado que fluye lentamente.",
      pun:"Un corazón de hielo, literalmente.",
      g:"radial-gradient(circle at 60% 60%, #fff1e0 0 18%, transparent 30%), radial-gradient(circle at 38% 35%, #f0dcc8, #c8a080 40%, #7a5a44 70%, #2a1e16)", glow:"#e8cdb4" } },
  { target:"diamante", accept:["diamantes"], cat:"Objeto", diff:3,
    hints:["Es para siempre, según la publicidad.","Carbono que aguantó muchísima presión.","La piedra más dura."],
    near:["joya","carbono","piedra","oro","anillo","cristal","perla","brillo","mina","dinero","rubí","esmeralda","tesoro"],
    body:{ name:"Lucy (BPM 37093)", type:"Enana blanca", dist:"≈ 50 años luz",
      fact:"Su núcleo de carbono se ha cristalizado: es, en la práctica, un diamante del tamaño de una estrella. Su apodo viene de «Lucy in the Sky with Diamonds».",
      pun:"Un diamante en el cielo, como decía la canción.",
      g:"conic-gradient(from 20deg, #e8f6ff, #9ad8ff, #ffffff, #b8a8ff, #e8f6ff, #8fe0ff, #ffffff)", glow:"#c8eaff" } },
  { target:"viento", accept:[], cat:"Fenómeno", diff:4,
    hints:["Lo sientes, pero nunca lo has visto.","Mueve molinos y veleros.","Aire con prisa."],
    near:["aire","huracán","tormenta","molino","vela","nube","tornado","brisa","cometa","frío","ola","humo","pájaro"],
    body:{ name:"Neptuno", type:"Gigante helado", dist:"≈ 4.500 millones de km",
      fact:"Tiene los vientos más rápidos del sistema solar: más de 2.000 km/h. Fue el primer planeta descubierto gracias a cálculos matemáticos, en 1846.",
      pun:"Donde el viento sopla a velocidad supersónica.",
      g:"radial-gradient(circle at 38% 35%, #d8f0ff, #4a8cff 40%, #1a3aa8 70%, #060f3a)", glow:"#4a8cff" } },
  { target:"música", accept:["musica"], cat:"Concepto", diff:5,
    hints:["Se puede leer sin palabras.","Tiene notas, pero no es un examen.","Do, re, mi, fa, sol…"],
    near:["canción","melodía","piano","guitarra","ritmo","nota","sonido","tambor","concierto","baile","voz","orquesta","silencio","radio"],
    body:{ name:"Cúmulo de Perseo", type:"Cúmulo de galaxias", dist:"≈ 240 millones de años luz",
      fact:"El agujero negro de su galaxia central genera ondas de presión en el gas que equivalen a una nota: un si bemol unas 57 octavas por debajo del do central. La nota más grave conocida.",
      pun:"La nota más grave del universo.",
      g:"radial-gradient(circle at 50% 50%, #fff 0 5%, #ffb3e6 12%, #8a4fd8 35%, #2a1050 60%, #08031a)", glow:"#d88aff" } },
  { target:"sueño", accept:["sueno"], cat:"Concepto", diff:6,
    hints:["Viajas cada noche sin salir de la cama.","Puede ser profundo, ligero… o una pesadilla.","Morfeo es su dios."],
    near:["dormir","noche","cama","pesadilla","almohada","mente","fantasía","despertar","recuerdo","deseo","luna","cansancio","memoria"],
    body:{ name:"Próxima Centauri b", type:"Exoplaneta rocoso", dist:"≈ 4,2 años luz",
      fact:"Orbita la estrella más cercana al Sol, dentro de su zona habitable: es el exoplaneta potencialmente habitable más cercano que conocemos. El gran sueño de la exploración interestelar.",
      pun:"El sueño más cercano… a 4 años luz.",
      g:"radial-gradient(circle at 70% 30%, #ff6a3a 0 6%, transparent 9%), radial-gradient(circle at 40% 45%, #c88a6a, #8a4a3a 45%, #3a1a14 75%)", glow:"#ff7a5a" } },
  { target:"gravedad", accept:["gravitacion"], cat:"Concepto", diff:7,
    hints:["Nadie la ve, pero todos le obedecen.","Una manzana hizo famoso a quien la explicó.","Te mantiene con los pies en el suelo."],
    near:["peso","caída","manzana","newton","órbita","masa","planeta","luna","tierra","einstein","marea","satélite","agujero","gravitón"],
    body:{ name:"PSR J0740+6620", type:"Estrella de neutrones", dist:"≈ 4.600 años luz",
      fact:"Concentra unas 2 masas solares en una esfera de unos 25 km de diámetro, del tamaño de una ciudad. Una cucharadita de su materia pesaría miles de millones de toneladas.",
      pun:"Aquí la gravedad no es broma: es un gravitón detrás de otro.",
      g:"radial-gradient(circle, #ffffff 0 14%, #9ad8ff 22%, #3a6aff 38%, #120a40 60%, #03020c 75%)", glow:"#9ad8ff" } },
  // ── Semana B
  { target:"desierto", accept:[], cat:"Lugar", diff:1,
    hints:["Tiene mares sin una gota de agua.","De día te abrasa; de noche te congela.","Dunas, cactus y espejismos."],
    near:["arena","duna","sol","camello","oasis","sed","calor","sequía","cactus","sahara","marte","roca","viento","espejismo"],
    body:{ name:"Marte", type:"Planeta rocoso", dist:"Entre 55 y 400 millones de km",
      fact:"Es un desierto helado de punta a punta: sus tormentas de polvo pueden cubrir todo el planeta durante semanas. Alberga el Monte Olimpo, el volcán más grande conocido del sistema solar.",
      pun:"Arena roja hasta el horizonte.",
      g:"radial-gradient(circle at 38% 35%, #ffcfa8, #e0703a 40%, #9a3418 70%, #3d1206)", glow:"#ff7a45" } },
  { target:"nube", accept:[], cat:"Fenómeno", diff:2,
    hints:["Pesa toneladas y aun así flota.","Cambia de forma mientras la miras.","Cuando llora, se moja la calle."],
    near:["lluvia","cielo","niebla","tormenta","vapor","agua","viento","nieve","relámpago","humo","granizo","aire","avión"],
    body:{ name:"Titán", type:"Luna de Saturno", dist:"≈ 1.400 millones de km",
      fact:"Tiene una atmósfera más densa que la terrestre, con nubes y lluvia de metano que llenan lagos y mares.",
      pun:"Aquí también llueve… pero metano.",
      g:"radial-gradient(circle at 38% 35%, #ffe9b8, #e3b45c 40%, #9a6a22 72%, #3a240a)", glow:"#f0c060" } },
  { target:"espejo", accept:[], cat:"Invento", diff:3,
    hints:["Te da la razón… pero al revés.","Si lo rompes, dicen que son siete años de mala suerte.","El de la madrastra de Blancanieves hablaba."],
    near:["reflejo","cristal","vidrio","imagen","agua","luz","lente","plata","cara","lago","ventana","retrato","sombra"],
    body:{ name:"Encélado", type:"Luna de Saturno", dist:"≈ 1.400 millones de km",
      fact:"Es el cuerpo más reflectante del sistema solar: su hielo fresco, renovado por géiseres que brotan de su polo sur, devuelve casi toda la luz que recibe.",
      pun:"El espejo más brillante del vecindario.",
      g:"radial-gradient(circle at 38% 35%, #ffffff, #e8f4ff 45%, #9ec4e6 75%, #3a5a78)", glow:"#d8ecff" } },
  { target:"eco", accept:[], cat:"Fenómeno", diff:4,
    hints:["Siempre tiene la última palabra.","Una ninfa griega quedó condenada a repetir lo que oía.","Grítale a una montaña y te contestará."],
    near:["sonido","voz","cueva","grito","montaña","onda","reflejo","música","silencio","radar","murciélago","valle","oído","radio"],
    body:{ name:"Fondo cósmico de microondas", type:"Radiación de fondo", dist:"En todas direcciones",
      fact:"Es el «eco» del Big Bang: luz liberada unos 380.000 años después del origen del universo. Se descubrió por casualidad en 1965, cuando dos ingenieros sospechaban que el ruido de su antena venía de excrementos de paloma.",
      pun:"El eco más antiguo que existe.",
      g:"radial-gradient(circle at 30% 30%, #ff7a59 0 10%, transparent 22%), radial-gradient(circle at 70% 60%, #4aa3ff 0 12%, transparent 25%), radial-gradient(circle at 55% 25%, #ffd166 0 8%, transparent 18%), radial-gradient(circle, #ff9a6e, #3a6fd8)", glow:"#ffa07a" } },
  { target:"calendario", accept:[], cat:"Invento", diff:5,
    hints:["Ordena lo que todavía no ha pasado.","El de los mayas cerró un ciclo en 2012… y no pasó nada.","Hojas que se arrancan, meses que se tachan."],
    near:["fecha","día","mes","año","semana","agenda","reloj","tiempo","luna","estación","sol","cumpleaños","historia","siglo"],
    body:{ name:"Sirio", type:"Estrella binaria", dist:"≈ 8,6 años luz",
      fact:"Es la estrella más brillante del cielo nocturno. En el antiguo Egipto, su reaparición al amanecer anunciaba la crecida del Nilo y marcaba el inicio del año.",
      pun:"La estrella que puso fecha al Nilo.",
      g:"radial-gradient(circle at 45% 45%, #ffffff, #dfefff 30%, #8fbfff 60%, #1a3a7a)", glow:"#b8dcff" } },
  { target:"memoria", accept:[], cat:"Concepto", diff:6,
    hints:["Guarda cosas que nunca podrás tocar.","Se pierde, se refresca y, a veces, se ejercita.","Lo contrario del olvido."],
    near:["recuerdo","cerebro","olvido","mente","historia","pasado","nostalgia","foto","diario","sueño","tiempo","archivo","ordenador","libro"],
    body:{ name:"Betelgeuse", type:"Supergigante roja", dist:"≈ 550 años luz",
      fact:"La luz que ves hoy salió de ella hace siglos: estás mirando un recuerdo de la estrella. Si explotara como supernova, podría verse incluso de día.",
      pun:"Lo que ves es lo que fue.",
      g:"radial-gradient(circle at 42% 40%, #ffd0a0, #ff7a3a 35%, #b8281a 65%, #3a0a05)", glow:"#ff5a2a" } },
  { target:"silencio", accept:[], cat:"Concepto", diff:7,
    hints:["Desaparece en cuanto lo nombras.","En el espacio no hay nada que lo rompa.","Dicen que es oro; la palabra, plata."],
    near:["ruido","sonido","paz","calma","vacío","noche","música","eco","voz","secreto","soledad","meditación","espacio","oído"],
    body:{ name:"Vacío de Boötes", type:"Supervacío cósmico", dist:"≈ 700 millones de años luz",
      fact:"Una región de unos 330 millones de años luz de diámetro casi sin galaxias: el «Gran Vacío». Se conocen apenas unas decenas de galaxias donde, por densidad media, debería haber miles.",
      pun:"El lugar más callado del universo conocido.",
      g:"radial-gradient(circle, #000 0 45%, #0d0a1f 60%, #1d1640 75%, #050310)", glow:"#3a2f7a" } },
];

window.LEVELS = [
  ["Polvo cósmico",0,"✨"],["Meteoroide",100,"☄️"],["Asteroide",300,"🪨"],["Luna",600,"🌙"],
  ["Planeta enano",1000,"🟤"],["Planeta",1500,"🌍"],["Gigante gaseoso",2200,"🪐"],["Enana marrón",3000,"🟠"],
  ["Estrella",4000,"⭐"],["Gigante roja",5500,"🔴"],["Estrella de neutrones",7500,"💫"],["Agujero negro",10000,"⚫"],["Cuásar",14000,"🌌"],
];
