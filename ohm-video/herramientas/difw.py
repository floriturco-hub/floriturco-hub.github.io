# difw.py carpeta: compara las palabras de Whisper con el guion y muestra diferencias (índice de Whisper)
import json,sys,re,difflib,unicodedata
c=sys.argv[1]
import os
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
n=lambda s: ''.join(ch for ch in unicodedata.normalize('NFD',s.lower()) if ch.isalnum() and not unicodedata.combining(ch))
d=json.load(open(f'{B}/guion/{c}/narracion.json'))
ws=[x['word'].strip() for s in d['segments'] for x in s.get('words',[])]
gs=open(f'{B}/guion/{c}/guion.txt').read().split()
a=[n(w) for w in ws]; b=[n(w) for w in gs]
sm=difflib.SequenceMatcher(a=a,b=b,autojunk=False)
out=[]
for op,i1,i2,j1,j2 in sm.get_opcodes():
    if op!='equal': out.append(f'{op} w[{i1}:{i2}]={ws[i1:i2]} g={gs[j1:j2]}')
print(c, 'OK' if not out else '\n  '+'\n  '.join(out))
