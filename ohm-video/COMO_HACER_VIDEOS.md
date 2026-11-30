# Cómo hacer un Short de Frecuencia Cero

Guía paso a paso para producir un video vertical (1080×1920, 30 fps) con el proyecto Remotion de `ohm-video/`. El estilo completo está en `estilo.md`; aquí va el flujo práctico. No incluye la entrega en Drive ni la publicación.

---

## 1. Elegir el tema

- Un mecanismo cotidiano o sorprendente que se pueda explicar en 30-40 s («cómo funciona por dentro algo que parece magia»).
- **No repetir.** Antes de escribir:
  - Busca en Drive con `title contains '<palabra>'` **sin** filtro `in ancestors` (ese filtro no encuentra todo; hay MP4 sueltos en Publicados). Prueba varias palabras del tema.
  - Busca en el repo: `ls ohm-video/guion`, `ls ohm-video/*.mp4` y `grep -ril "<palabra>" ohm-video/guion/*/guion.txt`.
- Elige dos nombres que no existan todavía:
  - **carpeta** (sin guiones, p. ej. `aguablanca`), que se usa en `guion/`, `src/` y `public/audio/`;
  - **nombre del MP4** (con guiones, p. ej. `agua-blanca`).

## 2. Escribir el guion (`guion/<carpeta>/guion.txt`)

Reglas de retención:
- **Duración:** 30-40 s de narración, unas **120-128 palabras** (con la voz a ×1,1 da unos 37-39 s).
- **Primera frase = gancho:** una **pregunta de 3-6 palabras** sobre algo que el espectador ha visto, que le haga pensar en el tema sin responderlo. Ejemplo: «¿Por qué esta agua sale blanca?».
- **Segunda frase:** plantea la situación y abre un **bucle**: «Al final verás…». La promesa se cumple al final.
- **Cuerpo:** mecanismo paso a paso, en frases de 2-5 s. Un dato o consecuencia sorprendente y una regla práctica o prueba casera.
- **Última frase:** repite el gancho como afirmación («Por eso esta agua sale blanca.») para que el video empalme en bucle.
- Una frase por línea. Sin emojis ni símbolos.

## 3. Generar la voz (ElevenLabs)

- Voz **Pablo**: `6X3rSPfxjGvtcD9GxQcW`. Modelo **siempre `eleven_v4`**; no uses otro sin preguntar.
- API REST con la clave del usuario en la cabecera `xi-api-key`. **Nunca escribas la clave en el repo ni en commits.**
- Antes de generar, mira el saldo: `GET https://api.elevenlabs.io/v1/user/subscription` (`character_limit - character_count`). Una narración gasta unos 260 créditos.
- Como máximo 3 peticiones a la vez; con más, la API devuelve 429.
- Plan Starter: usa `output_format=mp3_44100_128`, porque `mp3_44100_192` da 403.
- `eleven_v4` ignora `voice_settings.speed`. Genera a velocidad normal y acelera ×1,1 al convertir a WAV:

```bash
curl -s -X POST "https://api.elevenlabs.io/v1/text-to-speech/6X3rSPfxjGvtcD9GxQcW?output_format=mp3_44100_128" \
  -H "xi-api-key: $CLAVE" -H "Content-Type: application/json" \
  -d "$(python3 -c 'import json;print(json.dumps({"text":open("guion/CARPETA/guion.txt").read().strip(),"model_id":"eleven_v4"}))')" \
  -o /tmp/narracion.mp3
mkdir -p public/audio/CARPETA
ffmpeg -y -i /tmp/narracion.mp3 -af "atempo=1.1" -ar 44100 public/audio/CARPETA/narracion.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/CARPETA/narracion.wav
```

Si pasa de 40 s, recorta el guion y vuelve a generar.

## 4. Transcribir con Whisper (tiempos por palabra)

```bash
whisper public/audio/CARPETA/narracion.wav --model small --language es \
  --word_timestamps True --output_format json --output_dir guion/CARPETA --fp16 False
```

Esto genera `guion/CARPETA/narracion.json`. Reglas:
- **De uno en uno.** Varios Whisper en paralelo se atascan.
- **No** le pases `--initial_prompt` con el guion: se salta segmentos.
- **No** lo juntes con un render ni con capturas: el contenedor se queda sin memoria.

