import json,sys,difflib,unicodedata,re
import os
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
n=lambda s: ''.join(ch for ch in unicodedata.normalize('NFD',s.lower()) if ch.isalnum() and not unicodedata.combining(ch))
lim=lambda s: re.sub(r'[^\wáéíóúüñÁÉÍÓÚÜÑ%]','',s.lower())
for c in sys.argv[1:]:
    try: d=json.load(open(f'{B}/guion/{c}/narracion.json'))
    except: continue
    ws=[x['word'].strip() for s in d['segments'] for x in s.get('words',[])]
    gs=open(f'{B}/guion/{c}/guion.txt').read().split()
    sm=difflib.SequenceMatcher(a=[n(w) for w in ws],b=[n(w) for w in gs],autojunk=False)
    out=[]
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        if op=='equal':
            for k in range(i2-i1):
                if lim(ws[i1+k])!=lim(gs[j1+k]): out.append(f'{i1+k}:{ws[i1+k]}->{gs[j1+k]}')
    if out: print(c,out)
