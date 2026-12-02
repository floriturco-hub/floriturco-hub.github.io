import { interpolate, random } from "remotion";
import { Destello, Rayos } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/canocristales/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Caño Cristales (Meta): Macarenia clavigera, endémica; temporada de visitas jun-nov.
export const T = {
  rojo: 1.02, // rojo
  colombia: 2.11, // Colombia
  colores: 8.14, // colores
  final: 9.09, // final
  cano: 11.71, // Caño
  macarena: 13.89, // Macarena
  meta: 14.84, // Meta
  tenida: 16.80, // teñida
  planta: 17.82, // planta
  rocas: 19.78, // rocas
  zona: 22.18, // zona
  clara: 23.56, // clara
  sol: 25.02, // sol
  intenso: 27.96, // intenso
  amarillo2: 29.05, // amarillo
  verde2: 30.55, // verde
  azul2: 32.58, // azul
  negro: 33.89, // negro
  verlo2: 35.85, // verlo
  junio: 36.87, // junio
  noviembre: 37.38, // noviembre
  justo: 39.34, // justo
  eso: 40.29, // eso
  fin: 41.82, // FIN
};

const ROJO = "#E8284A";
const COLS = [ROJO, "#F0C840", "#4AC860", "#3A8AE8", "#1A1A22"];

// Río visto desde arriba con manchas de color; k = intensidad del rojo
const Rio: React.FC<{ readonly y: number; readonly k?: number; readonly t: number; readonly op?: number }> = ({ y, k = 1, t, op = 1 }) => (
  <g opacity={op}>
    <path d={`M -60 ${y - 180} Q 300 ${y - 260} 540 ${y - 150} Q 800 ${y - 60} 1140 ${y - 160} L 1140 ${y + 200} Q 800 ${y + 300} 540 ${y + 180} Q 300 ${y + 80} -60 ${y + 200} Z`} fill="#3A8AE8" opacity={0.7} />
    {new Array(26).fill(0).map((_, i) => {
      const c = COLS[i % 5];
      const x = 40 + random(`rx${i}`) * 1000;
      const yy = y - 120 + random(`ry${i}`) * 260 + 4 * Math.sin(t * 2 + i);
      return <ellipse key={i} cx={x} cy={yy} rx={30 + random(`rr${i}`) * 50} ry={14 + random(`rh${i}`) * 18} fill={c} opacity={c === ROJO ? k : 0.85} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Rio y={1030} t={t} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este río es rojo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.colombia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROJO} />
    </>
  );
};

// B. En Colombia: un río de rojo, amarillo, verde y azul: el río de los cinco colores + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.colombia, T.cano], [1, 1.05])}>
      <Rio y={1000} t={t} />
      <Tarjeta x={140} y={1260} w={800} h={110} op={aparece(t, T.colores)}>
        <Texto x={540} y={1330} size={40} color={C.yellow}>
          el río de los cinco colores
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.cano} texto="en qué meses puedes verlo: al final" />
    </Lienzo>
  );
};

// C. Caño Cristales, Serranía de La Macarena, en el Meta
export const Lugar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cano, T.tenida], [1, 1.05])}>
        <Tarjeta x={190} y={620} w={700} h={120} op={aparece(t, T.cano - 0.1)}>
          <Texto x={540} y={700} size={52} color={ROJO}>
            Caño Cristales
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.macarena)}>
          <path d="M 140 1300 L 340 950 L 480 1120 L 640 880 L 940 1300 Z" fill="#2A5A3A" />
          <Texto x={540} y={1380} size={32} color={C.white}>
            Serranía de La Macarena
          </Texto>
        </g>
        <g opacity={aparece(t, T.meta)} transform="translate(640 860)">
          <path d="M 0 0 C -40 -40 -40 -100 0 -100 C 40 -100 40 -40 0 0 Z" fill={ROJO} />
          <circle cx={0} cy={-66} r={14} fill="#FFFFFF" />
          <Texto x={110} y={-50} size={34} color={C.yellow}>
            Meta
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.meta} x={640} y={800} tam={60} color={ROJO} />
    </>
  );
};

