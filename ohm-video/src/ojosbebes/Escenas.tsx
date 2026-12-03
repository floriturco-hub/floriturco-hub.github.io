import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ojosbebes/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Stanford (2016), 192 recién nacidos: ~2/3 ojos cafés, ~1/5 azules; la melanina del iris aumenta en el primer año.
export const T = {
  casi: 2.18, // Casi
  final: 4.14, // final
  mayoria: 5.82, // mayoría
  melanina: 8.36, // melanina
  iris: 9.13, // iris
  piel: 10.62, // piel
  mucha: 11.35, // Mucha
  cafes: 12.69, // cafés
  poca: 13.60, // poca
  azules: 14.11, // azules
  nacer: 15.05, // nacer
  oscureciendo: 18.69, // oscureciendo
  luz: 20.76, // luz
  mito: 23.93, // mito
  pero: 24.62, // Pero
  stanford: 26.18, // Stanford
  doscientos: 27.20, // doscientos
  cinco: 29.82, // cinco
  ym: 31.52, // ¿Y
  dos: 32.62, // Dos
  cafes2: 34.33, // cafés
  eso: 35.20, // eso
  fin: 38.04, // FIN
};

const AZUL = "#4A9AE8";
const CAFE = "#7A4A22";
const PIEL = "#F4C8A0";

const Ojo: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly iris: string; readonly op?: number; readonly t?: number }> = ({ x, y, r = 120, iris, op = 1, t = 0 }) => (
  <g opacity={op}>
    <ellipse cx={x} cy={y} rx={r * 1.6} ry={r} fill="#FFFFFF" />
    <circle cx={x + 6 * Math.sin(t)} cy={y} r={r * 0.72} fill={iris} />
    <circle cx={x + 6 * Math.sin(t)} cy={y} r={r * 0.32} fill="#111111" />
    <circle cx={x - r * 0.2 + 6 * Math.sin(t)} cy={y - r * 0.25} r={r * 0.12} fill="#FFFFFF" />
  </g>
);

// Cara de bebé con ojos de color `iris`
const Bebe: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly iris: string; readonly t: number; readonly op?: number }> = ({ x, y, s = 1, iris, t, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <circle cx={0} cy={0} r={230} fill={PIEL} />
    <path d="M -30 -228 q 30 -40 50 -10" stroke="#C89060" strokeWidth={10} fill="none" strokeLinecap="round" />
    <Ojo x={-85} y={-20} r={42} iris={iris} t={t} />
    <Ojo x={85} y={-20} r={42} iris={iris} t={t} />
    <ellipse cx={-140} cy={70} rx={38} ry={22} fill="#FF9AAA" opacity={0.6} />
    <ellipse cx={140} cy={70} rx={38} ry={22} fill="#FF9AAA" opacity={0.6} />
    <path d="M -40 100 Q 0 135 40 100" stroke="#B05050" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Bebe x={540} y={1030} s={1.3} iris={AZUL} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿los bebés nacen con ojos azules?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.casi], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AZUL} />
    </>
  );
};

// B. Casi todos lo hemos escuchado + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.casi, T.melanina], [1, 1.05])}>
      <Bebe x={540} y={1050} s={1} iris={AZUL} t={t} />
      <Texto x={540} y={700} size={40} color={C.white} op={aparece(t, T.casi)}>
        «todos nacen con ojos azules»
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.melanina} texto="el color de la mayoría: al final" />
    </Lienzo>
  );
};

// C. El color depende de la melanina del iris: mucha da cafés; muy poca, azules
export const Melanina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const nivel = interpolate(t, [T.mucha, T.cafes, T.poca, T.azules], [0.5, 0.95, 0.95, 0.12], clamp);
  const iris = nivel > 0.5 ? CAFE : AZUL;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.melanina, T.nacer], [1, 1.05])}>
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.melanina)}>
          <Texto x={540} y={672} size={46} color={C.yellow}>
            melanina
          </Texto>
        </Tarjeta>
        <Ojo x={540} y={940} r={140} iris={t < T.mucha ? "#8A7A5A" : iris} op={aparece(t, T.iris)} t={t} />
        <Texto x={540} y={1130} size={30} color={C.white} op={aparece(t, T.piel)}>
          el mismo pigmento de la piel
        </Texto>
        <Medidor x={200} y={1250} w={680} valor={nivel * aparece(t, T.mucha)} color={iris} etiqueta="melanina en el iris" />
        <Texto x={540} y={1390} size={40} color={iris === CAFE ? "#C88A4A" : AZUL} op={aparece(t, T.cafes)}>
          {t < T.azules ? "mucha: cafés" : "muy poca: azules"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.azules} x={540} y={940} tam={80} color={AZUL} />
    </>
  );
};

// D. Algunos bebés nacen con poca y sus ojos claros se oscurecen en el primer año, cuando la luz activa a las células
export const Oscurece: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.oscureciendo, T.luz + 1], [0, 1], clamp);
  const iris = k < 0.33 ? AZUL : k < 0.66 ? "#6A8A7A" : "#9A6A3A";
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nacer, T.pero], [1, 1.05])}>
        <Bebe x={540} y={980} s={0.95} iris={iris} t={t} op={aparece(t, T.nacer)} />
        <g opacity={aparece(t, T.oscureciendo)}>
          <rect x={200} y={1300} width={680} height={20} rx={10} fill="#2A2440" />
          <rect x={200} y={1300} width={680 * k} height={20} rx={10} fill={C.yellow} />
          <Texto x={200} y={1280} size={28} color={C.white} anchor="start">
            nacer
          </Texto>
          <Texto x={880} y={1280} size={28} color={C.white} anchor="end">
            1 año
          </Texto>
        </g>
        <g opacity={aparece(t, T.luz)}>
          <circle cx={900} cy={680} r={60} fill={C.yellow} filter="url(#brillo)" />
          <Texto x={540} y={680} size={34} color={C.yellow}>
            la luz activa las células
          </Texto>
        </g>
        <Texto x={540} y={1420} size={36} color="#FF6A6A" op={aparece(t, T.mito)}>
          de ahí viene el mito
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.luz} x={540} y={960} r={300} color={C.yellow} />
    </>
  );
};

// E. Stanford, casi 200 recién nacidos: solo 1 de cada 5 tenía ojos azules; la mayoría, 2 de cada 3, cafés
export const Estudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.eso], [1, 1.05])}>
        <Texto x={540} y={650} size={42} color={C.white} op={aparece(t, T.stanford)}>
          estudio de Stanford
        </Texto>
        <Cifra x={540} y={810} texto="~200" sub="recién nacidos" op={aparece(t, T.doscientos)} w={460} />
        {Array.from({ length: 15 }, (_, i) => {
          const azul = i < 3;
          const cafe = i >= 5;
          const col = azul ? AZUL : cafe ? CAFE : "#8A9A6A";
          const d = azul ? T.cinco : T.dos;
          return <Ojo key={i} x={200 + (i % 5) * 170} y={1020 + Math.floor(i / 5) * 120} r={36} iris={col} op={aparece(t, d + (i % 5) * 0.05)} />;
        })}
        <Texto x={540} y={1380} size={38} color={AZUL} op={aparece(t, T.cinco) * (1 - aparece(t, T.dos))}>
          solo 1 de cada 5: azules
        </Texto>
        <Texto x={540} y={1380} size={40} color="#C88A4A" op={aparece(t, T.dos)}>
          2 de cada 3: ¡cafés!
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.cafes2} x={540} y={1140} n={24} color="#C88A4A" semilla="cafes" />
    </>
  );
};

// F. Cierre: por eso no todos los bebés nacen con ojos azules (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
