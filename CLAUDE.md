# Frecuencia Cero — instrucciones para Claude

Canal de Shorts de ciencia (TikTok, YouTube Shorts, Reels). Proyecto Remotion en `ohm-video/`.

**Antes de cualquier video, lee `ohm-video/estilo.md`.** Ahí están el estilo aprobado, la voz, la música, la plantilla de título y descripción y el flujo de publicación.

**Voz:** ElevenLabs, voz Pablo, **siempre con el modelo `eleven_v4`** por su expresividad, también si hay que usar la API REST con la clave del usuario. No uses `eleven_v3` ni otro modelo sin preguntar. Detalles en `estilo.md`.

**Retención:** guiones de 30-40 s, bucle abierto, subtítulos y **sin logo final** (`cola={SIN_LOGO}`: el video acaba y empalma con el inicio en bucle); ver `estilo.md`, §10.

**Calidad alta (desde el 2026-11-30):** los videos nuevos van con `<Short calidad="alta">` y los efectos de `src/components/Efectos.tsx` (brillo, partículas, ondas, rayos, destellos, sacudida); ver `estilo.md`, §11. No gasta más créditos; el render tarda ~5 min.

**Hashtags (desde el 2026-12-02):** que atraigan público aunque no sean del tema: siempre #Videojuegos #Gaming #Física #Ciencia, más otros de mucho tráfico (#DatoCurioso #SabíasQue #Curiosidades #ParaTi #Viral #Shorts), 1-2 del tema y #Frecuencia0. Ver `estilo.md`, plantilla de descripción.

**Gancho:** la primera frase del guion es un golpe de 3-6 palabras que capte toda la atención en 2 s o menos. Desde el 2026-11-15 es una **pregunta que hace pensar al espectador en el tema** (no sabe cuál es la pregunta inicial), no la respuesta: p. ej. «¿Por qué esta lava nunca para?». Detalles en `estilo.md`, §9.

## Entrega en Google Drive (obligatorio al terminar cada video)

Desde el 2026-11-30 el MP4 y el TXT los sube la GitHub Action **«Subir videos a Drive»** (`.github/workflows/subir-drive.yml` + `scripts/subir_drive.py`, OAuth del usuario con los secretos `GDRIVE_CLIENT_ID`, `GDRIVE_CLIENT_SECRET` y `GDRIVE_REFRESH_TOKEN` ya configurados). No gasta datos de Make.
1. Haz commit y push de `ohm-video/<nombre>.mp4` y `ohm-video/drive/<nombre>.txt`. Formato del TXT:
   ```
   TITULO: <título aprobado>
   DESCRIP:
   <descripción aprobada, sin asteriscos, con hashtags>
   ```
2. Lanza la Action con `mcp__github__actions_run_trigger`: `method: run_workflow`, `workflow_id: subir-drive.yml`, `ref: <rama de trabajo>`, `inputs: {"nombres": "<nombre> [otro-nombre ...]"}`. Crea la subcarpeta `FrecuenciaCero/<nombre>` si no existe y sube (o reemplaza) el MP4 y el TXT. No crees antes la carpeta con el conector: saldría duplicada.
3. Comprueba en el log del job (`get_job_logs`) que aparecen las líneas `subido <nombre>.mp4` y `subido <nombre>.txt`, y en Drive que están en la subcarpeta. Si falla, avisa al usuario. Como respaldo, crea la subcarpeta y sube solo el TXT con el conector de Drive (`create_file`, `contentMimeType: text/plain`, `disableConversionToGoogleType: true`), y el usuario sube el MP4 a mano.
- Envíale también el MP4 al usuario.
- Solo los Shorts verticales; los lo-fi de `ohm-video/lofi/` no van a FrecuenciaCero.

## Publicar con Make (solo cuando el usuario lo pida)