Después:
- Imprime las palabras con `words.py` (apéndice).
- Corrige con `fixw.py` lo que Whisper escribió mal. Típico: «Porque» → «¿Por qué», nombres propios, palabras partidas.
- Whisper escribe los números con cifras (`3`, `7.000`), y eso está bien para los subtítulos.

## 5. Escenas (`src/<carpeta>/Escenas.tsx`)

Usa la plantilla común `src/components/Short.tsx` (`Lienzo`, `Texto`, `aparece`, `Flash`) y `../theme` (`C`, `clamp`, `useT`). Ejemplos: `src/aguablanca`, `src/huevococido`.

### Objeto `T` (instantes clave)

```ts
export const T = {
  grifo: 0, // grifo      ← clave: 0, // palabra (prefijo) que la marca
  lechoso: 0, // lechoso
  ...
  porEso: 0, // por
  fin: 0, // FIN
};
```

- `tfill.py` busca las palabras **en orden**, cada una después de la anterior, y rellena los segundos.
- La **primera clave no puede ser una palabra del gancho**, porque la encontraría en la primera frase.
- No uses números como clave (Whisper escribe cifras).
- Si una palabra se repite, el orden de las claves decide cuál se toma. Para `porEso` (comentario `por`), pon la clave después de cualquier «Por eso» anterior del guion.
- Un prefijo corto puede atrapar otra palabra antes (p. ej. `a` encuentra «abajo»): usa prefijos inequívocos.

### Escenas

- Cada escena es `export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => { const t = useT(t0); ... }`.
- La primera escena usa `<Lienzo zoom={interpolate(t, [T.a, T.b], [1, 1.04])}>`, con su clave de inicio y la siguiente. `escenas.py` lee esos rangos para armar la composición.
- Estructura habitual:
  - **Gancho** (`[0, T.primera]`, zoom de 1,12 a 1, `Flash` a 0,6 s): muestra `Inicio`, la imagen del tema con un «?» grande amarillo en (880, 600).
  - **Bucle:** la situación, más la barra de bucle abierto (texto «…: al final» en y 470 y barra en y 495 que se llena hasta la escena siguiente).
  - **3-5 escenas de mecanismo:** cambio visual cada 2-3 s (zoom, elemento nuevo, destello en los choques), sin planos quietos.
  - **Cierre** (`[T.porEso, T.fin + 0.5]`, zoom de 1 a 1,12): vuelve a `Inicio` y el «?» se apaga en el último instante. Así empalma con el comienzo.

### Reglas de maquetación

- **Franja y 230-330 reservada para los subtítulos:** no pongas nada ahí.
- Las etiquetas-clave (píldoras) salen en **y = 1560**. Durante sus ventanas, ningún texto de escena por debajo de y ≈ 1510.
- Lienzo de 1080 × 1920; deja 60-80 px de margen lateral.
- **Evita glifos raros** en `Texto` (♪, ≠, ☠, ⚠, subíndices, flechas →, signo menos −): dibuja la forma o usa texto normal. ✓ y ° sí funcionan.
- Paleta (`C`): `yellow` para la idea clave, `cyan` para la electricidad o el frío, `orange` para el calor, `red` para el peligro, `white` para el texto normal y `grey` para lo secundario. Fondo noche azul-violeta (lo pone `Short`).
- Si un texto va sobre un fondo claro (arena, papel), comprueba que se lea; si no, muévelo a una zona oscura.

## 6. Rellenar tiempos y crear la composición

```bash
python3 tfill.py CARPETA                 # rellena T; debe decir "ok"
python3 escenas.py CARPETA               # lista Escena:desde:hasta para la composición
```

Comprueba que los valores de `T` crecen siempre. Si una clave sale fuera de orden, cambia su prefijo.

**Composición** (`src/<carpeta>/<Comp>.tsx`), copiando `src/aguablanca/AguaBlanca.tsx`:
- `import narracion from "../../guion/CARPETA/narracion.json"`.
- `export const DURACION_<NOMBRE>_S = duracionShort(T.fin, SIN_LOGO);`, con un nombre de constante que no exista en `Root.tsx`.
- `<Short carpeta="CARPETA" cola={SIN_LOGO} palabras={palabrasDe(narracion)} fin={T.fin} escenas={[...]} etiquetas={[["Concepto", T.a, T.b, C.yellow], ...]} tics={[0.6, T.x, T.y]} />`.
  - **etiquetas:** 1-2 conceptos científicos en píldora.
  - **tics:** sonido en el gancho y en 2 momentos de choque.

