import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha, Persona, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/olorcasa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Adaptación olfativa: la respuesta cae ante un olor constante.
export const T = {
  casa: 0.84, // casa
  visita: 2.40, // visita
  instante: 4.40, // instante
  nada: 6.14, // nada
  final: 6.98, // final
  avisarte: 11.09, // avisarte
  cambia: 13.46, // cambia
  respiras: 14.54, // respiras
  neuronas: 16.80, // neuronas
  reaccionar: 18.98, // reaccionar
  adaptacion: 20.73, // adaptación
  nuevo: 23.34, // nuevo
  humo: 24.22, // humo
  danada: 25.02, // dañada
  peligro: 26.21, // peligro
  perfume: 28.40, // perfume
  minutos: 29.24, // minutos
  resetearla: 31.20, // resetearla
  sal: 32.15, // Sal
  entrar: 33.78, // entrar
  visita2: 35.78, // visita
  eso: 36.80, // eso
  fin: 38.18, // FIN
};

const AROMA = "#F8C8E8";

const Casa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-220} y={-80} width={440} height={300} fill="#C88A5A" />
    <path d="M -260 -70 L 0 -270 L 260 -70 Z" fill="#8A3A3A" />
    <rect x={-50} y={80} width={100} height={140} fill="#5A3A20" />
    <rect x={-170} y={0} width={80} height={80} fill="#6AC8FF" opacity={0.6} />
    <rect x={90} y={0} width={80} height={80} fill="#6AC8FF" opacity={0.6} />
  </g>
);

const Ondas: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly op?: number; readonly color?: string }> = ({ x, y, t, op = 1, color = AROMA }) => (
  <g opacity={op}>
    {[0, 1, 2].map((i) => {
      const u = (t * 0.6 + i / 3) % 1;
      return <path key={i} d={`M ${x - 80 + i * 80} ${y - u * 200} q 25 -25 0 -50 q -25 -25 0 -50`} stroke={color} strokeWidth={8} fill="none" opacity={1 - u} />;
    })}
  </g>
);

const Nariz: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -20 -150 Q 10 -40 70 40 Q 90 80 50 90 Q 10 100 -30 80 Q -60 60 -40 30" stroke="#E8B48E" strokeWidth={30} fill="none" strokeLinecap="round" />
    <ellipse cx={20} cy={78} rx={18} ry={10} fill="#5A3020" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Casa x={540} y={1100} s={1.2} />
    <Ondas x={540} y={900} t={t} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no hueles tu casa?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.visita], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AROMA} />
    </>
  );
};

// B. La visita nota el olor al instante; tú no hueles nada + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.visita, T.avisarte], [1, 1.05])}>
      <Persona x={290} y={1200} s={1} color="#5A8AC8" op={aparece(t, T.visita)} />
      <Ondas x={290} y={980} t={t} op={aparece(t, T.instante)} />
      <Texto x={290} y={1330} size={32} color={AROMA} op={aparece(t, T.instante)}>
        visita: ¡qué olor!
      </Texto>
      <Persona x={790} y={1200} s={1} op={aparece(t, T.nada - 0.4)} />
      <Texto x={790} y={1330} size={32} color={C.grey} op={aparece(t, T.nada)}>
        tú: nada
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.avisarte} texto="cómo resetear tu nariz: al final" />
    </Lienzo>
  );
};

// C. La nariz avisa de lo que cambia; ante un mismo olor, neuronas y cerebro dejan de reaccionar
export const Cambio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.respiras, T.reaccionar + 0.6], [0, 1], clamp);
  const pts = new Array(30).fill(0).map((_, i) => {
    const x = 200 + i * 23;
    const f = i / 29;
    const v = f < k ? 260 * Math.exp(-f * 5) : 0;
    return `${x},${1300 - v}`;
  });
  return (
    <Lienzo zoom={interpolate(t, [T.avisarte, T.adaptacion], [1, 1.05])}>
      <Nariz x={540} y={760} op={aparece(t, T.avisarte)} />
      <Texto x={540} y={940} size={34} color={C.white} op={aparece(t, T.cambia)}>
        avisa de lo que cambia
      </Texto>
      <line x1={200} y1={1300} x2={880} y2={1300} stroke={C.grey} strokeWidth={4} opacity={aparece(t, T.respiras)} />
      <polyline points={pts.join(" ")} fill="none" stroke={AROMA} strokeWidth={8} opacity={aparece(t, T.respiras)} />
      <Texto x={540} y={1380} size={30} color={C.grey} op={aparece(t, T.respiras)}>
        mismo olor durante un rato →
      </Texto>
      <Texto x={540} y={1450} size={34} color={AROMA} op={aparece(t, T.reaccionar)}>
        dejan de reaccionar
      </Texto>
    </Lienzo>
  );
};

