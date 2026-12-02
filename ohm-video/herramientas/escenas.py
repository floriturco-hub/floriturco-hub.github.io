import re,sys
c=sys.argv[1]; s=open(f'src/{c}/Escenas.tsx').read()
out=[]
for m in re.finditer(r'export const (\w+): React\.FC<\{ readonly t0: number \}>.*?zoom=\{interpolate\(t, \[(0|T\.\w+)',s,re.S):
    out.append((m.group(1), m.group(2).replace('T.','')))
res=[]
for i,(n,a) in enumerate(out):
    b=out[i+1][1] if i+1<len(out) else 'fin'
    res.append(f'{n}:{a}:{b}:{n}')
print(','.join(res))