**Registro en `src/Root.tsx`:** importa la composición y añade un `<Composition id="Comp" component={Comp} durationInFrames={Math.round(DURACION_..._S * 30)} fps={30} width={1080} height={1920} />`.

Revisa los tipos:

```bash
npx tsc --noEmit -p .
```

## 7. Revisar con una hoja de contacto

Renderiza una versión pequeña sin audio, saca unos 16 fotogramas y revísalos juntos:

```bash
npx remotion render Comp /tmp/prev.mp4 --scale=0.25 --concurrency=4 --log=error --muted
i=0; for t in 1 3 5 7.5 10.5 14 16 19 21.5 23 25 28 31 33 35.5 37.5; do
  ffmpeg -y -loglevel error -ss $t -i /tmp/prev.mp4 -frames:v 1 /tmp/f$(printf %02d $i).png; i=$((i+1)); done
ffmpeg -y -loglevel error -i /tmp/f%02d.png -vf tile=8x2 /tmp/hoja.png
```

Busca:
- textos encimados o cortados;
- textos tapados por figuras;
- poco contraste;
- algo dentro de la franja de subtítulos o junto a la píldora;
- escenas vacías al empezar.

Corrige y vuelve a mirar si hiciste cambios grandes.

## 8. Render final (−14 LUFS)

Usa `render.sh Comp nombre-mp4` (apéndice). Renderiza, normaliza a −14 LUFS en dos pasadas con `loudnorm` y deja `ohm-video/<nombre>.mp4` (AAC 192 k, faststart). Al final imprime los LUFS, la duración y el tamaño. Comprueba que salga −14 ±0,3 LUFS y entre 30 y 40 s.

## 9. Título y descripción

Guárdalos en `ohm-video/drive/<nombre>.txt` y en `guion/<carpeta>/publicacion.md`:

```
TITULO: <pregunta que despierta curiosidad, tono cercano, 1-2 emojis al final>
DESCRIP:
<Gancho: la situación cotidiana en una frase + 🤔>

<1-2 párrafos cortos con el mecanismo en palabras sencillas>

<El dato o la regla práctica final>

<emoji> <la pregunta del gancho>

⚡ En Frecuencia 0, explicamos la ciencia que hay detrás de lo cotidiano.

#Tema1 #Tema2 #Tema3 #Curiosidades #Ciencia #Frecuencia0
```

Sin asteriscos ni negritas. Entre 6 y 8 hashtags.

## 10. Guardar en el repo

Haz commit y push en la rama de trabajo de:
- `ohm-video/src/<carpeta>/` y `ohm-video/src/Root.tsx`;
- `ohm-video/guion/<carpeta>/` (`guion.txt`, `narracion.json`, `publicacion.md`);
- `ohm-video/public/audio/<carpeta>/narracion.wav`;
- `ohm-video/drive/<nombre>.txt` y `ohm-video/<nombre>.mp4`.

Añade el nombre del video a la lista de estado de `CLAUDE.md`.

---

## Apéndice: scripts auxiliares

Ejecútalos desde `ohm-video/`. Guárdalos fuera del repo (p. ej. en una carpeta temporal) o en `scripts/`.

### `words.py` — lista las palabras de la transcripción

```python
import json,sys
d=json.load(open(sys.argv[1]))
w=[x for s in d['segments'] for x in s.get('words',[])]
print(' '.join(f"{i}:{x['word'].strip()}@{x['start']:.2f}" for i,x in enumerate(w)))
print('END', w[-1]['end'])
```

Uso: `python3 words.py guion/CARPETA/narracion.json`

### `fixw.py` — corrige o fusiona palabras

