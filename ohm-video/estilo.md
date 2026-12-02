# estilo.md — guía de estilo extraída de `referencia.mp4`

Fuente analizada: `referencia.mp4` (TikTok @1volt1amp, "pinzas de arranque"), 576×1024, 30 fps, 150,1 s
(138,6 s de narración + 11,5 s de cierre). Fotogramas extraídos a 2 fps (300) + detección de cambio de plano
(`select='gt(scene,0.25)'`), audio transcrito con Whisper `small` (es). Todo lo de abajo está medido salvo lo
marcado con **[SUPOSICIÓN]**. Medidas en píxeles ya escaladas a nuestro lienzo 1080×1920 (factor ×1,875).

## 1. Formato
- Lienzo: 1080×1920, 30 fps.
- Tipo de pieza: explainer de animación 2D vectorial (flat), sin persona en cámara, sin metraje real.
- Una sola escena-mundo continua (dos coches en una calle de noche) que se recorre con la cámara.

## 2. Ritmo de cortes y cámara
- **Cortes duros: 2 en 138 s** (79,3 s y 100,5 s), ambos coinciden con un destello de explosión (flash blanco-amarillo de 1–2 fotogramas que tapa el corte).
- El "montaje" real son **movimientos de cámara continuos** dentro de la misma ilustración: 15 encuadres en 138 s → **1 cambio de encuadre cada ~9 s** (rango 4–20 s).
- Cada transición de encuadre = pan + zoom simultáneos de **~1,0 s (30 fotogramas)** con easing in-out [SUPOSICIÓN: cúbico/`Easing.inOut(Easing.cubic)`].
- Niveles de zoom usados: **plano general 1×**, **plano medio ~2,2×**, **detalle ~4×** (pinza/borne).
- Entre movimientos, la cámara nunca está 100 % quieta: deriva lenta de ~2–3 % de escala o ~20 px por cada 5 s [SUPOSICIÓN: Ken Burns lineal].
- El encuadre cambia en el **punto/pausa de la frase** (las pausas >0,4 s de la voz, ~cada 4 s), no a mitad de palabra.

## 3. Subtítulos
- **No hay subtítulos de la narración.** 0 palabras de la locución transcritas en pantalla.
- En su lugar hay **etiquetas-clave** (ver §4). Si se añaden subtítulos en nuestro vídeo, es una desviación consciente del estilo.

## 4. Textos en pantalla (etiquetas)
- **Fuente:** monoespaciada, peso bold/semibold [SUPOSICIÓN: JetBrains Mono / Fira Code; usar `JetBrains Mono` 700].
- **Tamaño:** altura de bloque de texto 27 px en 576 → **~50 px en 1080 → `font-size: 44px`**, `letter-spacing: 0`.
- **Fondo:** píldora `#080716` al ~85 % de opacidad, padding ≈ 10 px vertical / 18 px horizontal, `border-radius: 14px`. A veces sin píldora (texto blanco 70 % sobre fondo oscuro).
- **Longitud:** **2–4 palabras** ("La última pinza", "Metal del motor", "Como en los dibujos", "Todo esto es el negativo", "Siempre en la última", "Donde no hay gas").
- **Frecuencia:** ~1 etiqueta cada 6–10 s; duración en pantalla **2,5–7 s**.
- **Posición:** anclada al objeto que nombra (no posición fija). En planos generales cae a **~43 % de la altura** (y≈830 px); en detalle, pegada al objeto con línea-guía de 1 px.
- **Animación:** entrada fade + leve subida (~8 px) en **~0,4 s (12 f)**; salida fade **~0,4 s**. Sin rebote, sin escala, sin palabra a palabra.
- **Colores según significado (palabra/etiqueta destacada):**
  - Neutro/descriptivo: blanco `#E8E6F0` ("Metal del motor", "Como en los dibujos", "Abierto: no pasa nada").
  - Regla clave / idea a recordar: amarillo **`#F8C848`** ("La última pinza", "Siempre en la última", "Donde no hay gas").
  - Electricidad / circuito: cian **`#08D8E8`** ("Todo esto es el negativo", "Cerrado").
  - Polo positivo / palabra "Rojo": rojo `#E8414F` [SUPOSICIÓN en el tono exacto].
