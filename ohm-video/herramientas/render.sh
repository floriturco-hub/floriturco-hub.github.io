#!/bin/bash
# render.sh <Composicion> <nombre-mp4>
set -e
cd "$(dirname "$0")/.."
npx remotion render $1 out/$2-raw.mp4 --concurrency=4 --log=error
J=$(ffmpeg -i out/$2-raw.mp4 -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
read a b c d e <<< "$(echo "$J" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['input_i'],d['input_tp'],d['input_lra'],d['input_thresh'],d['target_offset'])")"
ffmpeg -y -loglevel error -i out/$2-raw.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$a:measured_TP=$b:measured_LRA=$c:measured_thresh=$d:offset=$e:linear=true" -ar 48000 -c:a aac -b:a 192k -movflags +faststart $2.mp4
ffmpeg -i $2.mp4 -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
ffprobe -v error -show_entries format=duration -of csv=p=0 $2.mp4
ls -l $2.mp4 | awk '{print $5}'
rm -f out/$2-raw.mp4