El escenario **«FrecuenciaCero»** (id `6864241`) publica el MP4 y el TXT de **una** subcarpeta en YouTube (Short), Instagram (Reel), Facebook (Reel) y TikTok (vía Late), al momento.
- Ejecútalo **solo si el usuario pide publicar ese video** y con el título y la descripción ya aprobados.
- `scenarios_activate` → `scenarios_run` con `responsive: true` y `data: {"folder_id": "<id de la subcarpeta del video>"}` → `scenarios_deactivate`.
- Pasa siempre `folder_id`. Si va vacío, el escenario toma la subcarpeta creada más recientemente en FrecuenciaCero.
- Si en la subcarpeta falta el MP4 o el TXT, no publica nada y avisa por correo.
- Cuesta unas 15 operaciones de Make por video.

**Carpeta «Publicados»** (id `14sEl-T8PGei3jpmDlWfhlC-kq9_ML5Hk`, dentro de FrecuenciaCero):
- Al terminar de publicar, el escenario mueve la subcarpeta del video a `FrecuenciaCero/Publicados` (módulo «Mover subcarpeta a Publicados»). Si el movimiento falla, llega un correo a floriturco@gmail.com para moverla a mano.
- La búsqueda de «subcarpeta más reciente» excluye «Publicados». Sin `folder_id`, el escenario toma la subcarpeta más reciente que siga en FrecuenciaCero, o sea, una aún no publicada. Un video ya publicado no se vuelve a publicar.
- Para volver a publicar un video a propósito, pasa su `folder_id` explícito o devuelve su carpeta a FrecuenciaCero.
- No crees subcarpetas de videos dentro de «Publicados». Las nuevas van siempre en FrecuenciaCero (id `1GQM8y3XHjGsG35J5BAyWlHWJF4J3lYM4`).