- **Listas** (pasos): checklist numerada con círculos de 26 px; los pasos inactivos al 25 % de opacidad y el activo al 100 %, se ilumina uno a uno sincronizado con la voz (~2 s por paso).
- **Datos:** tarjeta oscura redondeada (`#0B091D`, borde 1 px blanco 8 %) con número grande amarillo (≈ 64 px) que **cuenta de 0 a N en ~4 s** mientras se rellena una retícula de puntos; fuente citada en 18 px gris abajo ("EE. UU., un año (NHTSA, 1993-94)"). Iconos repetidos para proporciones ("7 de cada 10" = 10 ojos, 7 en amarillo).

## 5. B-roll / recursos visuales
- No hay b-roll de stock. Todo es ilustración propia:
  - **Lupa/callout circular** (radio ≈ 250 px, borde 3 px `#6A5A9A`) con línea fina al punto que amplía: se usa para mostrar el interior (celdas de la batería).
  - **Corriente** = trazo discontinuo cian `#08D8E8` (dash ~20 px / gap ~14 px) que avanza a lo largo del cable ("hormigas en marcha", ~120 px/s [SUPOSICIÓN]).
  - **Partículas:** chispas amarillo-naranja (30–60 segmentos que salen radialmente y caen con gravedad, 0,5–1 s), burbujas/gas como nube blanca difusa (blur ~20 px).
  - **Medidor** vertical (barra con umbral marcado "4 % · Arde") que se llena en ~1 s.
- Cada concepto de la narración tiene su representación visual en el mismo segundo en que se nombra.

## 6. Transiciones
- 0 transiciones tipo wipe/slide/zoom-blur. Solo: (a) movimiento de cámara de ~1 s, (b) fundidos de opacidad de elementos de 0,4 s, (c) 2 cortes disfrazados con flash.
- Elementos superpuestos (tarjetas, lupas, listas) entran con fade 0,4–0,5 s y salen con fade 0,4 s.

## 7. Color e iluminación
- Fondo: noche azul-violeta muy oscura, **`#0B091D`** (dominante), negros `#01000F`; ciudad de fondo en `#2A2350`–`#3A2F6A` con ventanas `#F8C848` al 60 %.
- Paleta de objetos saturada: morado `#582888`, verde azulado `#186878`, rojo cable `#E0303C`, cian `#08D8E8`, amarillo `#F8C848`.
- Luz: cono de farola cálido (`#FFF2C8` al ~8–12 % de opacidad, gradiente), halos de faros con blur, suelo mojado con reflejo especular al 30 %.
- Bajo contraste general (low-key), acentos de alto contraste solo en lo importante. Sin grano, sin LUT visible.

## 8. Sonido
- **Voz en off** masculina, castellano, tono cercano y explicativo. **173 palabras/min**. Frases de 2–5 s; 34 pausas >0,4 s (media 0,59 s).
- Estructura del guion: gancho con contradicción (0–12 s) → creencia lógica → por qué falla → mecanismo físico → consecuencia/datos → regla práctica → resumen en 1 frase (repite la etiqueta clave).
- **Música** de fondo continua, suave, de registro grave/tonal (visible en el espectro como bandas < 1 kHz): **voz ≈ −16 dB RMS, música en pausas ≈ −27/−31 dB → música ~12–15 dB por debajo de la voz**. [SUPOSICIÓN: lo-fi/ambient electrónico, sin percusión marcada].
- Loudness integrado **−14 LUFS**.
- SFX: chispazos sincronizados con las chispas visuales y un golpe en la explosión [SUPOSICIÓN: no aislables en el espectro por debajo de la voz].
- Cierre: 11,5 s de tarjeta de marca (sin voz) sobre fondo `#0B091D`.

## 9. Preferencias del usuario (correcciones aprobadas)
_(Se irán añadiendo aquí cuando me corrijas algo que te guste.)_

