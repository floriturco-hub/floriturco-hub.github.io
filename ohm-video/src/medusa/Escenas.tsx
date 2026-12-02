import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/medusa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Turritopsis dohrnii: transdiferenciación y reversión a pólipo.
export const T = {
  envejece: 1.02, // envejece
  milimetros: 4.14, // milímetros
  joven: 5.89, // joven
  final: 6.91, // final
  polipo: 11.86, // pólipo
  roca: 12.80, // roca
  nadan: 14.62, // nadan
  mueren: 16.29, // mueren
  turritopsis: 17.31, // Turritopsis
  herida: 19.71, // herida
  hunde: 22.14, // hunde
  reabsorbe: 22.76, // reabsorbe
  polipo2: 25.82, // pólipo
  nuevas: 27.82, // nuevas
  identicas: 28.80, // idénticas
  teoria: 30.25, // teoría
  celulas: 33.74, // células
  adulto: 35.64, // adulto
  cria: 37.24, // cría
  asi: 38.01, // Así
  fin: 40.00, // FIN
};

const MED = "#F8A8C8";
const MAR = "#0A2040";

// Medusa; tent = largo de los tentáculos (0..1)
const Medusa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly tent?: number; readonly op?: number }> = ({ x, y, s = 1, t, tent = 1, op = 1 }) => {
  const p = 1 + 0.08 * Math.sin(t * 4);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      {[-50, -25, 0, 25, 50].map((dx, i) => (
        <path key={i} d={`M ${dx} 20 q ${15 * Math.sin(t * 3 + i)} ${60 * tent} 0 ${120 * tent} q ${-15 * Math.sin(t * 3 + i)} ${60 * tent} 0 ${120 * tent}`} stroke={MED} strokeWidth={6} fill="none" opacity={0.8} />
      ))}
      <path d={`M ${-90 * p} 20 Q ${-90 * p} -90 0 -100 Q ${90 * p} -90 ${90 * p} 20 Z`} fill={MED} opacity={0.85} />
      <path d="M -40 0 Q 0 -60 40 0" stroke="#F86A9A" strokeWidth={8} fill="none" />
    </g>
  );
};

const Polipo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={20} rx={80} ry={24} fill="#6A6A7A" />
    <path d="M -14 10 Q -20 -80 0 -120 Q 20 -80 14 10 Z" fill={MED} />
    {[-30, -10, 10, 30].map((dx) => (
      <path key={dx} d={`M 0 -115 q ${dx} -30 ${dx * 1.4} -50`} stroke={MED} strokeWidth={6} fill="none" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
    <Medusa x={540} y={950 + 20 * Math.sin(t)} s={1.6} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿una medusa que no envejece?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.milimetros], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MED} />
    </>
  );
};

// B. Una medusa de unos milímetros que puede volver a ser joven + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.milimetros, T.polipo], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
      <Medusa x={540} y={900} s={0.9} t={t} />
      <g opacity={aparece(t, T.milimetros)}>
        <line x1={420} y1={1220} x2={660} y2={1220} stroke={C.yellow} strokeWidth={6} />
        <Texto x={540} y={1270} size={30} color={C.yellow}>
          unos milímetros
        </Texto>
      </g>
      <Texto x={540} y={1380} size={36} color={MED} op={aparece(t, T.joven)}>
        ¡puede volver a ser joven!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.polipo} texto="cómo lo hace: al final" />
    </Lienzo>
  );
};