// D. Adaptación: así notas rápido un olor nuevo, como humo o comida dañada, que puede ser peligro
export const Adaptacion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.adaptacion, T.perfume], [1, 1.05])}>
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.adaptacion - 0.1)}>
          <Texto x={540} y={670} size={52} color={AROMA}>
            adaptación
          </Texto>
        </Tarjeta>
        <Texto x={540} y={830} size={36} color={C.white} op={aparece(t, T.nuevo)}>
          un olor nuevo se nota rápido
        </Texto>
        <g opacity={aparece(t, T.humo)} transform="translate(300 1100)">
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-30 + i * 30} cy={-60 * i - ((t * 30) % 40)} r={60 + i * 10} fill="#7A7690" opacity={0.6} />
          ))}
          <Texto x={0} y={170} size={32} color={C.white}>
            humo
          </Texto>
        </g>
        <g opacity={aparece(t, T.danada)} transform="translate(780 1100)">
          <ellipse cx={0} cy={30} rx={130} ry={40} fill="#E8E8F0" />
          <circle cx={0} cy={0} r={60} fill="#7A9A3A" />
          <Ondas x={0} y={-60} t={t} color="#9ACA4A" />
          <Texto x={0} y={170} size={32} color={C.white}>
            comida dañada
          </Texto>
        </g>
        <Texto x={540} y={1420} size={44} color={C.red} op={aparece(t, T.peligro)}>
          ¡peligro!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.peligro} x={540} y={1400} tam={70} color={C.red} />
    </>
  );
};

// E. Dejas de oler tu propio perfume a los pocos minutos
export const Perfume: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const desv = interpolate(t, [T.minutos, T.minutos + 1.2], [1, 0.1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.perfume, T.resetearla], [1, 1.05])}>
      <g opacity={aparece(t, T.perfume - 0.1)} transform="translate(360 1050)">
        <rect x={-25} y={-190} width={50} height={40} rx={8} fill="#C8C4D8" />
        <rect x={-100} y={-150} width={200} height={240} rx={34} fill="#C88AE8" opacity={0.85} />
      </g>
      <Ondas x={360} y={850} t={t} op={desv} />
      <Reloj x={760} y={1000} r={110} frac={interpolate(t, [T.perfume, T.resetearla], [0, 0.6], clamp)} op={aparece(t, T.minutos - 0.2)} />
      <Texto x={540} y={1330} size={36} color={C.white} op={aparece(t, T.minutos)}>
        a los pocos minutos, ya no lo hueles
      </Texto>
    </Lienzo>
  );
};

// F. Resetéala: sal un rato al aire libre y vuelve a entrar; olerás tu casa como la visita
export const Reset: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fuera = interpolate(t, [T.sal, T.sal + 0.8, T.entrar - 0.2, T.entrar + 0.6], [0, 1, 1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.resetearla, T.eso], [1, 1.05])}>
        <Casa x={380} y={1100} s={0.9} />
        <g opacity={aparece(t, T.sal)}>
          <rect x={790} y={1060} width={30} height={200} fill="#5A3A20" />
          <circle cx={805} cy={1000} r={110} fill="#3DD68C" />
        </g>
        <Persona x={480 + 300 * fuera} y={1290} s={0.8} />
        <Flecha x1={540} y1={1420} x2={760} y2={1420} color="#3DFFA6" op={aparece(t, T.sal) * (1 - aparece(t, T.entrar))} />
        <Ondas x={380} y={900} t={t} op={aparece(t, T.entrar + 0.4)} />
        <Texto x={540} y={720} size={38} color="#3DFFA6" op={aparece(t, T.sal)}>
          sal un rato al aire libre
        </Texto>
        <Texto x={540} y={800} size={36} color={AROMA} op={aparece(t, T.visita2)}>
          y al volver, ¡lo hueles!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.entrar + 0.4} x={380} y={950} r={220} color={AROMA} />
    </>
  );
};

// G. Cierre: por eso no hueles tu casa (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
