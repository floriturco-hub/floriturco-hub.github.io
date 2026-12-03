import { interpolate } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/secuoyafuego/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Secuoya gigante: corteza de hasta ~60 cm, pobre en resina y rica en taninos; el fuego limpia
// el sotobosque y sus piñas serótinas se abren con el calor.
export const T = {
  california: 3.49, // California
  cicatrices: 6.66, // cicatrices
  final: 8.36, // final
  corteza: 10.84, // corteza
  medio: 12.40, // medio
  resina: 15.35, // resina
  arde: 18.07, // arde
  quema: 21.53, // quema
  ceniza: 25.75, // ceniza
  semillas: 28.51, // semillas
  yp: 29.38, // ¿Y
  cerradas: 31.34, // cerradas
  calor: 33.45, // calor
  llueven: 35.89, // llueven
  eso: 38.62, // eso
  fin: 40.73, // FIN
};

const CORTEZA = "#A8502A";
const BOSQUE = "#1E3A2A";

// Llamas que se mueven
const Llamas: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly op?: number }> = ({ x, y, t, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {[-40, 0, 40].map((dx, i) => {
      const h = 110 + 30 * Math.sin(t * 9 + i * 2);
      return (
        <g key={dx}>
          <path d={`M ${dx - 34} 0 Q ${dx - 30} ${-h * 0.6} ${dx} ${-h} Q ${dx + 30} ${-h * 0.6} ${dx + 34} 0 Z`} fill={C.orange} />
          <path d={`M ${dx - 18} 0 Q ${dx - 14} ${-h * 0.4} ${dx} ${-h * 0.62} Q ${dx + 14} ${-h * 0.4} ${dx + 18} 0 Z`} fill={C.yellow} />
        </g>
      );
    })}
  </g>
);

// Secuoya: tronco rojizo enorme, con cicatriz negra opcional y copa arriba
const Secuoya: React.FC<{ readonly x: number; readonly s?: number; readonly cicatriz?: number }> = ({ x, s = 1, cicatriz = 0 }) => (
  <g transform={`translate(${x} 1420) scale(${s})`}>
    <path d="M -130 0 Q -110 -400 -60 -860 L 60 -860 Q 110 -400 130 0 Z" fill={CORTEZA} />
    {[-80, -30, 20, 70].map((dx) => (
      <line key={dx} x1={dx} y1={0} x2={dx * 0.5} y2={-840} stroke="#8A3A1A" strokeWidth={6} />
    ))}
    <path d="M -60 0 Q -40 -160 0 -220 Q 40 -160 60 0 Z" fill="#1A1210" opacity={cicatriz} />
    <ellipse cx={0} cy={-880} rx={170} ry={80} fill="#2E6A3A" />
  </g>
);

// Piña de secuoya; `abre` 0..1
const Pina: React.FC<{ readonly x: number; readonly y: number; readonly abre: number }> = ({ x, y, abre }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2, 3, 4].map((i) => (
      <ellipse key={i} cx={(i % 2 ? 1 : -1) * 14 * abre} cy={-40 + i * 20} rx={34 + 10 * abre} ry={14} fill={i % 2 ? "#7A5A3A" : "#8A6A4A"} transform={`rotate(${(i % 2 ? 1 : -1) * 30 * abre} 0 ${-40 + i * 20})`} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={BOSQUE} />
    <rect x={-60} y={1400} width={1200} height={120} fill="#3A2A1A" />
    <Secuoya x={540} s={1} cicatriz={1} />
    <Llamas x={200} y={1420} t={t} s={0.8} />
    <Llamas x={880} y={1420} t={t + 1} s={0.8} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un árbol que necesita fuego?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.california], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Secuoyas gigantes de California: más de 3.000 años y cicatrices de incendios + bucle abierto (sus piñas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.california, T.corteza], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={BOSQUE} />
      <rect x={-60} y={1400} width={1200} height={120} fill="#3A2A1A" />
      <Secuoya x={540} s={1} cicatriz={aparece(t, T.cicatrices)} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.california)}>
        California
      </Texto>
      <Cifra x={540} y={1060} texto="+3.000" sub="años" op={aparece(t, T.california + 1) * (1 - aparece(t, T.cicatrices))} />
      <Texto x={540} y={1460} size={40} color={C.orange} op={aparece(t, T.cicatrices)}>
        cicatrices de incendios
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.corteza} texto="qué pasa con sus piñas: al final" />
    </Lienzo>
  );
};

