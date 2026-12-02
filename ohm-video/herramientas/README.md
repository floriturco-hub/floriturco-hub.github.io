# Herramientas del flujo de Shorts

Scripts usados para los lotes de 40 y de 100 videos del 2026-12-02. Se ejecutan desde `ohm-video/`.

**Flujo recomendado (desde el lote de 100):** `tts2.sh` hace la narración y las marcas de tiempo en una sola llamada a ElevenLabs (`/with-timestamps`), así que no hace falta Whisper ni corregir palabras: las palabras salen exactas del guion. Mismo coste en créditos que `tts.sh`. Whisper queda como alternativa.

| Paso | Comando | Qué hace |
|---|---|---|
| Narración | `bash herramientas/tts.sh <carpeta>` | `guion/<carpeta>/guion.txt` → ElevenLabs (`eleven_v4`, voz Pablo) → `atempo=1.1` → `public/audio/<carpeta>/narracion.wav`. La clave la pone el proxy si el entorno tiene el secreto de red de `api.elevenlabs.io`; si no, `ELEVEN_KEY_FILE=<archivo>` (nunca en el repo). |
| Narración + tiempos (recomendado) | `bash herramientas/tts2.sh <carpeta>` | Como `tts.sh`, pero además escribe `guion/<carpeta>/narracion.json` desde el alineamiento de ElevenLabs (`al2json.py`, tiempos ÷ 1,1 por el `atempo`). Sustituye los tres pasos siguientes. Máximo 3 a la vez. |
| Whisper (alternativa) | `whisper public/audio/<c>/narracion.wav --model small --language es --word_timestamps True --output_format json --output_dir guion/<c> --fp16 False` | De uno en uno y nunca a la vez que un render. |
| Revisar la transcripción | `python3 herramientas/difw.py <c>` y `python3 herramientas/acentos.py <c>` | Diferencias con el guion (palabras y tildes). |
| Corregir palabras | `python3 herramientas/fixw.py guion/<c>/narracion.json '{"índice":"palabra"}' 'a-b=fusionada'` | Índices de la lista original de Whisper (`words.py`). |
| Tiempos | `python3 herramientas/tfill.py <c>` | Rellena `T` en `src/<c>/Escenas.tsx` buscando, en orden, la palabra del comentario de cada clave. |
| Composición | `python3 herramientas/comp.py '<json>'` | Crea `src/<c>/<Comp>.tsx` (escenas detectadas por el primer `T.clave` del `zoom` de cada escena) y la registra en `src/Root.tsx`. |
| Hoja de contacto | `bash herramientas/hoja.sh <Comp> <c>` | 16 fotogramas en `/tmp/hojas/h_<c>/hoja.png`. |
| Render | `bash herramientas/render.sh <Comp> <nombre-mp4>` | MP4 final a −14 LUFS en `ohm-video/<nombre-mp4>.mp4`. |

Reglas de las escenas: contenido entre y 560 y 1510 mientras hay etiqueta (y 1560); el bucle abierto va en y 470; la primera escena empieza en 0 y la última vuelve al `Inicio` del gancho.