- **Sin subtítulos de narración: solo etiquetas-clave** (§4). Confirmado por el usuario.
- **Voz:** ElevenLabs, voz "Pablo – Amigable y Explicativa" (`6X3rSPfxjGvtcD9GxQcW`, castellano peninsular), modelo `eleven_v4`.
  - **Siempre `eleven_v4`, por su expresividad (indicación del usuario, 2026-11-05).** También cuando se use la API REST con la clave del usuario porque se agotaron los créditos del conector: `"model_id": "eleven_v4"`. Si v4 no está disponible, pregunta al usuario antes de usar otro modelo; no bajes a `eleven_v3` por tu cuenta. `silenciador` y `asiento-eyectable` se narraron con v3 por error y se dejan así.
- **Fondo sin cono de luz.** Se elimina la luz de farola de la referencia (§7): solo noche azul-violeta `#0B091D` con degradado radial y estrellas que titilan.
- **Música aprobada ("perfecta"):** instrumental ambient electrónico tranquilo, pads graves cálidos, bajo suave, arpegio pulsado sutil, sin batería marcada (ElevenLabs `eleven_music_v2_5`). Volumen **0,1 bajo la voz** (~20 dB por debajo), sube a **0,225 en el cierre** y se funde al final. Keyframes: `[0, 1.5, INICIO-0.3, INICIO+0.7, DUR-1.5, DUR] → [0, 0.1, 0.1, 0.225, 0.225, 0]`.
  - **Música 6 dB más baja (corrección del usuario tras el vídeo de los ojos rojos).** Antes era 0,2 bajo la voz y 0,45 en el cierre; −6 dB equivale a multiplicar por 0,5 en toda la pista. Aplica solo a los próximos vídeos: los ya grabados (hasta `OjosRojos` incluido) conservan 0,2/0,45 y no se re-renderizan.
- **Todo lo demás del vídeo de la ley de Ohm queda aprobado como plantilla:** etiquetas monoespaciadas en píldora, paleta (amarillo idea clave, cian electricidad, naranja calor), escenas que se encadenan con zoom de cámara, gráficas en tarjetas oscuras, voz acelerada ×1,1 (~180 palabras/min), destellos + "tic" en los choques, mezcla final a −14 LUFS.
- **Cierre de canal obligatorio (aprobado tal cual) — logo "Frecuencia Cero":** marco redondeado blanco con una onda dentro y el texto "Frecuencia Cero" (sans geométrica tipo Montserrat, blanco sobre negro). Animación: la onda sigue avanzando hacia la derecha, pierde amplitud hasta quedar en **línea recta (frecuencia cero)**; a la vez aparece el texto con una pequeña animación + **efecto de sonido**, y el narrador dice **"Frecuencia Cero"**.
  - **El texto "Frecuencia Cero" se enciende como una bombilla:** a los 63,55 s parpadea (0 → 85 % → 10 % → 95 % → 25 % → 100 % → 70 % → 100 % en 0,52 s) y queda encendido con un halo cálido `#FFF1C9` (dos desenfoques: 16 y 55 px en el lienzo del logo) que se asienta al 55 %. Timing: marco 0,8 s, onda se aplana en 1,5 s, SFX al empezar a aplanarse, texto+voz al terminar.
- **Cabeza de perfil: más real y detallada (corrección del vídeo de tinnitus).** La silueta de `src/tinnitus/Cabeza.tsx` se veía rara: frente plana, nariz y labios sin forma, mandíbula sin mentón. Para los próximos vídeos usar `CabezaPerfil` de `src/components/CabezaPerfil.tsx`: frente con arco, cejas, ojo almendrado con brillo, nariz con punta y aletas, labios separados, mentón, mandíbula, cuello, oreja con pliegues y pelo. Trazo `#8C88A8` de 8 px y relleno `#1A1636`. El vídeo de tinnitus ya grabado conserva la versión anterior y no se re-renderiza.
- **Título y descripción (plantilla aprobada por el usuario, ejemplo del túnel).**
  - **Título:** una pregunta que despierta curiosidad, en tono cercano, con 1-2 emojis al final. Ejemplo: «¿Qué pasaría si saltaras a un agujero que atraviesa toda la Tierra? 🌎🤯».
  - **Descripción**, en este orden:
    1. Gancho: «Imagina que…» o una situación personal, seguida de 2-3 preguntas retóricas y un emoji (😨).
    2. Dos o tres párrafos cortos que explican el mecanismo con palabras sencillas.
    3. El dato clave destacado (en el ejemplo, **42 minutos**), con el matiz necesario («en un modelo ideal…»).
    4. Una línea de remate con emoji («🌎 ¡La Tierra podría convertirse en un gigantesco péndulo!»).
    5. Línea de canal: «⚡ En **Frecuencia 0**, exploramos…» adaptada al tema.
    6. Hashtags (10-12), pensados para atraer público aunque no sean del tema exacto (indicación del usuario, 2026-12-02): siempre #Videojuegos #Gaming #Física #Ciencia, más otros de mucho tráfico (#DatoCurioso #SabíasQue #Curiosidades #ParaTi #Viral #Shorts), 1-2 del tema y #Frecuencia0 al final. El gancho retiene; los hashtags solo tienen que traer gente.
  - **Sin asteriscos** (`**`): el usuario prefiere la descripción sin negritas de markdown. Confirmado en el vídeo de la regla.
