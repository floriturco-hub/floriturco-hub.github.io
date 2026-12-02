# fixw.py json '{"idx":"palabra"}' ['a-b=fusionada' ...]  (índices sobre la lista original de palabras)
import json,sys
p=sys.argv[1]; d=json.load(open(p)); rep=json.loads(sys.argv[2]) if len(sys.argv)>2 else {}
merges=[a for a in sys.argv[3:]]
refs=[(si,wi) for si,s in enumerate(d['segments']) for wi,_ in enumerate(s.get('words',[]))]
for k,v in rep.items():
    si,wi=refs[int(k)]; w=d['segments'][si]['words'][wi]; w['word']=(' ' if w['word'].startswith(' ') else '')+v
drop=set()
for m in merges:
    rng,txt=m.split('='); a,b=map(int,rng.split('-'))
    sa,wa=refs[a]; sb,wb=refs[b]
    d['segments'][sa]['words'][wa]['word']=' '+txt; d['segments'][sa]['words'][wa]['end']=d['segments'][sb]['words'][wb]['end']
    for i in range(a+1,b+1): drop.add(refs[i])
for si,s in enumerate(d['segments']):
    s['words']=[w for wi,w in enumerate(s.get('words',[])) if (si,wi) not in drop]
    s['text']=''.join(w['word'] for w in s['words'])
json.dump(d,open(p,'w'),ensure_ascii=False)
