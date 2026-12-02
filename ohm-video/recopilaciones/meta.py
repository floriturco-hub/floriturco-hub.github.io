# Datos de cada recopilación: tema (paneles), título de YouTube, texto de la miniatura (| = salto de línea),
# narración de la intro (voz Pablo, eleven_v4) y hashtags.
META = {
    "rec-cerebro": dict(
        tema="Tu cerebro te engaña",
        sobre="los trucos de tu cerebro",
        titulo="Tu cerebro te engaña: 24 ilusiones y misterios de tu mente explicados 🧠",
        miniatura="TU CEREBRO|TE ENGAÑA", acento="#F8C848",
        intro="¿Y si tu cerebro te estuviera engañando ahora mismo? Tienes un agujero en cada ojo y no lo notas. "
              "El viaje de vuelta parece más corto, aunque sea igual de largo. Y oyes tu nombre en medio de una fiesta llena de ruido. "
              "En este video vas a ver veinticuatro trucos que tu cabeza te hace todos los días. "
              "Quédate hasta el final: el último explica por qué la música te hace sentir tan bien. Empezamos.",
        hashtags="#Cerebro #Psicología #Neurociencia #Ilusiones #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-cuerpo": dict(
        tema="Misterios del cuerpo humano",
        titulo="20 misterios de tu cuerpo que nadie te explicó en la escuela 🫀",
        miniatura="MISTERIOS DE|TU CUERPO", acento="#E8414F",
        intro="¿Sabías que naciste con casi trescientos huesos? Tu corazón late toda la vida sin cansarse, "
              "te ruge la panza cuando tienes hambre y te pones rojo de vergüenza, algo que ningún otro animal hace. "
              "En este video vas a ver veinte misterios de tu propio cuerpo, explicados con ciencia. "
              "Y quédate hasta el final, porque el último es el más incómodo de todos. Empezamos.",
        hashtags="#CuerpoHumano #Biología #Salud #Anatomía #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-medicina": dict(
        tema="Ciencia en el hospital",
        titulo="Así funciona la medicina por dentro: 14 preguntas que siempre te hiciste 🩺",
        miniatura="ASÍ FUNCIONA|LA MEDICINA", acento="#08D8E8",
        intro="¿Cómo sabe una prueba de embarazo cuándo dibujar dos rayas? ¿Cómo mide tu oxígeno una pinza sin pincharte? "
              "¿Y por qué la anestesia del dentista quita el dolor, pero sigues sintiendo que te empujan? "
              "En este video vas a ver catorce secretos de la medicina, explicados paso a paso. "
              "Al final descubrirás si de verdad vale la pena pagar más por el ibuprofeno de marca. Empezamos.",
        hashtags="#Medicina #Salud #Hospital #Biología #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-cocina": dict(
        tema="La ciencia de tu cocina",
        titulo="La ciencia de tu cocina: 27 misterios que pasan frente a ti 🍳",
        miniatura="CIENCIA EN|TU COCINA", acento="#E8703C",
        intro="¿Por qué el ketchup no sale y de pronto cae todo de golpe? Tu cocina está llena de física y de química: "
              "el espagueti que se rompe en tres, las palomitas que nunca revientan, el queso que se estira y te da hambre. "
              "En este video vas a ver veintisiete misterios de la cocina, explicados con ciencia. "
              "Quédate hasta el final para saber por qué las bolsas de papas hacen tanto ruido. Empezamos.",
        hashtags="#Cocina #Química #Física #Comida #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-mitos": dict(
        tema="Mitos que te creíste",
        titulo="16 mitos que te creíste toda la vida (y lo que dice la ciencia) 🤯",
        miniatura="MITOS QUE|TE CREÍSTE", acento="#F8C848",
        intro="¿El botón de cerrar la puerta del ascensor de verdad funciona? Te enseñaron el mapa de sabores de la lengua, "
              "te dijeron que la zanahoria mejora la vista y que el vidrio es un líquido. "
              "En este video vas a ver dieciséis mitos que casi todos creímos alguna vez, y lo que de verdad dice la ciencia. "
              "Al final verás por qué los juegos de feria son casi imposibles de ganar. Empezamos.",
        hashtags="#Mitos #MitosYVerdades #Ciencia #Curiosidades #SabíasQue #Frecuencia0",
    ),
    "rec-espacio": dict(
        tema="Del espacio a la Tierra",
        sobre="el espacio y nuestro planeta",
        titulo="Del espacio a la Tierra: 18 preguntas sobre el universo y nuestro planeta 🌙",
        miniatura="DEL ESPACIO|A LA TIERRA", acento="#08D8E8",
        intro="¿Por qué la Luna se aleja de nosotros cada año? Los astronautas regresan más altos, "
              "las estrellas titilan pero los planetas no, y una nube puede pesar quinientas toneladas sin caerse. "
              "En este video vas a ver dieciocho preguntas sobre el espacio y nuestro planeta, explicadas con ciencia. "
              "Al final descubrirás cómo sacan oro invisible de una roca gris. Empezamos.",
        hashtags="#Espacio #Astronomía #Luna #Planeta #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-animales": dict(
        tema="Superpoderes de la naturaleza",
        titulo="13 superpoderes de animales y plantas que parecen imposibles 🦉",
        miniatura="SUPERPODERES|ANIMALES", acento="#F8C848",
        intro="¿Cómo hace un gato para caer siempre de pie? Un pájaro carpintero golpea un árbol a mil doscientos G sin dañarse el cerebro, "
              "un búho vuela en silencio absoluto y hay una planta que se desmaya cuando la tocas. "
              "En este video vas a ver trece superpoderes de la naturaleza, explicados con ciencia. "
              "Al final sabrás por qué las hojas se vuelven rojas en otoño. Empezamos.",
        hashtags="#Animales #Naturaleza #Biología #Plantas #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-transporte": dict(
        tema="Aviones, barcos y autos",
        titulo="Cómo funcionan aviones, barcos y autos: 23 secretos de ingeniería ✈️",
        miniatura="SECRETOS DE|INGENIERÍA", acento="#E8703C",
        intro="¿Cómo flota un barco de doscientas mil toneladas si una aguja de acero se hunde? ¿Cómo frena un avión gigante? "
              "¿Y cómo sabe tu cinturón que frenaste de golpe si no tiene sensores? "
              "En este video vas a ver veintitrés secretos de ingeniería de aviones, barcos y autos. "
              "Al final descubrirás qué es el agua sobreenfriada y por qué preocupa tanto en la aviación. Empezamos.",
        hashtags="#Ingeniería #Autos #Aviones #Mecánica #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-tecnologia": dict(
        tema="La tecnología de tu bolsillo",
        titulo="Lo que pasa dentro de tu celular y tus tarjetas: 22 inventos explicados 📱",
        miniatura="DENTRO DE|TU CELULAR", acento="#08D8E8",
        intro="¿Por qué suena clic la cámara de tu celular si no tiene piezas que se muevan? "
              "Tu teléfono reconoce tu huella en medio segundo, tu tarjeta paga sin batería y una app adivina una canción en un bar lleno de ruido. "
              "En este video vas a ver veintidós inventos que usas todos los días, explicados por dentro. "
              "Al final verás cómo funciona un reloj que no se atrasa ni un segundo en cien millones de años. Empezamos.",
        hashtags="#Tecnología #Celular #Electrónica #Inventos #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-maquinas": dict(
        tema="Máquinas y herramientas",
        titulo="19 máquinas y herramientas geniales explicadas por dentro 🔧",
        miniatura="MÁQUINAS|GENIALES", acento="#F8C848",
        intro="¿Cómo frena una sierra en cinco milisegundos al tocar un dedo? ¿Dónde se esconden los escalones de una escalera eléctrica? "
              "¿Y cómo sabe una cerradura que es tu llave y no otra? "
              "En este video vas a ver diecinueve máquinas y herramientas geniales, explicadas por dentro. "
              "Al final sabrás qué reloj es más preciso: el de cuarzo o el automático. Empezamos.",
        hashtags="#Herramientas #Máquinas #Mecánica #Inventos #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-casa": dict(
        tema="Los secretos de tu casa",
        titulo="17 objetos de tu casa que esconden ciencia increíble 🏠",
        miniatura="CIENCIA EN|TU CASA", acento="#E8703C",
        intro="¿Cómo sabe el tanque del inodoro cuándo dejar de llenarse si no tiene sensores? "
              "En tu casa hay química por todas partes: el pañal que absorbe litros, el cloro que en realidad no quita las manchas y la pluma que se borra con calor. "
              "En este video vas a ver diecisiete objetos cotidianos que esconden ciencia increíble. "
              "Al final verás cómo una máquina encuentra una sola papa podrida entre miles. Empezamos.",
        hashtags="#Hogar #Química #Inventos #VidaCotidiana #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-fisica": dict(
        tema="Física de todos los días",
        titulo="Física de todos los días: 22 fenómenos que ves sin darte cuenta 🌊",
        miniatura="FÍSICA DE|CADA DÍA", acento="#08D8E8",
        intro="¿Por qué una piedra plana rebota sobre el agua en lugar de hundirse? "
              "El hielo resbala aunque el vidrio sea igual de liso, el café se derrama entre el séptimo y el décimo paso y las burbujas siempre salen redondas. "
              "En este video vas a ver veintidós fenómenos de física que pasan frente a ti todos los días. "
              "Al final descubrirás por qué la Estatua de la Libertad es verde. Empezamos.",
        hashtags="#Física #Experimentos #Ciencia #Curiosidades #SabíasQue #Frecuencia0",
    ),
    "rec-luz-sonido": dict(
        tema="Luz, sonido y electricidad",
        titulo="Luz, sonido y electricidad: 18 fenómenos explicados de forma sencilla 💡",
        miniatura="LUZ, SONIDO,|ELECTRICIDAD", acento="#F8C848",
        fotos=["sirena-doppler", "efecto-larsen", "pajaro-cable", "torres-alta-tension", "helice-reves"],
        intro="¿Por qué en los videos las ruedas parecen girar al revés? "
              "La sirena cambia de tono al pasar, los micrófonos chillan junto a la bocina y los pájaros se paran en cables de alta tensión sin electrocutarse. "
              "En este video vas a ver dieciocho fenómenos de luz, sonido y electricidad, explicados de forma sencilla. "
              "Al final sabrás por qué casi todos los aerogeneradores tienen tres aspas. Empezamos.",
        hashtags="#Física #Electricidad #Óptica #Sonido #Ciencia #Curiosidades #Frecuencia0",
    ),
    "rec-detectives": dict(
        tema="Ciencia de detectives",
        titulo="Así detecta la ciencia lo invisible: sangre, billetes falsos y más 🔍",
        miniatura="CIENCIA DE|DETECTIVES", acento="#E8414F",
        fotos=["bala-firma@30", "bala-firma@5", "luminol-sangre@25"],
        intro="¿Cómo encuentran los detectives la sangre que alguien limpió? "
              "Cada pistola deja una firma en la bala, un perro sabe hacia dónde huyó alguien y una máquina distingue una moneda falsa en un instante. "
              "En este video vas a ver dieciséis formas en que la ciencia detecta lo invisible. "
              "Al final verás cómo un detector descubre un gas que no puedes ver ni oler. Empezamos.",
        hashtags="#CienciaForense #Detectives #Química #Seguridad #Ciencia #Curiosidades #Frecuencia0",
    ),
}

# Cierre común a todas (una sola narración)
OUTRO = ("¿Cuál te sorprendió más? Escríbelo en los comentarios. "
         "Y si te quedaste con ganas de más, aquí tienes otra recopilación. Nos vemos en la siguiente.")

# Títulos de capítulo para los Shorts sin título en drive/ ni en publicacion.md
TITULOS_MANUALES = {
    "tinnitus": "¿Por qué oyes un pitido cuando hay silencio?",
    "pedos-ciencia": "¿Por qué huelen los pedos si casi todo su gas no huele a nada?",
    "ibuprofeno-generico": "¿El ibuprofeno de marca funciona mejor que el genérico?",
    "microondas": "¿Cómo calienta el microondas la comida sin fuego?",
    "olla-presion": "¿Cómo hace la olla de presión que el agua hierva a más de 100 grados?",
    "regla-cinco": "¿Funciona de verdad la regla de los cinco segundos?",
    "espejo-mito": "¿El espejo invierte la izquierda y la derecha?",
    "regla-sincronia": "¿Se sincroniza la regla entre amigas que viven juntas?",
    "antena-nasa": "¿Por qué la NASA envió al espacio una antena diseñada por una computadora?",
    "tunel-tierra": "¿Qué pasaría si saltaras en un túnel que atraviesa la Tierra?",
    "bateria-descargada": "¿Cómo sabe una batería que está descargada?",
    "portatil-tienda": "¿Por qué las laptops de la tienda de Apple están medio cerradas?",
    "reloj-cuarzo": "¿Por qué un reloj de cuarzo barato es más preciso que un Rolex?",
    "rimel-bombeo": "¿Por qué bombear el cepillo del rímel lo seca?",
    "agua-cobro": "¿Quién cuenta cada litro de agua que sale de tu grifo?",
    "pajaro-cable": "¿Por qué los pájaros no se electrocutan en los cables de alta tensión?",
    "luz-instante": "¿Por qué la luz se enciende al instante al pulsar el interruptor?",
    "mi-video": "¿Qué es la ley de Ohm? Voltaje, corriente y resistencia",
}
