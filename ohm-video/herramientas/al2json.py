# al2json.py <alineamiento.json> <narracion.json> [factor]
# Alineamiento por caracteres de ElevenLabs (with-timestamps) -> narracion.json con el formato de Whisper
# (segments/words). Los tiempos se dividen por el factor del atempo (1.1 por defecto).
import json,sys
a=json.load(open(sys.argv[1])); out_path=sys.argv[2]; k=float(sys.argv[3]) if len(sys.argv)>3 else 1.1
ch,st,en=a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']
words=[]; cur=''; s0=e0=None
for x,s,e in zip(ch,st,en):
    if x.isspace():
        if cur: words.append((cur,s0,e0)); cur=''
        continue
    if not cur: s0=s
    cur+=x; e0=e
if cur: words.append((cur,s0,e0))
ws=[{"word":" "+w,"start":round(s/k,3),"end":round(e/k,3)} for w,s,e in words]
segs=[];cur=[]
for w in ws:
    cur.append(w)
    if w['word'].rstrip()[-1:] in '.?!': segs.append(cur); cur=[]
if cur: segs.append(cur)
out={"text":"".join(w['word'] for w in ws),"segments":[{"id":i,"start":s[0]['start'],"end":s[-1]['end'],
     "text":"".join(w['word'] for w in s),"words":s} for i,s in enumerate(segs)],"language":"es"}
json.dump(out,open(out_path,'w'),ensure_ascii=False)