```python
# fixw.py json '{"idx":"palabra"}' ['a-b=fusionada' ...]  (índices de la lista original)
import json,sys
p=sys.argv[1]; d=json.load(open(p)); rep=json.loads(sys.argv[2]) if len(sys.argv)>2 else {}
refs=[(si,wi) for si,s in enumerate(d['segments']) for wi,_ in enumerate(s.get('words',[]))]
for k,v in rep.items():
    si,wi=refs[int(k)]; w=d['segments'][si]['words'][wi]; w['word']=(' ' if w['word'].startswith(' ') else '')+v
drop=set()
for m in sys.argv[3:]:
    rng,txt=m.split('='); a,b=map(int,rng.split('-'))
    sa,wa=refs[a]; sb,wb=refs[b]
    d['segments'][sa]['words'][wa]['word']=' '+txt; d['segments'][sa]['words'][wa]['end']=d['segments'][sb]['words'][wb]['end']
    for i in range(a+1,b+1): drop.add(refs[i])
for si,s in enumerate(d['segments']):
    s['words']=[w for wi,w in enumerate(s.get('words',[])) if (si,wi) not in drop]
    s['text']=''.join(w['word'] for w in s['words'])
json.dump(d,open(p,'w'),ensure_ascii=False)
```

Uso: `python3 fixw.py guion/CARPETA/narracion.json '{"0":"¿Por qué","4":"blanca?"}' '78-79=7.000'`

### `tfill.py` — rellena `T` con los tiempos

```python
import json,sys,re,unicodedata
c=sys.argv[1]
n=lambda s: ''.join(ch for ch in unicodedata.normalize('NFD',s.lower()) if ch.isalnum() and not unicodedata.combining(ch))
d=json.load(open(f'guion/{c}/narracion.json'))
ws=[x for s in d['segments'] for x in s.get('words',[])]
p=f'src/{c}/Escenas.tsx'; src=open(p).read()
m=re.search(r'export const T = \{\n(.*?)\n\};',src,re.S)
out=[]; i=0; bad=[]
for line in m.group(1).split('\n'):
    mm=re.match(r'\s*(\w+): [\d.]+, // (.+)',line)
    if not mm: continue
    k,w=mm.group(1),mm.group(2).strip()
    if w=='FIN': out.append(f'  {k}: {ws[-1]["end"]:.2f}, // FIN'); continue
    j=i
    while j<len(ws) and not n(ws[j]['word']).startswith(n(w)): j+=1
    if j==len(ws): bad.append(k); out.append(line); continue
    out.append(f'  {k}: {ws[j]["start"]:.2f}, // {w}'); i=j+1
src=src[:m.start(1)]+'\n'.join(out)+src[m.end(1):]
open(p,'w').write(src)
print(c,'faltan:',bad) if bad else print(c,'ok', out[-1])
```

### `escenas.py` — rangos de cada escena para la composición

```python
import re,sys
c=sys.argv[1]; s=open(f'src/{c}/Escenas.tsx').read()
out=[]
for m in re.finditer(r'export const (\w+): React\.FC<\{ readonly t0: number \}>.*?zoom=\{interpolate\(t, \[(0|T\.\w+)',s,re.S):
    out.append((m.group(1), m.group(2).replace('T.','')))
print(','.join(f'{n}:{a}:{out[i+1][1] if i+1<len(out) else "fin"}:{n}' for i,(n,a) in enumerate(out)))
```

### `render.sh` — render final normalizado a −14 LUFS

```bash
#!/bin/bash
# render.sh <Composicion> <nombre-mp4>
set -e
cd ohm-video   # ajusta la ruta si hace falta
npx remotion render $1 out/$2-raw.mp4 --concurrency=4 --log=error
J=$(ffmpeg -i out/$2-raw.mp4 -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
read a b c d e <<< "$(echo "$J" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['input_i'],d['input_tp'],d['input_lra'],d['input_thresh'],d['target_offset'])")"
ffmpeg -y -loglevel error -i out/$2-raw.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$a:measured_TP=$b:measured_LRA=$c:measured_thresh=$d:offset=$e:linear=true" -ar 48000 -c:a aac -b:a 192k -movflags +faststart $2.mp4
ffmpeg -i $2.mp4 -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
ffprobe -v error -show_entries format=duration -of csv=p=0 $2.mp4
ls -l $2.mp4 | awk '{print $5}'
rm -f out/$2-raw.mp4
```

### Dependencias en un contenedor nuevo

```bash
cd ohm-video && npm ci
pip install torch --index-url https://download.pytorch.org/whl/cpu && pip install openai-whisper
```