- **Flujo de publicación (obligatorio).** Al terminar cada vídeo:
  1. Proponer título y descripción con la plantilla anterior y **preguntar si los aprueba**.
  2. **Preguntar fecha y hora** de publicación.
  3. Programar con **Metricool** en **todas las redes y siempre en formato corto**: YouTube (Short), Facebook (Reel), Instagram (Reel) y TikTok.
  4. No publicar ni programar nada sin esa aprobación.
  - Datos de Metricool: marca «Frecuencia Cero», blogId `7808440`, zona horaria `America/Bogota`. Redes: Facebook, Instagram `frecuencia_cero0`, TikTok `frecuencia_zero_` y YouTube.
  - El vídeo se pasa como URL pública: el MP4 subido a la rama, en `https://raw.githubusercontent.com/floriturco-hub/floriturco-hub.github.io/<rama>/ohm-video/<archivo>.mp4`. Metricool lo copia a su almacenamiento al programar.
  - TikTok exige `tiktokData.title`: usar el título aprobado. YouTube va como `type: short`, Facebook e Instagram como `REEL`. La descripción va en `text`.
  - Guardar el estado de la publicación en `guion/<tema>/publicacion.md`.
- **Entrega en Google Drive.** Claude crea la subcarpeta y sube el TXT con el conector de Drive; el MP4 lo sube el usuario a mano. El escenario de Make «FrecuenciaCero» publica en las 4 redes el contenido de una subcarpeta y solo se ejecuta cuando el usuario pide publicar. Los pasos exactos están en `CLAUDE.md`, en la raíz del repo. Cada video va a la carpeta **FrecuenciaCero** de Drive (id `1GQM8y3XHjGsG35J5BAyWlHWJF4J3lYM4`), en una **subcarpeta con el nombre del video** (el mismo nombre que el MP4 del repo, p. ej. `cobre-verde`). Dentro van `<nombre>.mp4` y `<nombre>.txt`. Nada de `video_001`, `video_002`, etc.
  - Los videos publicados por Make terminan en `FrecuenciaCero/Publicados` (id `14sEl-T8PGei3jpmDlWfhlC-kq9_ML5Hk`); las subcarpetas nuevas van siempre en la raíz de FrecuenciaCero.
  - El `.txt` lleva el título y la descripción aprobados, con el formato `TITULO: …` / `DESCRIP: …`, y se sube como texto plano (sin convertir a Google Docs).
- **Gancho de choque en los primeros 2 segundos (corrección del usuario tras el video del espejo espía).** La primera frase debe ser corta (3-6 palabras), directa al espectador y alarmante o sorprendente, y captar toda su atención en 2 s o menos, antes de cualquier explicación. Ejemplo del usuario: «¡Te espían por tu espejo!». Después ya puede venir el planteamiento («Pon el dedo sobre un espejo…»).
  - Mal: «Pon el dedo sobre un espejo. Si la punta toca su reflejo…» (tarda demasiado en llegar al susto).
  - Bien: «¡Te espían por tu espejo!» → planteamiento → explicación.
  - Va en forma de exclamación o de afirmación tajante dirigida al espectador («tu», «te»). En pantalla, la etiqueta del gancho repite esa frase con letra grande desde el primer fotograma.
  - Aplica a los próximos videos; los ya hechos (hasta `espejo-espia` incluido) no se corrigen.
