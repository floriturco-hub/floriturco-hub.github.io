#!/bin/bash
# hoja.sh Comp carpeta -> $S/h_<carpeta>/hoja.png (16 fotogramas)
S=${HOJAS_DIR:-/tmp/hojas}
cd "$(dirname "$0")/.."
C=$1; c=$2; D=$S/h_$c; mkdir -p $D; rm -f $D/f*.png
npx remotion render $C $D/prev.mp4 --scale=0.25 --concurrency=2 --log=error --muted > $D/log.txt 2>&1 || { echo "FALLO $c"; exit 1; }
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $D/prev.mp4)
for i in $(seq 0 15); do t=$(python3 -c "print(round(0.9+($dur-1.6)*$i/15,2))"); ffmpeg -y -loglevel error -ss $t -i $D/prev.mp4 -frames:v 1 $D/f$(printf %02d $i).png; done
ffmpeg -y -loglevel error -i $D/f%02d.png -vf tile=8x2 $D/hoja.png && echo "hecho $c"