// D. No es agua teñida: es una planta acuática pegada a las rocas, que solo existe aquí
export const Planta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tenida, T.clara], [1, 1.05])}>
      <g opacity={aparece(t, T.tenida)}>
        <Texto x={540} y={680} size={36} color={C.white}>
          agua teñida
        </Texto>
        <Cruz x={540} y={668} s={50} />
      </g>
      <rect x={140} y={1180} width={800} height={160} rx={30} fill="#5A5668" opacity={aparece(t, T.rocas - 0.2)} />
      {new Array(12).fill(0).map((_, i) => (
        <path key={i} d={`M ${200 + i * 62} 1190 Q ${180 + i * 62 + 20 * Math.sin(t * 2 + i)} 1060 ${210 + i * 62} ${960 + 20 * (i % 3)}`} stroke={ROJO} strokeWidth={14} fill="none" strokeLinecap="round" opacity={aparece(t, T.planta)} />
      ))}
      <Texto x={540} y={860} size={36} color={ROJO} op={aparece(t, T.planta)}>
        una planta acuática
      </Texto>
      <Texto x={540} y={1420} size={32} color={C.yellow} op={aparece(t, T.zona)}>
        solo existe en esta zona
      </Texto>
    </Lienzo>
  );
};

// E. Con agua clara y poco profunda y sol fuerte, la planta se pone de un rojo intenso
export const Sol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.sol, T.intenso + 0.3], [0.3, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.clara, T.amarillo2], [1, 1.05])}>
        <g opacity={aparece(t, T.sol - 0.2)}>
          <circle cx={820} cy={720} r={70} fill={C.yellow} />
          <Rayos x={820} y={720} t={t} n={10} largo={90} color={C.yellow} id="cc" op={0.6} />
        </g>
        <rect x={140} y={1000} width={800} height={160} fill="#6AC8FF" opacity={0.35 * aparece(t, T.clara)} />
        <rect x={140} y={1160} width={800} height={120} rx={20} fill="#5A5668" />
        {new Array(12).fill(0).map((_, i) => (
          <path key={i} d={`M ${200 + i * 62} 1170 Q ${180 + i * 62 + 15 * Math.sin(t * 2 + i)} 1090 ${210 + i * 62} 1020`} stroke={ROJO} strokeWidth={14} fill="none" strokeLinecap="round" opacity={k} />
        ))}
        <Texto x={540} y={900} size={34} color="#BFE8FF" op={aparece(t, T.clara)}>
          agua clara y poco profunda
        </Texto>
        <Texto x={540} y={1380} size={40} color={ROJO} op={aparece(t, T.intenso)}>
          ¡rojo intenso!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.intenso} x={540} y={1090} tam={80} color={ROJO} />
    </>
  );
};

// F. Amarillo: arena; verde: algas y musgos; azul: el agua; negro: las rocas
export const Colores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const items: [string, string, number][] = [
    ["rojo: la planta", ROJO, T.amarillo2 - 0.3],
    ["amarillo: la arena", COLS[1], T.amarillo2],
    ["verde: algas y musgos", COLS[2], T.verde2],
    ["azul: el agua", COLS[3], T.azul2],
    ["negro: las rocas", "#8C88A8", T.negro],
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.amarillo2, T.verlo2], [1, 1.05])}>
      {items.map(([txt, col, d], i) => (
        <g key={txt} opacity={aparece(t, d)}>
          <circle cx={230} cy={720 + i * 150} r={50} fill={col === "#8C88A8" ? "#1A1A22" : col} stroke="#5A5288" strokeWidth={4} />
          <Texto x={320} y={735 + i * 150} size={38} color={col} anchor="start">
            {txt}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// G. ¿Cuándo verlo? Entre junio y noviembre, cuando el nivel del agua es el justo
export const Meses: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const meses = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.verlo2, T.eso], [1, 1.06])}>
        {meses.map((m, i) => {
          const on = i >= 5 && i <= 10;
          return (
            <g key={i} opacity={aparece(t, T.verlo2 + i * 0.04)}>
              <rect x={150 + (i % 4) * 200} y={720 + Math.floor(i / 4) * 200} width={160} height={160} rx={24} fill={on && t > T.junio ? ROJO : C.card} stroke={C.cardBorder} strokeWidth={2} />
              <Texto x={230 + (i % 4) * 200} y={820 + Math.floor(i / 4) * 200} size={60} color={on && t > T.junio ? "#FFFFFF" : C.grey}>
                {m}
              </Texto>
            </g>
          );
        })}
        <Texto x={540} y={1400} size={36} color={C.yellow} op={aparece(t, T.noviembre)}>
          de junio a noviembre
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.noviembre} x={540} y={1020} tam={90} color={ROJO} />
    </>
  );
};

// H. Cierre: por eso este río es rojo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