- **El gancho plantea la pregunta, no la responde (corrección del 2026-11-15).** El público no conoce la pregunta del tema: el gancho tiene que hacer que la piense. Primera frase: pregunta corta (3-6 palabras) sobre algo que el espectador ha visto («¿Por qué esta lava nunca para?», «¿Cómo sabe tu inodoro cuándo parar?»), no una respuesta ni una afirmación que ya la resuelva. Luego el bucle abierto y la explicación. La última frase repite la idea del gancho para que el video empalme en bucle.


## 10. Retención (desde el 2026-11-12, para todos los videos nuevos)

El usuario pidió subir la retención: la gente no ve los videos completos. Reglas:
- **Duración 30-40 s de narración** (guion de 90-115 palabras, voz ~185 ppm). Nada de 55-60 s.
- **Gancho (≤2 s) + bucle abierto** en la segunda frase: una promesa que se cumple al final («…y el último dato es el que nadie sabe», «al final verás por qué…»).
- **Cambio visual cada 2-3 s** (zoom, corte, destello, elemento nuevo). Ningún plano quieto más de 3 s.
- **Final que enlaza con el inicio**: la última frase debe poder empalmar con la primera para que el video se repita solo.
- **Subtítulos palabra a palabra** (se deja atrás la regla de §9 «sin subtítulos»): `palabras={palabrasDe(narracion)}` en `<Short>`, con `import narracion from "../../guion/<tema>/narracion.json"`. Van en la franja superior (y 230-330): las escenas nuevas no ponen nada en esa franja.
- **Sin logo (corrección del usuario, 2026-11-12):** el video termina al acabar la narración y empalma con el inicio. Usa `cola={SIN_LOGO}` y `duracionShort(T.fin, SIN_LOGO)`: no hay logo ni voz «Frecuencia Cero», la primera escena entra sin fundido, la última sale sin fundido y la música va a volumen constante. Diseña la última escena para que se parezca a la primera (bucle visual) y que la última frase empalme con la primera. Aparece además la barra de progreso amarilla arriba. (`COLA_CORTA` queda solo para `luminol-sangre`.)
- Los videos ya hechos no se re-renderizan.

## 11. Calidad alta (desde el 2026-11-30, para todos los videos nuevos)

El usuario pidió videos más bonitos y detallados, con más efectos, sin gastar más créditos (los efectos son código: no tocan ElevenLabs). Primer video: `auroras-mexico` (`src/aurora/`).
- **En la composición:** `<Short calidad="alta" …>`. Pone fondo con nebulosas que derivan y estrellas en 3 capas con destellos, polvo de luz en primer plano, viñeta, grano de película y desenfoque de movimiento en las transiciones (`src/components/Efectos.tsx`). Sin `calidad` todo queda como antes.
- **En las escenas** (`import { … } from "../components/Efectos"`):
  - Fuentes de luz (sol, láser, pantalla, chispa) con `filter="url(#brillo)"` o `url(#brillo-fuerte)`; halos y nubes con `url(#neblina)`.
  - Explosiones e impactos: `Particulas` + `Onda` + `Destello` + `sacudida()` en el `Lienzo` (`dx`/`dy`) + `Flash` del color del momento.
  - Objetos luminosos grandes con `Rayos` girando detrás.
  - Esferas y volúmenes con degradado radial (luz arriba a la izquierda), atmósfera o borde con brillo, y textura animada (granulado, nubes, continentes).
  - Flujos (corriente, partículas, viento) como muchas partículas con estela, no como una sola flecha.
  - Lo que se repite en bucle hace un número entero de ciclos por video para que empalme.
- Sigue vigente todo lo demás (paleta, etiquetas, subtítulos en y 230-330, etiquetas en y 1560 y nada debajo de y 1510 mientras se ven, gancho, bucle).
- Render: ~3-4 veces más lento que un Short normal (filtros de desenfoque). La hoja de contacto en baja resolución (`--scale=0.25`) sigue sirviendo para revisar.