**Si Make falla (2026-12-01: la conexión «Flori's Gmail connection» caducó, `invalid_grant`; el usuario tiene que reautorizarla en Make):** publica con Metricool (`createScheduledPost`, marca `7808440`): `media` = URL raw del MP4 en la rama (`https://raw.githubusercontent.com/floriturco-hub/floriturco-hub.github.io/<rama>/ohm-video/<nombre>.mp4`), YouTube `type: short`, Instagram y Facebook `REEL`, TikTok con `tiktokData.title`. Cuando `getScheduledPosts` diga `PUBLISHED`, mueve la carpeta a Publicados con la Action «Subir videos a Drive» y `accion: publicados` (el conector de Drive no puede mover carpetas que creó la Action).

**Errores por red:** YouTube, Instagram, Facebook y TikTok tienen cada uno su manejador de errores (correo + Resume).
- Si una red falla, llega un correo y el escenario sigue con las demás. La ejecución no termina en error, así que Make no la repite. Así se evitan duplicados como los del 2026-11-03: el video de los dedos arrugados se publicó dos veces porque Facebook falló, Make relanzó la ejecución y YouTube e Instagram se repitieron.
- Si llega un correo de error de Facebook, revisa la página antes de volver a subir: a veces el Reel sí se publicó.
- Si falla el borrado en Cloudinary, se ignora.

**Programar a una hora:** `scenarios_update` con `scheduling: {"type": "once", "date": "<ISO en UTC>"}`. Publica la subcarpeta más reciente de FrecuenciaCero, que debe ser la del video. Tras la ejecución:
1. Comprueba con `executions_list` que hubo **una sola** ejecución.
2. Devuelve el escenario a `on-demand` y desactívalo.

**Estado actual (2026-11-03):**
- `dedos-arrugados` ya está en Publicados.
- `cobre-verde`, `bunuelos-giran`, `tira-bimetalica`, `tarjeta-contactless`, `amnesia-infantil`, `espejo-espia`, `mimosa-pudica`, `carpintero-g`, `lata-autocalentable`, `gripe-sabor`, `peta-zetas`, `cinturon-bloqueo`, `arenas-movedizas`, `alcoholimetro`, `silenciador`, `asiento-eyectable`, `oro-invisible`, `memoria-inmune`, `oidos-tapados`, `detector-humo`, `moneda-falsa`, `candado-combinacion`, `plumon-billete`, `rayos-maleta`, `lentes-3d`, `antitranspirante`, `pluma-borrable`, `encendedor-piezo`, `presion-llanta`, `tronar-dedos`, `pilas-rebote`, `jet-florida`, `radio-lofi`, `musculos-espacio`, `lluvia-cerebro`, `comida-tibia`, `como-imprime`, `luminol-sangre`, `bala-firma`, `edad-fosil`, `carbon-activado`, `perro-rastreador`, `cajero-billetes`, `ticket-termico`, `cafe-sueno`, `chile-agua`, `apendice-bunker`, `cilantro-jabon`, `anestesia-dentista`, `reloj-atomico`, `perla-ostra`, `veneno-sangre`, `mosquito-elige`, `lentes-polarizados`, `lampara-lava`, `factura-gratis`, `plataforma-huracan`, `espejo-empanado`, `tanque-inodoro`, `hielo-resbala`, `fibra-carbono`, `huella-celular`, `humo-refresco`, `escalera-electrica`, `mosca-reflejos`, `chip-tarjeta`, `cara-luna`, `prueba-embarazo`, `anillos-tinta`, `tarjeta-sim`, `lentes-agujeritos`, `lentes-transitions`, `retrovisor-auto`, `convertidor-catalitico`, `barco-flota`, `helicoptero-vuela`, `frotar-golpe`, `guitarra-acustica`, `planta-trepadora`, `caminar-circulos`, `memoria-usb`, `bateria-lenta`, `lata-aire`, `metal-memoria`, `torquimetro`, `limpiaparabrisas`, `cortaunas`, `celular-vibra`, `termometro-infrarrojo`, `pistola-silicona`, `dialisis`, `oximetro`, `sirena-doppler`, `lata-agitada`, `encendedor-plasma`, `vision-nocturna`, `pluma-fuente`, `zoom-periscopio`, `panza-ruge`, `torres-alta-tension`, `espejismo-carretera`, `buho-silencio`, `puerta-sensor`, `cloro-manchas`, `sifon`, `pantalla-oreja`, `luna-alejandose`, `frenos-carbono`, `chocolate-cristales`, `sierra-sawstop`, `agua-oido`, `peaje-rfid`, `carbon-sin-llama`, `golpe-barbilla`, `alcantarilla-redonda`, `holograma-billete`, `jugo-naranja`, `taximetro`, `iman-martillo`, `camaleon-ojos`, `cuchara-olla`, `llorar-nariz`, `motor-pasos`, `helice-reves`, `cronostasis`, `leche-uht`, `tren-maglev`, `corte-papel`, `cierrapuertas`, `asteroide-papa`, `cabeza-explosiva`, `rotomartillo`, `detector-monoxido`, `dardo-nerf`, `sudor-nervios`, `nivel-burbuja`, `efecto-larsen`, `flamenco-rosa`, `reversores-empuje`, `espagueti-tres`, `fosfenos`, `aceite-olas`, `ropa-enfria`, `estrella-fugaz`, `juegos-feria`, `carga-inalambrica`, `queso-derretido`, `bolsa-papas`, `frenos-abs`, `motor-diesel`, `viaje-vuelta`, `busca-polos`, `sal-osmosis`, `ampollas`, `winglets`, `estornudo-ojos`, `aguacate-cafe`, `lector-qr`, `mareo-auto`, `panal-absorbe`, `sierra-yeso`, `cafe-derrama`, `estufa-termopar`, `efecto-coctel`, `chorro-gotas`, `dolor-espejo`, `botella-picada`, `visor-nocturno`, `amortiguador`, `llave-stilson`, `llave-cerradura`, `piedra-rebota`, `control-remoto`, `cama-clavos`, `miembro-fantasma`, `botella-soplado`, `gato-cae`, `camara-clic`, `pan-duro`, `radar-policia`, `saciedad-semantica`, `puente-colgante`, `calentador-manos`, `tipo-sangre`, `bumeran`, `disco-duro`, `tenedor-microondas`, `bolsa-cuello`, `pie-seis`, `clasificadora-papas`, `agua-azul`, `reflejo-rodilla`, `fluxometro`, `cinta-metrica`, `agua-tibia`, `formula-humano`, `tiburon-groenlandia`, `botox-veneno`, `congelador-lleno`, `mandarina-gajos`, `papel-aceite`, `tres-aspas`, `cuchillo-ceramica`, `huesos-bebe`, `maquina-coser`, `cafe-bano`, `frenos-aire`, `shazam-cancion`, `nube-pesa`, `corazon-cansa`, `turbo-auto`, `huellas-gemelos`, `reloj-automatico`, `huevo-cocido`, `estrellas-titilan`, `hielo-transparente`, `vidrio-liquido`, `olor-recuerdo`, `fruta-madura`, `rubor-humano`, `puente-congela`, `astronauta-crece`, `termostato-cera`, `palomitas-viejitas`, `lactosa-adultos`, `hielo-flota`, `reflejo-inmersion`, `monedas-copa`, `desierto-noche`, `hojas-otono`, `columnas-basalto`, `burbujas-redondas`, `olla-seguros`, `vela-espacio`, `agua-blanca`, `boton-ascensor`, `huevos-nevera`, `modo-avion`, `zanahoria-vista`, `sin-traje`, `papel-42`, `ketchup-sale`, `punto-ciego`, `arrocera`, `alerta-sismica`, `coca-mcdonalds`, `wasabi-falso`, `inodoro-aerosol`, `coriolis-ecuador`, `bala-aire`, `basura-sol`, `huevo-gira`, `hojas-te`, `tortilla-cal`, `ciclo-nasal`, `puerta-olvido`, `maps-trafico`, `tomate-avion`, `piedras-navegantes`, `estaciones-colombia`, `rana-cristal`, `moneda-51`, `wombat-cubos`, `vacas-cebra` y `fuego-azul` siguen en FrecuenciaCero sin publicar (desde `luminol-sangre` hasta `vela-espacio`, el MP4 lo subió el usuario a mano; desde `agua-blanca`, lo sube la Action). `fuego-azul` es ahora la más reciente: es la que tomaría el escenario si se ejecuta sin `folder_id`. Los 20 videos del 2026-12-02 (de `coca-mcdonalds` a `fuego-azul`) **los publica el usuario a mano**: no los programes ni los publiques. `auroras-mexico` y `catatumbo` se publicaron el 2026-12-01 con Metricool en las 4 redes y sus carpetas están en Publicados.
- Plantilla común para videos nuevos: `src/components/Short.tsx` (`Short`, `Lienzo`, `Texto`, `aparece`…); cada video solo define `Escenas.tsx` (con `T`) y una composición corta. Ejemplos: `src/oro`, `src/moneda`.
- API REST de ElevenLabs (clave del usuario): máximo 3 peticiones a la vez; si no, devuelve 429.
- Claves de ElevenLabs del usuario: `…1be951`, `…013744` y `…a77513`, cada una con su propio saldo. **Ojo:** si el entorno de la nube tiene guardado un secreto de red para `api.elevenlabs.io` (cabecera `xi-api-key`), el proxy lo pone en **todas** las peticiones y sustituye la clave que mandes (una clave inválida devuelve 200). El 2026-11-17 el usuario borró ese secreto: ahora se usa la clave que mandes en la cabecera (desde esa fecha, `…013744`). **Nunca escribas los valores en el repo ni en commits**: si no están en la conversación, pídeselos al usuario. Antes de generar, mira el saldo con `GET https://api.elevenlabs.io/v1/user/subscription` (cabecera `xi-api-key`; `character_limit - character_count`). Un Short de narración gasta unos 900 créditos; una pista de música de 130 s, unos 1.700. Con el plan Starter, `output_format=mp3_44100_192` da 403: usa `mp3_44100_128`. `eleven_v4` ignora `voice_settings.speed`: genera a velocidad normal y aplica `atempo=1.1` con ffmpeg al pasar a WAV.
- En FrecuenciaCero hay además videos hechos en otras sesiones que no están en este repo ni en la lista de arriba (p. ej. `rompehielos`, `ferrofluido`, `helio-voz`, `torre-pisa`, `canal-panama`, `gato-hidraulico`, `cerradura-hotel`, `auto-tune`, `superpegamento`, `cinta-adhesiva`…). **Antes de elegir temas, busca en Drive** para no repetir: usa `title contains '<palabra>'` **sin** filtro `in ancestors` (ese filtro no encuentra todo: p. ej. `grillo-termometro.mp4` está suelto dentro de Publicados, sin subcarpeta) y prueba varias palabras del tema. Ya hechos fuera del repo, entre otros: `grillo-termometro`.
- **Banco de ideas vigente:** `ohm-video/ideas/banco-vol7.md` (280 ideas sin repetir al 2026-11-30, con análisis de retención de YouTube de noviembre y las 30 prioritarias; las hechas llevan ✅: al hacer una idea, márcala con ✅ en el MD). Guarda los bancos en el repo: los archivos subidos a la conversación se pierden cuando el contenedor se reinicia. Al usar una idea, quítala del banco o márcala como hecha.
- Antes de crear carpetas nuevas en `guion/`, `src/` o `public/audio/`, comprueba que el nombre no exista ya (p. ej. `cafe` y `espejo` son de videos anteriores): si existe, usa otro.
- Whisper: transcribe de uno en uno; cuatro en paralelo se atascan y no terminan. No le pases `--initial_prompt` con el guion: se salta segmentos. No juntes Whisper con un render: el contenedor se queda sin memoria y se reinicia.
- Antes de subir un MP4 recién re-renderizado con Make, comprueba que la URL raw ya sirve el tamaño nuevo (`content-length`): la caché de GitHub tarda unos minutos.

## Campañas de marca (contenido pagado)

- No van a FrecuenciaCero (Make las publicaría sin aprobación ni etiqueta de contenido pagado). Van en la carpeta de Drive **«Campañas»** (id `17mfwszeIc9gg2lhI1bwk1cenPQOyawL2`, en Mi unidad), una subcarpeta por video con su TXT; el MP4 lo sube el usuario a mano (el conector no admite archivos de más de ~3 MB).
- TXT en `ohm-video/campanas/<nombre>.txt`. Respeta al pie de la letra el brief (palabras, colores y marcas prohibidas, hashtags y cuentas obligatorias).
- Hechas: `tigo-velocidad` (fondo `fondo="azul"`, sin morado ni rojo; falta el hashtag oficial de Tigo: `#HASHTAG_OFICIAL_TIGO` en el TXT) y `coffee-delight` (empaque ilustrado; #CoffeeDelightLover, @mi_colombina).

## Recopilaciones largas 16:9 (no son Shorts)

- Para sumar horas de formato largo. 14 recopilaciones temáticas (2026-11-30) con los 269 Shorts del repo, cada Short en una sola: `ohm-video/recopilaciones/<id>.mp4`, `<id>.txt` (TITULO/DESCRIP con capítulos) y `<id>-miniatura.jpg`.
- Agrupación en `recopilaciones/grupos.py`; tema, título, texto de miniatura (`|` = salto de línea), narración de la intro y hashtags en `meta.py`; títulos de capítulo en `titulos.json`; recorte del logo final de los Shorts antiguos en `recortes.json`.
- Montaje: `python3 recopilaciones/armar.py <paso> [ids]` (pasos: paneles, capitulos, tts, outro, intro, unir, miniatura, txt). `tts` lee la clave de ElevenLabs del archivo de `ELEVEN_KEY_FILE`, nunca del repo. Código Remotion en `src/recopilacion/` (`RecPaneles`, `RecIntro`, `RecOutro`, `RecMiniatura`).
- Formato: intro narrada (~22 s), el Short vertical en el centro con paneles (capítulo, título, progreso, «siguiente») y cierre de ~13 s para la pantalla final de YouTube. Todos los segmentos van con los mismos parámetros de x264 (GOP 300) y se unen sin recodificar; ~560 kbps, así que hasta ~25 min caben en el límite de 100 MB de GitHub.
- Fuera: campañas pagadas, lo-fi y `pina-mito` y `pie-mito` (temas sexuales que limitan los anuncios).
- No van a la carpeta FrecuenciaCero de Drive (Make los publicaría como Shorts). Van a la carpeta **«Recopilaciones»** (id `1SRE9JXThQZ6oYB31jQsQ8HMLqAlDFbS9`, en Mi unidad, hermana de FrecuenciaCero), una subcarpeta por recopilación con MP4, miniatura y TXT: la misma Action «Subir videos a Drive» con los nombres `rec-*` (la crea si no existe). Las 14 se subieron el 2026-11-30.
- La música de los capítulos va a 0,4 (~15 dB por debajo de la voz): el usuario la notaba fuerte solo en las recopilaciones; en los Shorts se queda como está. El audio de cada Short se renderiza aparte con `node recopilaciones/audio_shorts.mjs 0.4` (tras `npx remotion bundle --out-dir=out/bundle`), que pasa `volumenMusica` como prop de entrada (`VOLUMEN_MUSICA` en `Short.tsx` y en los 42 videos antiguos, 1 por defecto).
- Calendario de publicación (lun/mié/vie a las 16:00 de Bogotá, del 2 dic 2026 al 6 ene 2027) en `recopilaciones/calendario.md`. **Programadas el 2026-12-01 en Metricool** (solo YouTube `type: video` y Facebook `POST`, con `videoThumbnailUrl` = la miniatura en raw de GitHub). Sus carpetas de Drive ya están en `Recopilaciones/Publicados`.

## Videos lo-fi horizontales (no son Shorts)

- 1920×1080, en bucle perfecto, para dormir/estudiar. Código en `ohm-video/src/lofi/` (base común en `Base.tsx`) y `src/lluvia/`; MP4 en `ohm-video/lofi/` y `ohm-video/lluvia-lofi.mp4`.
- Regla del bucle: todo movimiento hace un número entero de ciclos por bucle; las capas que se envuelven (nubes) se dibujan en 4 copias (−W, 0, W, 2W) para que no aparezcan de golpe en el borde.
- Audio: música de ElevenLabs (`/v1/music`, `music_v1`, ~130 s) + ambiente en bucle (`/v1/sound-generation` con `loop: true`). La duración del bucle es un número entero de compases (tempo con librosa) con fundido cruzado de 2 compases; volumen −18 LUFS.
- No se suben a la carpeta FrecuenciaCero de Drive: el escenario de publicación los tomaría como Short. Si el usuario los quiere en Drive, van en una carpeta aparte.
- `space-station` (2026-11-30, calidad alta): estudiante con gorro flotando ante una cúpula con la Tierra de noche (ciudades, rayos en las nubes, aurora, amanecer orbital). Código en `src/lofi/EscenasEspacio.tsx` (`LofiEspacio`, 2925 fotogramas, y la miniatura `LofiEspacioMiniatura`); MP4, miniatura y TXT en `ohm-video/lofi/space-station*`. Música de ElevenLabs guardada en `lofi/audio/space-station-musica.mp3` (110 s, ~1.375 créditos: ~12,5 créditos/s); bucle de 30 compases (97,5 s, 73,8 BPM) con fundido cruzado de 2 compases. El zumbido de la nave se sintetiza con ffmpeg (ruido marrón + rosa filtrados + hum de 57 Hz), sin gastar créditos.

## Prohibido en Make

- No ejecutes «FrecuenciaCero» si el usuario no lo pidió, ni crees escenarios nuevos (el plan gratuito permite 2 y ya están los dos).
- No numeres los archivos (`video_001`, etc.): usa el nombre del video.
