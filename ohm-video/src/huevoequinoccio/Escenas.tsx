import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Medidor, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/huevoequinoccio/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Mito del huevo en el equinoccio: tradición china del Lichun; Life, 1945.
export const T = {
  dicen: 1.75, // Dicen
  ano: 3.20, // año
  final: 4.07, // final
  mito: 6.54, // mito
  equinoccio: 7.56, // equinoccio
  noche: 9.09, // noche
  gravedad: 10.47, // gravedad
  pie: 12.80, // pie
  pero: 13.38, // Pero
  sol: 14.26, // Sol
  diminuta: 15.42, // diminuta
  truco: 17.67, // truco
  cascara: 18.55, // cáscara
  bultos: 19.93, // bultos
  tripode: 21.89, // trípode
  paciencia: 22.69, // paciencia
  cualquier: 24.95, // cualquier
  ytrad: 26.55, // ¿Y
  china: 27.78, // China
  primavera: 28.87, // primavera
  suerte: 31.34, // suerte
  m1945: 32.11, // 1945
  viajo: 36.22, // viajó
  eso: 37.60, // eso
  fin: 39.49, // FIN
};

const CASCARA = "#F3E3C8";
const MESA = "#6A4A2E";

const Huevo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly op?: number }> = ({ x, y, s = 1, rot = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
    <path d="M 0 -170 C 95 -170 125 -20 120 40 C 115 115 65 150 0 150 C -65 150 -115 115 -120 40 C -125 -20 -95 -170 0 -170 Z" fill={CASCARA} />
    <path d="M -60 -110 C -40 -140 -10 -150 10 -148" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.6} />
    <path d="M 70 60 C 60 110 30 135 0 140" stroke="#D8C2A0" strokeWidth={12} strokeLinecap="round" fill="none" />
  </g>
);

const Mesa: React.FC = () => <rect x={-60} y={1240} width={1200} height={280} fill={MESA} />;

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mesa />
    <Huevo x={540} y={1090} s={1.2} rot={2 * Math.sin(t * 3)} />
    <Texto x={820} y={800} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿este huevo se para solo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dicen], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Dicen que solo pasa un día al año + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dicen, T.mito], [1, 1.05])}>
      <g opacity={aparece(t, T.dicen)}>
        <rect x={290} y={660} width={500} height={520} rx={30} fill={C.white} />
        <rect x={290} y={660} width={500} height={130} rx={30} fill="#E8414F" />
        <Texto x={540} y={750} size={54} color={C.white}>
          1 día
        </Texto>
        <Texto x={540} y={1010} size={200} color="#2A2440">
          1
        </Texto>
      </g>
      <Texto x={540} y={1300} size={40} color={C.yellow} op={aparece(t, T.ano)}>
        ¿solo un día al año?
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.mito} texto="la tradición china: al final" />
    </Lienzo>
  );
};

// C. El mito: en el equinoccio el día y la noche duran igual y la gravedad se equilibra
export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const inclina = interpolate(t, [T.gravedad, T.gravedad + 0.8], [12, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mito, T.pero], [1, 1.05])}>
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.equinoccio)}>
          <Texto x={540} y={672} size={46} color={C.yellow}>
            equinoccio
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.noche - 0.6)}>
          <path d="M 540 760 A 180 180 0 0 0 540 1120 Z" fill="#FFC83D" />
          <path d="M 540 760 A 180 180 0 0 1 540 1120 Z" fill="#2A3A7A" />
          <Texto x={450} y={955} size={34} color="#2A2440">
            día
          </Texto>
          <Texto x={640} y={955} size={34} color={C.white} op={aparece(t, T.noche)}>
            noche
          </Texto>
        </g>
        <g opacity={aparece(t, T.gravedad)} transform={`rotate(${inclina} 540 1250)`}>
          <rect x={290} y={1240} width={500} height={16} rx={8} fill={C.white} />
          <circle cx={330} cy={1210} r={30} fill={C.cyan} />
          <circle cx={750} cy={1210} r={30} fill={C.cyan} />
        </g>
        <path d="M 540 1256 L 510 1320 L 570 1320 Z" fill={C.white} opacity={aparece(t, T.gravedad)} />
        <Texto x={540} y={1420} size={36} color={C.white} op={aparece(t, T.pie)}>
          «la gravedad se equilibra»
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.equinoccio} x={540} y={660} tam={60} color={C.yellow} />
    </>
  );
};