// C. Corteza de más de medio metro, esponjosa, sin resina y con taninos: arde muy mal y protege el tronco
export const Corteza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.corteza, T.quema], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A1A22" />
        <circle cx={540} cy={1060} r={330} fill={CORTEZA} opacity={aparece(t, T.corteza)} />
        <circle cx={540} cy={1060} r={230} fill="#E8C898" />
        {[60, 110, 160, 200].map((r) => (
          <circle key={r} cx={540} cy={1060} r={r} fill="none" stroke="#C8A070" strokeWidth={4} />
        ))}
        <line x1={770} y1={1060} x2={870} y2={1060} stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.medio)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.corteza)}>
          corteza
        </Texto>
        <Cifra x={540} y={790} texto="+50 cm" op={aparece(t, T.medio) * (1 - aparece(t, T.resina))} w={440} />
        <Tarjeta x={140} y={740} w={800} h={100} op={aparece(t, T.resina)}>
          <Texto x={540} y={806} size={38} color={C.yellow}>
            sin resina, llena de taninos
          </Texto>
        </Tarjeta>
        <Llamas x={150} y={1450} t={t} s={0.9} op={aparece(t, T.arde)} />
        <Llamas x={930} y={1450} t={t + 1} s={0.9} op={aparece(t, T.arde)} />
        <Texto x={540} y={1460} size={40} color={C.orange} op={aparece(t, T.arde)}>
          arde muy mal
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.arde} x={540} y={1060} tam={110} color={C.white} />
    </>
  );
};

// D. El fuego quema las plantas que compiten y deja el suelo limpio, con ceniza y luz: justo lo que necesitan sus semillas
export const Suelo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const quema = interpolate(t, [T.quema, T.ceniza], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.quema, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={BOSQUE} />
      <rect x={-60} y={560} width={1200} height={960} fill={C.yellow} opacity={0.25 * aparece(t, T.ceniza)} />
      <rect x={-60} y={1400} width={1200} height={120} fill={quema > 0.6 ? "#5A5A5A" : "#3A2A1A"} />
      <Secuoya x={540} s={0.9} cicatriz={1} />
      {[120, 260, 820, 960].map((x, i) => (
        <g key={x} opacity={1 - quema}>
          <path d={`M ${x} 1400 L ${x - 40} 1300 L ${x + 40} 1300 Z`} fill="#3A7A40" />
          <path d={`M ${x} 1320 L ${x - 30} 1240 L ${x + 30} 1240 Z`} fill="#2E6A3A" />
          <Llamas x={x} y={1400} t={t + i} s={0.6} op={quema > 0.05 && quema < 0.95 ? 1 : 0} />
        </g>
      ))}
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.quema)}>
        el fuego limpia el suelo
      </Texto>
      <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.semillas)}>
        <Texto x={540} y={1366} size={40} color={C.yellow}>
          ceniza y luz para sus semillas
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// E. ¿Y las piñas? Se quedan cerradas años en las ramas; el calor del incendio las abre y llueven semillas
export const Pinas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const abre = interpolate(t, [T.calor, T.llueven], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A1A1A" />
        <path d="M -60 820 Q 540 760 1140 840" stroke="#6A4A2A" strokeWidth={30} fill="none" />
        {[260, 540, 820].map((x) => (
          <Pina key={x} x={x} y={900} abre={abre} />
        ))}
        <Llamas x={540} y={1460} t={t} s={1.6} op={aparece(t, T.calor)} />
        <g opacity={aparece(t, T.llueven)}>
          {Array.from({ length: 16 }, (_, i) => {
            const f = ((t - T.llueven) * 0.6 + i * 0.07) % 1;
            return <ellipse key={i} cx={200 + ((i * 61) % 680)} cy={940 + f * 460} rx={8} ry={4} fill="#C8A878" />;
          })}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y las piñas?
        </Texto>
        <Texto x={540} y={1050} size={40} color={C.cyan} op={aparece(t, T.cerradas) * (1 - aparece(t, T.calor))}>
          cerradas durante años
        </Texto>
        <Tarjeta x={190} y={1100} w={700} h={100} op={aparece(t, T.llueven)}>
          <Texto x={540} y={1166} size={40} color={C.yellow}>
            el calor las abre
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.calor} x={540} y={1300} n={24} colores={[C.orange, C.yellow]} />
    </>
  );
};

// F. Cierre: por eso este árbol necesita fuego (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