// C. La vida normal: pólipo en una roca, medusa que nada, se reproduce y muere
export const Ciclo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.polipo, T.turritopsis], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
      <Polipo x={220} y={1150} op={aparece(t, T.polipo)} />
      <Texto x={220} y={1260} size={28} color={C.white} op={aparece(t, T.roca)}>
        pólipo en una roca
      </Texto>
      <Flecha x1={320} y1={1050} x2={440} y2={980} color={C.white} op={aparece(t, T.nadan - 0.3)} />
      <Medusa x={540} y={880} s={0.6} t={t} op={aparece(t, T.nadan - 0.3)} />
      <Texto x={540} y={1100} size={28} color={C.white} op={aparece(t, T.nadan)}>
        medusa que nada
      </Texto>
      <Flecha x1={640} y1={980} x2={760} y2={1050} color={C.white} op={aparece(t, T.mueren - 0.3)} />
      <g opacity={aparece(t, T.mueren)}>
        <Medusa x={860} y={1150} s={0.5} t={0} tent={0.3} op={0.4} />
        <Cruz x={860} y={1130} s={40} />
        <Texto x={860} y={1260} size={28} color={C.grey}>
          muere
        </Texto>
      </g>
    </Lienzo>
  );
};

// D. Turritopsis: herida, enferma o sin comida, se hunde, reabsorbe los tentáculos y vuelve a ser pólipo
export const Reversa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.hunde, T.reabsorbe + 0.4], [0, 1], clamp);
  const tent = interpolate(t, [T.reabsorbe, T.polipo2], [1, 0], clamp);
  const pol = aparece(t, T.polipo2);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.turritopsis, T.nuevas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        <rect x={-60} y={1320} width={1200} height={200} fill="#5A5A6A" />
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.turritopsis - 0.1)}>
          <Texto x={540} y={670} size={48} color={MED}>
            Turritopsis
          </Texto>
        </Tarjeta>
        <Medusa x={540} y={900 + 340 * baja} s={0.9 - 0.5 * baja} t={t} tent={tent} op={1 - pol} />
        <Polipo x={540} y={1320} s={1.2} op={pol} />
        <Texto x={540} y={800} size={30} color={C.white} op={aparece(t, T.herida) * (1 - aparece(t, T.hunde))}>
          herida, enferma o con hambre
        </Texto>
        <Texto x={540} y={1450} size={34} color={MED} op={pol}>
          ¡otra vez pólipo!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.polipo2} x={540} y={1260} tam={80} color={MED} />
    </>
  );
};

// E. Del pólipo nacen nuevas medusas idénticas; en teoría, sin fin
export const Clones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nuevas, T.celulas], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
      <rect x={-60} y={1320} width={1200} height={200} fill="#5A5A6A" />
      <Polipo x={540} y={1320} s={1.2} />
      {[0, 1, 2].map((i) => (
        <Medusa key={i} x={300 + i * 240} y={900 - 40 * Math.sin(t + i)} s={0.5} t={t + i} op={aparece(t, T.nuevas + i * 0.2)} />
      ))}
      <Texto x={540} y={720} size={34} color={MED} op={aparece(t, T.identicas)}>
        idénticas a ella
      </Texto>
      <Texto x={540} y={1180} size={60} color={C.yellow} op={aparece(t, T.teoria)}>
        ∞
      </Texto>
    </Lienzo>
  );
};

// F. Sus células cambian de tipo: las de adulto se transforman en las de una cría
export const Celulas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.cria - 0.4, T.cria + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.celulas, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        {new Array(9).fill(0).map((_, i) => {
          const x = 260 + (i % 3) * 280;
          const y = 820 + Math.floor(i / 3) * 200;
          return (
            <g key={i} opacity={aparece(t, T.celulas + i * 0.05)}>
              <rect x={x - 70 + 20 * k} y={y - 40 - 20 * k} width={140 - 40 * k} height={80 + 40 * k} rx={20 + 40 * k} fill={k > 0.5 ? "#9ADA6A" : MED} />
              <circle cx={x} cy={y} r={14} fill="#5A2A4A" />
            </g>
          );
        })}
        <Texto x={540} y={700} size={34} color={MED} op={aparece(t, T.adulto)}>
          células de adulto…
        </Texto>
        <Texto x={540} y={1420} size={36} color="#9ADA6A" op={aparece(t, T.cria)}>
          …se vuelven células de cría
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.cria} x={540} y={1020} r={340} color="#9ADA6A" />
    </>
  );
};

// G. Cierre: así es la medusa que no envejece (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