// D. Pero la atracción del Sol sobre un huevo es diminuta y no cambia ese día
export const Sol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pero, T.truco], [1, 1.05])}>
      <circle cx={200} cy={760} r={130} fill="#FFB020" filter="url(#brillo)" opacity={aparece(t, T.sol)} />
      <Huevo x={820} y={800} s={0.5} op={aparece(t, T.pero)} />
      <line x1={340} y1={790} x2={760} y2={800} stroke={C.yellow} strokeWidth={3} strokeDasharray="12 12" opacity={aparece(t, T.sol)} />
      <Medidor x={200} y={1080} w={680} valor={0.012 * aparece(t, T.diminuta)} color={C.yellow} etiqueta="atracción del Sol sobre el huevo" />
      <Texto x={540} y={1210} size={44} color={C.yellow} op={aparece(t, T.diminuta)}>
        diminuta
      </Texto>
      <g opacity={aparece(t, T.diminuta + 0.9)}>
        <Cruz x={540} y={1340} s={44} />
        <Texto x={540} y={1450} size={32} color={C.white}>
          y no cambia en el equinoccio
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. El truco: bultos en la cáscara como un trípode; con paciencia se para cualquier día
export const Cascara: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const zoomIn = aparece(t, T.cascara);
  const verTodo = aparece(t, T.paciencia);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco, T.ytrad], [1, 1.05])}>
        <g opacity={1 - verTodo}>
          <g opacity={zoomIn}>
            <path d="M 140 1000 Q 540 1280 940 1000" fill={CASCARA} />
            {[-1, 0, 1].map((k) => (
              <g key={k} opacity={aparece(t, T.bultos + (k + 1) * 0.2)}>
                <circle cx={540 + k * 150} cy={1150 - Math.abs(k) * 40} r={18} fill="#D8C2A0" />
                <line x1={540 + k * 150} y1={1168 - Math.abs(k) * 40} x2={540 + k * 150} y2={1300} stroke={C.cyan} strokeWidth={6} opacity={aparece(t, T.tripode)} />
              </g>
            ))}
            <rect x={140} y={1300} width={800} height={14} rx={7} fill={C.white} />
            <Texto x={540} y={760} size={40} color={C.white}>
              cáscara vista de cerca
            </Texto>
            <Texto x={540} y={1400} size={38} color={C.cyan} op={aparece(t, T.tripode)}>
              ¡como un trípode!
            </Texto>
          </g>
        </g>
        <g opacity={verTodo}>
          <Mesa />
          <Huevo x={540} y={1090} s={1.1} rot={interpolate(t, [T.paciencia, T.cualquier], [8 * Math.sin(t * 6), 0], clamp)} />
          <Visto x={820} y={820} s={44} op={aparece(t, T.cualquier)} />
          <Texto x={540} y={700} size={40} color={C.yellow} op={aparece(t, T.cualquier)}>
            cualquier día del año
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.cualquier} x={820} y={820} tam={70} color="#3DFFA6" />
    </>
  );
};

// F. ¿Y la tradición? En China, al comenzar la primavera, se paraban huevos para la buena suerte; en 1945 una revista lo contó
export const Tradicion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ytrad, T.eso], [1, 1.05])}>
        <g opacity={interpolate(t, [T.china, T.china + 0.3, T.m1945 - 0.3, T.m1945], [0, 1, 1, 0], clamp)}>
          {[260, 820].map((lx) => (
            <g key={lx} transform={`translate(${lx} ${700 + 10 * Math.sin(t * 2 + lx)})`}>
              <line x1={0} y1={-80} x2={0} y2={-40} stroke="#F0C040" strokeWidth={4} />
              <ellipse cx={0} cy={20} rx={70} ry={60} fill="#E8414F" filter="url(#brillo)" />
              <rect x={-30} y={-48} width={60} height={14} fill="#F0C040" />
              <rect x={-30} y={74} width={60} height={14} fill="#F0C040" />
            </g>
          ))}
          <Texto x={540} y={720} size={48} color={C.yellow}>
            China
          </Texto>
          <Texto x={540} y={860} size={34} color={C.white} op={aparece(t, T.primavera)}>
            al comenzar la primavera
          </Texto>
          {[0, 1, 2].map((i) => (
            <Huevo key={i} x={330 + i * 210} y={1110} s={0.45} op={aparece(t, T.primavera + 0.3 + i * 0.2)} />
          ))}
          <Mesa />
          <Texto x={540} y={1400} size={40} color="#FF6A6A" op={aparece(t, T.suerte)}>
            ¡buena suerte!
          </Texto>
        </g>
        <g opacity={aparece(t, T.m1945)}>
          <Cifra x={540} y={760} texto="1945" w={420} />
          <rect x={360} y={900} width={360} height={460} rx={10} fill={C.white} />
          <rect x={360} y={900} width={360} height={90} fill="#E8414F" />
          <Huevo x={540} y={1160} s={0.55} />
          <Texto x={540} y={1440} size={32} color={C.white} op={aparece(t, T.viajo)}>
            y el mito viajó al equinoccio
          </Texto>
        </g>
      </Lienzo>
      <Particulas t={t} d={T.suerte} x={540} y={1100} n={22} color="#FF6A6A" semilla="suerte" />
      <Onda t={t} d={T.m1945} x={540} y={760} r={300} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso este huevo se para solo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
