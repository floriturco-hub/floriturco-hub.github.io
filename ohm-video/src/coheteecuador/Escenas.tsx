import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/coheteecuador/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Lanzamientos cerca del ecuador: +1.670 km/h de rotación gratis; Kurú (Guayana Francesa).
export const T = {
  cohetes: 2.54, // cohetes
  mitad: 4.36, // mitad
  final: 5.82, // final
  tierra: 9.24, // Tierra
  superficie: 10.91, // superficie
  mil: 13.89, // mil
  plataforma: 17.31, // plataforma
  despega: 19.78, // despega
  este: 20.58, // este
  empujon: 23.16, // empujón
  combustible: 24.95, // combustible
  ademas: 25.89, // Además
  satelites: 26.80, // satélites
  yp: 31.34, // ¿Y
  kuru: 33.96, // Kurú
  guayana: 34.66, // Guayana
  eso: 37.09, // eso
  fin: 38.84, // FIN
};

const ESPACIO = "#0A1028";
const MAR = "#2A5AA8";
const TIERRA = "#4A8A4A";

const Cohete: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly fuego?: number; readonly t: number }> = ({ x, y, s = 1, rot = 0, fuego = 0, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M -20 70 Q 0 ${130 + 20 * Math.sin(t * 30)} 20 70 Z`} fill="#FF8A2A" opacity={fuego} />
    <path d="M -24 -60 Q 0 -120 24 -60 L 24 70 L -24 70 Z" fill={C.white} />
    <path d="M -24 30 L -50 80 L -24 70 Z M 24 30 L 50 80 L 24 70 Z" fill="#D83A3A" />
    <circle cx={0} cy={-30} r={10} fill="#5AA0E0" />
  </g>
);

// Tierra con ecuador y meridianos que giran
const Globo: React.FC<{ readonly t: number; readonly r?: number; readonly cy?: number; readonly ecuador?: number }> = ({ t, r = 300, cy = 1050, ecuador = 1 }) => (
  <g>
    <circle cx={540} cy={cy} r={r} fill={MAR} />
    {[0, 1, 2].map((i) => {
      const ph = ((t * 0.3 + i / 3) % 1) * 2 - 1;
      return <path key={i} d={`M ${540 + ph * r * 0.8} ${cy - r * 0.6} q ${-ph * 40} ${r * 0.6} 0 ${r * 1.2}`} fill="none" stroke="#3A6AB8" strokeWidth={4} />;
    })}
    <path d={`M ${540 - r * 0.6} ${cy - r * 0.5} q 80 -40 160 20 q 40 100 -60 140 q -80 -40 -100 -160 Z`} fill={TIERRA} />
    <path d={`M ${540 + r * 0.1} ${cy + r * 0.05} q 90 -30 140 40 q 0 140 -100 180 q -60 -80 -40 -220 Z`} fill={TIERRA} />
    <ellipse cx={540} cy={cy} rx={r} ry={r * 0.12} fill="none" stroke={C.yellow} strokeWidth={5} strokeDasharray="16 10" opacity={ecuador} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
    <Globo t={t} cy={1200} r={280} />
    <Cohete x={540} y={850} t={t} fuego={1} s={1.2} />
    <Texto x={800} y={800} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué despegan cerca del ecuador?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cohetes], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FF8A2A" />
    </>
  );
};

// B. Muchos cohetes salen cerca de la mitad del planeta + bucle abierto (puerto europeo en Sudamérica)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cohetes, T.tierra], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
      <Globo t={t} ecuador={aparece(t, T.mitad)} />
      {[[-200, 0], [120, 30], [260, -20]].map(([dx, dy], i) => (
        <Cohete key={i} x={540 + dx} y={1050 + dy - 40} s={0.4} t={t} fuego={aparece(t, T.cohetes)} />
      ))}
      <BucleAbierto t={t} d={T.final} hasta={T.tierra} texto="el puerto espacial de Europa en Sudamérica: al final" />
    </Lienzo>
  );
};

// C. En el ecuador la superficie gira más rápido: ~1.670 km/h; un cohete parado ya va a esa velocidad
export const Giro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tierra, T.despega], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        <Globo t={t * 3} />
        <g opacity={aparece(t, T.superficie)}>
          <Flecha x1={300} y1={1150} x2={780} y2={1150} color={C.yellow} grosor={12} />
          <Flecha x1={400} y1={850} x2={680} y2={850} color={C.yellow} grosor={4} op={0.6} />
        </g>
        <g opacity={aparece(t, T.mil)}>
          <Cifra x={540} y={700} texto="1.670 km/h" sub="en el ecuador" color={C.yellow} />
        </g>
        <g opacity={aparece(t, T.plataforma)}>
          <Cohete x={540} y={1300} s={0.6} t={t} />
          <Texto x={540} y={1440} size={34} color={C.white}>
            parado, ya va a esa velocidad
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.mil} x={540} y={680} tam={90} color={C.yellow} />
    </>
  );
};

// D. Despega hacia el este, como el giro: empujón gratis y menos combustible
export const Empujon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.despega, T.ademas], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.despega, T.ademas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        <Globo t={t} cy={1400} r={420} />
        <Cohete x={540 + 400 * k * k} y={980 - 380 * k} rot={60 * k} s={0.8} t={t} fuego={1} />
        <g opacity={aparece(t, T.este)}>
          <Flecha x1={200} y1={1000} x2={500} y2={1000} color={C.yellow} />
          <Texto x={350} y={960} size={34} color={C.yellow}>
            giro
          </Texto>
          <Texto x={900} y={1100} size={36} color={C.white}>
            este
          </Texto>
        </g>
        <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.empujon)}>
          <Texto x={540} y={666} size={42} color={C.yellow}>
            ¡empujón gratis!
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1460} size={36} color={C.cyan} op={aparece(t, T.combustible)}>
          menos combustible
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.despega} x={540} y={1060} n={22} color="#FF8A2A" semilla="despegue" />
    </>
  );
};

// E. Muchos satélites deben quedar sobre el ecuador; despegar cerca ahorra maniobras
export const Satelites: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ademas, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
      <Globo t={t} r={220} />
      <ellipse cx={540} cy={1050} rx={420} ry={60} fill="none" stroke={C.cyan} strokeWidth={4} opacity={aparece(t, T.satelites)} />
      {[0, 1, 2].map((i) => {
        const a = t * 0.6 + (i * Math.PI * 2) / 3;
        return (
          <g key={i} opacity={aparece(t, T.satelites)} transform={`translate(${540 + 420 * Math.cos(a)} ${1050 + 60 * Math.sin(a)})`}>
            <rect x={-12} y={-12} width={24} height={24} fill="#C8C8D0" />
            <rect x={-50} y={-6} width={34} height={12} fill="#3A6AD8" />
            <rect x={16} y={-6} width={34} height={12} fill="#3A6AD8" />
          </g>
        );
      })}
      <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.satelites)}>
        satélites sobre el ecuador
      </Texto>
    </Lienzo>
  );
};

// F. ¿Y el puerto? Europa lanza desde Kurú, en la Guayana Francesa, casi en el ecuador
export const Kuru: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1E4A7A" />
        <path d="M 300 760 Q 520 700 720 820 Q 820 960 760 1120 Q 680 1300 560 1500 L 500 1500 Q 420 1300 360 1160 Q 260 980 300 760 Z" fill={TIERRA} />
        <line x1={-60} y1={900} x2={1140} y2={900} stroke={C.yellow} strokeWidth={4} strokeDasharray="16 10" />
        <Texto x={960} y={880} size={28} color={C.yellow}>
          ecuador
        </Texto>
        <g opacity={aparece(t, T.kuru)}>
          <circle cx={620} cy={860} r={16} fill="#FF6A3A" />
          <Cohete x={620} y={780 - 30 * Math.max(0, Math.sin(t))} s={0.45} t={t} fuego={1} />
        </g>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y el puerto?
        </Texto>
        <Tarjeta x={190} y={1300} w={700} h={110} op={aparece(t, T.guayana)}>
          <Texto x={540} y={1372} size={42} color={C.white}>
            Kurú, Guayana Francesa
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.kuru} x={620} y={860} r={200} color="#FF6A3A" />
    </>
  );
};

// G. Cierre: por eso despegan cerca del ecuador (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
