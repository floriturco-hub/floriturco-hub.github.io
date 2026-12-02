# comp.py: genera src/<carpeta>/<Comp>.tsx y lo registra en src/Root.tsx
import re, sys, json, subprocess
import os
S=os.path.dirname(os.path.abspath(__file__))
cfg=json.loads(sys.argv[1])
carp,comp,const,etis,tics=cfg['c'],cfg['comp'],cfg['const'],cfg['eti'],cfg['tics']
esc=subprocess.run(['python3',f'{S}/escenas.py',carp],capture_output=True,text=True).stdout.strip().split(',')
escs=[e.split(':') for e in esc]
names=sorted({e[0] for e in escs})
lines=[]
for n,d,h,nom in escs:
    d='0' if d=='0' else f'T.{d}'
    lines.append(f'      {{ nombre: "{nom}", desde: {d}, hasta: T.{h}, render: (t0) => <{n} t0={{t0}} /> }},')
etl=[f'      ["{tx}", T.{a}, T.{b}, C.{col}],' for tx,a,b,col in etis]
src=f'''import narracion from "../../guion/{carp}/narracion.json";
import {{
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
}} from "../components/Short";
import {{ C }} from "../theme";
import {{
{chr(10).join("  "+n+"," for n in names+["T"])}
}} from "./Escenas";

export const {const} = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const {comp}: React.FC = () => (
  <Short
    carpeta="{carp}"
    cola={{SIN_LOGO}}
    calidad="alta"
    palabras={{palabrasDe(narracion)}}
    fin={{T.fin}}
    escenas={{[
{chr(10).join(lines)}
    ]}}
    etiquetas={{[
{chr(10).join(etl)}
    ]}}
    tics={{[{", ".join(tics)}]}}
  />
);
'''
open(f'src/{carp}/{comp}.tsx','w').write(src)
p='src/Root.tsx'; s=open(p).read()
if f'id="{comp}"' not in s:
    assert f'{comp},' not in s and const not in s, 'nombre repetido en Root'
    s=s.replace('import { LeyDeOhm } from "./LeyDeOhm";\n',f'import {{ LeyDeOhm }} from "./LeyDeOhm";\nimport {{ {comp}, {const} }} from "./{carp}/{comp}";\n',1)
    blk=f'''      <Composition
        id="{comp}"
        component={{{comp}}}
        durationInFrames={{Math.round({const} * 30)}}
        fps={{30}}
        width={{1080}}
        height={{1920}}
      />
'''
    s=s.replace('      <Composition\n        id="InsertoVioleta"',blk+'      <Composition\n        id="InsertoVioleta"',1)
    open(p,'w').write(s)
print(comp, len(escs),'escenas')
