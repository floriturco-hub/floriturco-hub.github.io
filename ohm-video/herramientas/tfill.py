# tfill.py carpeta  -> rellena T en src/<c>/Escenas.tsx con "clave: 0, // palabra" buscando en orden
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
    q=w.startswith('¿')  # «¿Y» solo casa con una palabra que empiece por «¿», no con la conjunción «y»
    while j<len(ws) and not (n(ws[j]['word']).startswith(n(w)) and (not q or ws[j]['word'].strip().startswith('¿'))): j+=1
    if j==len(ws): bad.append(k); out.append(line); continue
    out.append(f'  {k}: {ws[j]["start"]:.2f}, // {w}'); i=j+1
src=src[:m.start(1)]+'\n'.join(out)+src[m.end(1):]
open(p,'w').write(src)
print(c,'faltan:',bad) if bad else print(c,'ok', out[-1])
