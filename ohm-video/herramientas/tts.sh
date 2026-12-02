#!/bin/bash
# tts.sh carpeta -> public/audio/<carpeta>/narracion.wav (eleven_v4, Pablo, x1,1 con ffmpeg)
S=${TMPDIR:-/tmp}
cd "$(dirname "$0")/.."
c=$1; mkdir -p public/audio/$c
python3 -I - "$S" "$c" <<'PY'
import json,sys,urllib.request
S,c=sys.argv[1],sys.argv[2]; import os
kf=os.environ.get('ELEVEN_KEY_FILE'); key=open(kf).read().strip() if kf else 'x'  # si el entorno tiene el secreto de red, el proxy pone la clave
txt=open(f'guion/{c}/guion.txt').read().strip()
req=urllib.request.Request("https://api.elevenlabs.io/v1/text-to-speech/6X3rSPfxjGvtcD9GxQcW?output_format=mp3_44100_128",
  data=json.dumps({"text":txt,"model_id":"eleven_v4"}).encode(),headers={"xi-api-key":key,"Content-Type":"application/json"})
try:
    with urllib.request.urlopen(req) as r: open(f'{S}/tts_{c}.mp3','wb').write(r.read())
except urllib.error.HTTPError as e: print(c,'ERROR',e.code,e.read()[:300]); sys.exit(1)
PY
[ -s $S/tts_$c.mp3 ] && ffmpeg -y -loglevel error -i $S/tts_$c.mp3 -af "atempo=1.1" -ar 44100 public/audio/$c/narracion.wav && echo "$c $(ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/$c/narracion.wav)"
