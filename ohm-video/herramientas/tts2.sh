#!/bin/bash
# tts2.sh <carpeta>: guion/<c>/guion.txt -> ElevenLabs con marcas de tiempo (eleven_v4, voz Pablo)
# -> atempo=1.1 -> public/audio/<c>/narracion.wav + guion/<c>/narracion.json (formato Whisper, sin Whisper).
# Se ejecuta desde ohm-video/. Clave: la pone el proxy si el entorno tiene el secreto de red de
# api.elevenlabs.io; si no, ELEVEN_KEY_FILE=<archivo con la clave> (nunca en el repo).
set -e
c=$1; [ -s guion/$c/guion.txt ] || { echo "falta guion/$c/guion.txt"; exit 1; }
TMP=$(mktemp -d); trap 'rm -rf $TMP' EXIT
KEY=x; [ -n "$ELEVEN_KEY_FILE" ] && KEY=$(tr -d ' \n' < "$ELEVEN_KEY_FILE")
mkdir -p public/audio/$c
KEY=$KEY python3 -I - "$TMP" "$c" <<'PY'
import json,sys,os,urllib.request,urllib.error,base64
T,c=sys.argv[1],sys.argv[2]
txt=open(f'guion/{c}/guion.txt').read().strip()
req=urllib.request.Request("https://api.elevenlabs.io/v1/text-to-speech/6X3rSPfxjGvtcD9GxQcW/with-timestamps?output_format=mp3_44100_128",
  data=json.dumps({"text":txt,"model_id":"eleven_v4"}).encode(),
  headers={"xi-api-key":os.environ["KEY"],"Content-Type":"application/json"})
try:
    with urllib.request.urlopen(req) as r: d=json.load(r)
except urllib.error.HTTPError as e: print(c,'ERROR',e.code,e.read()[:300]); sys.exit(1)
open(f'{T}/tts.mp3','wb').write(base64.b64decode(d['audio_base64']))
json.dump(d['alignment'],open(f'{T}/al.json','w'))
PY
cp $TMP/tts.mp3 guion/$c/narracion.mp3  # respaldo original (el WAV no va al repo desde el lote 7)
ffmpeg -y -loglevel error -i $TMP/tts.mp3 -af "atempo=1.1" -ar 44100 public/audio/$c/narracion.wav
python3 herramientas/al2json.py $TMP/al.json guion/$c/narracion.json 1.1
echo "$c $(ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/$c/narracion.wav) s"
