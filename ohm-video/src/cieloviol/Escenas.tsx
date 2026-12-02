import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cieloviol/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Dispersión de Rayleigh (∝ 1/λ⁴); espectro solar, absorción y sensibilidad de los conos.
export const T = {
  violeta: 0.58, // violeta
  colores: 3.06, // colores
  desvia: 4.25, // desvía
  deberia: 7.49, // debería
  final: 9.02, // final
  atmosfera: 12.00, // atmósfera
  moleculas: 13.31, // moléculas
  corta: 15.42, // corta
  rojo: 18.62, // rojo
  reparten: 19.42, // reparten
  todavia: 22.33, // todavía
  tres: 24.33, // tres
  emite: 27.05, // emite
  absorbe: 29.89, // absorbe
  importante: 32.51, // importante
  culpa2: 33.96, // culpa
  ojos: 34.98, // ojos
  sensibles: 36.58, // sensibles
  claro: 39.20, // claro
  eso: 39.93, // eso
  fin: 41.96, // FIN
};

const VIO = "#8A4AE8";
const AZ = "#4A8AE8";
const ESP = ["#FF3030", "#FF8A20", "#FFE030", "#40E060", "#30B0FF", "#3050FF", "#8A40FF"];

const Cielo: React.FC<{ readonly color: string; readonly t: number }> = ({ color, t }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={color} />
    <circle cx={850} cy={720} r={70} fill="#FFF4C8" />
    <path d="M -60 1400 Q 300 1320 540 1380 Q 800 1440 1140 1360 L 1140 1520 L -60 1520 Z" fill="#2A5A3A" />
    <ellipse cx={300 + 20 * Math.sin(t * 0.4)} cy={900} rx={140} ry={44} fill="#FFFFFF" opacity={0.85} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cielo color={AZ} t={t} />
    <Texto x={540} y={1150} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no es violeta?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.colores], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VIO} />
    </>
  );
};

// B. La luz trae todos los colores y el aire desvía más el azul y el violeta: debería ser violeta + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.colores, T.atmosfera], [1, 1.05])}>
      <Cielo color={aparece(t, T.deberia) > 0.5 ? VIO : "#0B091D"} t={t} />
      {ESP.map((c, i) => (
        <rect key={i} x={200 + i * 97} y={1000} width={97} height={60} fill={c} opacity={aparece(t, T.colores)} />
      ))}
      <Flecha x1={830} y1={1080} x2={900} y2={1200} color={VIO} op={aparece(t, T.desvia)} />
      <Flecha x1={730} y1={1080} x2={780} y2={1200} color={AZ} op={aparece(t, T.desvia)} />
      <Texto x={540} y={1280} size={34} color={C.white} op={aparece(t, T.deberia)}>
        ¿debería ser violeta?
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.atmosfera} texto="quién tiene la culpa: al final" />
    </Lienzo>
  );
};

// C. La luz choca con las moléculas del aire: azul y violeta rebotan mucho más que el rojo y se reparten por el cielo
export const Dispersion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.atmosfera, T.tres], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0B091D" />
        {new Array(16).fill(0).map((_, i) => (
          <circle key={i} cx={200 + random(`m${i}`) * 700} cy={760 + random(`my${i}`) * 500} r={14} fill="#8C88A8" opacity={aparece(t, T.moleculas)} />
        ))}
        <line x1={-60} y1={1000} x2={1140} y2={1000} stroke="#FF5A4A" strokeWidth={10} opacity={aparece(t, T.rojo)} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = -1.2 + i * 0.5;
          return <line key={i} x1={540} y1={1000} x2={540 + Math.cos(a) * 340} y2={1000 + Math.sin(a) * 340} stroke={i % 2 ? AZ : VIO} strokeWidth={8} opacity={aparece(t, T.corta)} />;
        })}
        <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.corta)}>
          onda corta: rebota mucho más
        </Texto>
        <Texto x={540} y={1400} size={32} color="#FF8A7A" op={aparece(t, T.rojo)}>
          el rojo sigue casi recto
        </Texto>
        <Texto x={540} y={760} size={30} color={VIO} op={aparece(t, T.todavia)}>
          y el violeta rebota aún más que el azul
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.reparten} x={540} y={1000} r={300} color={AZ} />
    </>
  );
};

// D. Tres razones: el sol emite menos violeta; parte se absorbe arriba; y lo más importante…
export const Razones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tres, T.culpa2], [1, 1.05])}>
      <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.tres)}>
        3 razones
      </Texto>
      <Medidor x={230} y={820} w={620} valor={0.85 * aparece(t, T.emite)} color={AZ} etiqueta="el sol emite: azul" op={aparece(t, T.emite)} />
      <Medidor x={230} y={940} w={620} valor={0.6 * aparece(t, T.emite)} color={VIO} etiqueta="violeta: menos" op={aparece(t, T.emite)} />
      <g opacity={aparece(t, T.absorbe)}>
        <rect x={160} y={1060} width={760} height={110} rx={24} fill={C.card} stroke={VIO} strokeWidth={4} />
        <Texto x={540} y={1128} size={32} color={C.white}>
          parte se absorbe en lo alto
        </Texto>
      </g>
      <g opacity={aparece(t, T.importante)}>
        <rect x={160} y={1220} width={760} height={110} rx={24} fill={C.card} stroke={C.yellow} strokeWidth={4} />
        <Texto x={540} y={1288} size={34} color={C.yellow}>
          y lo más importante…
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. Tus ojos son mucho menos sensibles al violeta y mezclan todo en un azul claro
export const Ojos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pts = new Array(60).fill(0).map((_, i) => {
    const u = i / 59;
    const v = Math.exp(-((u - 0.6) ** 2) / 0.04);
    return `${180 + 720 * u},${1260 - 300 * v}`;
  });
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.culpa2, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.ojos)} transform="translate(540 760)">
          <path d="M -200 0 Q 0 -140 200 0 Q 0 140 -200 0 Z" fill="#F4F0F0" />
          <circle cx={0} cy={0} r={70} fill={AZ} />
          <circle cx={0} cy={0} r={30} fill="#0A0A14" />
        </g>
        {ESP.slice().reverse().map((c, i) => (
          <rect key={i} x={180 + i * 103} y={1270} width={103} height={30} fill={c} opacity={aparece(t, T.sensibles)} />
        ))}
        <polyline points={pts.join(" ")} fill="none" stroke={C.white} strokeWidth={6} opacity={aparece(t, T.sensibles)} />
        <Texto x={300} y={1230} size={26} color={VIO} op={aparece(t, T.sensibles)}>
          violeta: casi no lo ves
        </Texto>
        <rect x={340} y={1360} width={400} height={80} rx={20} fill="#8AC8FF" opacity={aparece(t, T.claro)} />
        <Texto x={540} y={1412} size={32} color="#1A2A4A" op={aparece(t, T.claro)}>
          azul claro
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ojos} x={540} y={760} tam={80} color={AZ} />
    </>
  );
};

// F. Cierre: por eso el cielo no es violeta (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
