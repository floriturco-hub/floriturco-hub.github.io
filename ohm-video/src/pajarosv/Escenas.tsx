import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pajarosv/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Portugal et al., Nature 2014: ibis eremitas con GPS aprovechan la corriente ascendente y sincronizan el aleteo.
export const T = {
  vuelan: 0.44, // vuelan
  gansos: 1.71, // gansos
  formacion: 3.78, // formación
  exhibicion: 5.24, // exhibición
  final: 6.40, // final
  aletea: 8.95, // aletea
  abajo: 10.62, // abajo
  remolinos: 13.24, // remolinos
  sube: 16.58, // sube
  atras: 17.60, // atrás
  empujon: 21.53, // empujón
  energia: 23.75, // energía
  primera: 26.87, // primera
  turnan: 28.95, // turnan
  cansa: 30.64, // cansa
  estudio2: 32.66, // estudio
  y2014: 33.60, // 2014
  gps: 35.13, // GPS
  sincronizan: 39.78, // sincronizan
  eso: 41.53, // eso
  fin: 42.62, // FIN
};

const CIELO = "#4A8AD8";

const Ave: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly fase?: number; readonly color?: string }> = ({ x, y, s = 1, t, fase = 0, color = "#F4F0E8" }) => {
  const a = 30 * Math.sin(t * 6 + fase);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M 0 0 Q -60 ${-30 - a} -130 ${-10 - a * 1.5}`} stroke={color} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M 0 0 Q 60 ${-30 - a} 130 ${-10 - a * 1.5}`} stroke={color} strokeWidth={14} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={20} ry={40} fill={color} />
      <circle cx={0} cy={-44} r={14} fill="#2A2A2A" />
    </g>
  );
};

// Formación en V: posiciones relativas
const V: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly lider?: number; readonly sync?: number }> = ({ x, y, s = 1, t, lider = 0, sync = 0 }) => {
  const pos: [number, number][] = [[0, 0], [-120, 110], [120, 110], [-240, 220], [240, 220], [-360, 330], [360, 330]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {pos.map(([px, py], i) => (
        <Ave key={i} x={px} y={py} s={0.7} t={t} fase={sync > 0.5 ? i * 0.6 : i * 1.7} color={i === lider ? C.yellow : "#F4F0E8"} />
      ))}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <V x={540} y={840} s={1.1} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué vuelan en V?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.gansos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFFFFF" />
    </>
  );
};

// B. Gansos y aves grandes migran en formación, como aviones de exhibición + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.gansos, T.aletea], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <V x={540 + 60 * Math.sin(t * 0.5)} y={820} s={1} t={t} />
      <Texto x={540} y={1360} size={34} color={C.white} op={aparece(t, T.exhibicion)}>
        como aviones de exhibición
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.aletea} texto="el estudio que lo comprobó: al final" />
    </Lienzo>
  );
};

// C. Al aletear empuja el aire hacia abajo; en las puntas se forman remolinos; detrás y a los lados el aire sube
export const Alas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aletea, T.atras], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Ave x={540} y={850} s={2} t={t} />
        <Flecha x1={540} y1={950} x2={540} y2={1120} color={C.white} op={aparece(t, T.abajo)} />
        {[280, 800].map((x) => (
          <g key={x} opacity={aparece(t, T.remolinos)}>
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={x} cy={860 + i * 70} r={20 + i * 14} fill="none" stroke="#BFE8FF" strokeWidth={5} strokeDasharray="12 8" strokeDashoffset={-t * 60} />
            ))}
          </g>
        ))}
        <Flecha x1={160} y1={1260} x2={160} y2={1080} color={C.yellow} op={aparece(t, T.sube)} />
        <Flecha x1={920} y1={1260} x2={920} y2={1080} color={C.yellow} op={aparece(t, T.sube)} />
        <Texto x={540} y={1360} size={32} color={C.yellow} op={aparece(t, T.sube)}>
          a los lados, el aire sube
        </Texto>
      </Lienzo>
    </>
  );
};

// D. El ave de atrás se pone en esa corriente: un empujón gratis; gasta menos energía
export const Corriente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.atras, T.primera], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Ave x={420} y={760} s={1.3} t={t} />
        <Ave x={640} y={980} s={1.3} t={t} fase={1} />
        <Flecha x1={600} y1={1150} x2={600} y2={1010} color={C.yellow} op={aparece(t, T.empujon)} />
        <Texto x={540} y={680} size={32} color={C.white} op={aparece(t, T.atras)}>
          el de atrás aprovecha el aire que sube
        </Texto>
        <Medidor x={230} y={1300} w={620} valor={interpolate(t, [T.energia - 0.2, T.energia + 0.8], [0.8, 0.5], clamp)} color={C.cyan} etiqueta="energía gastada" op={aparece(t, T.energia - 0.2)} />
      </Lienzo>
      <Destello t={t} d={T.empujon} x={600} y={1020} tam={60} color={C.yellow} />
    </>
  );
};

// E. La V deja que todas menos la primera aprovechen el aire; se turnan al frente
export const Turnos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.primera, T.estudio2], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <V x={540} y={800} s={1} t={t} lider={t > T.cansa + 0.4 ? 1 : 0} />
      <Texto x={540} y={1300} size={34} color={C.white} op={aparece(t, T.turnan)}>
        se turnan: la de adelante se cansa
      </Texto>
      <Texto x={540} y={1370} size={34} color={C.yellow} op={aparece(t, T.cansa)}>
        y pasa atrás
      </Texto>
    </Lienzo>
  );
};

// F. 2014: con GPS en ibis comprobaron que acomodan las alas en el aire que sube y sincronizan el aleteo
export const Ibis: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estudio2, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Cifra x={540} y={720} texto="2014" sub="ibis con GPS" op={aparece(t, T.y2014 - 0.2)} w={360} />
        <V x={540} y={950} s={0.8} t={t} sync={aparece(t, T.sincronizan)} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={530 + (i - 1) * 96 * 1} y={940 + Math.abs(i - 1) * 88} width={20} height={12} rx={4} fill={C.red} opacity={aparece(t, T.gps)} />
        ))}
        <Texto x={540} y={1420} size={34} color={C.yellow} op={aparece(t, T.sincronizan)}>
          ¡hasta sincronizan el aleteo!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.sincronizan} x={540} y={1100} r={300} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso vuelan en V (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
