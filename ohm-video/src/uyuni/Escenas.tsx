import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/uyuni/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Salar de Uyuni: ~10.582 km², ~3.656 m; relieve < 1 m; calibración de altímetros satelitales (ICESat).
export const T = {
  espejo: 0.87, // espejo
  bolivia: 2.04, // Bolivia
  blanco: 3.20, // blanco
  refleja: 5.20, // refleja
  final: 8.07, // final
  uyuni: 11.49, // Uyuni
  grande: 12.58, // grande
  metros: 14.98, // metros
  plano: 17.24, // plano
  kilometros: 19.27, // kilómetros
  metro2: 21.89, // metro
  lluvias: 23.27, // lluvias
  delgada: 24.29, // delgada
  olas: 26.40, // olas
  planeta: 29.89, // planeta
  usa2: 31.34, // usa
  satelites: 31.93, // Satélites
  calibrar: 34.26, // calibrar
  asi: 35.82, // Así
  fin: 37.82, // FIN
};

const CIELO = "#5A9AE8";
const SAL = "#F4F4F8";

// Salar: espejo = 0 (sal blanca) .. 1 (refleja el cielo)
const Salar: React.FC<{ readonly espejo: number; readonly t: number; readonly persona?: boolean }> = ({ espejo, t, persona = true }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={480} fill={CIELO} />
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${260 + i * 480 + 20 * Math.sin(t * 0.5 + i)} ${720 + i * 60})`}>
        <ellipse cx={0} cy={0} rx={120} ry={40} fill="#FFFFFF" />
        <circle cx={-40} cy={-20} r={40} fill="#FFFFFF" />
        <circle cx={40} cy={-30} r={50} fill="#FFFFFF" />
      </g>
    ))}
    <rect x={-60} y={1040} width={1200} height={480} fill={SAL} />
    <g opacity={espejo}>
      <rect x={-60} y={1040} width={1200} height={480} fill={CIELO} opacity={0.85} />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${260 + i * 480 + 20 * Math.sin(t * 0.5 + i)} ${1360 - i * 60}) scale(1 -1)`}>
          <ellipse cx={0} cy={0} rx={120} ry={40} fill="#FFFFFF" opacity={0.85} />
          <circle cx={-40} cy={-20} r={40} fill="#FFFFFF" opacity={0.85} />
          <circle cx={40} cy={-30} r={50} fill="#FFFFFF" opacity={0.85} />
        </g>
      ))}
    </g>
    {persona ? (
      <>
        <Persona x={540} y={1040} s={0.6} color="#E8414F" />
        <g transform="translate(540 1040) scale(1 -1)" opacity={espejo * 0.7}>
          <Persona x={0} y={0} s={0.6} color="#E8414F" />
        </g>
      </>
    ) : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Salar espejo={1} t={t} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un salar que es espejo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.bolivia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={CIELO} />
    </>
  );
};

// B. En Bolivia, un desierto blanco que en ciertos meses refleja el cielo + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.bolivia, T.uyuni], [1, 1.05])}>
      <Salar espejo={interpolate(t, [T.refleja - 0.3, T.refleja + 0.8], [0, 1], clamp)} t={t} />
      <BucleAbierto t={t} d={T.final} hasta={T.uyuni} texto="quién lo usa, además de turistas: al final" />
    </Lienzo>
  );
};

// C. El Salar de Uyuni: el más grande del mundo, a más de 3.500 m
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.uyuni, T.plano], [1, 1.05])}>
        <Salar espejo={0} t={t} persona={false} />
        <Tarjeta x={190} y={620} w={700} h={120} op={aparece(t, T.uyuni - 0.1)}>
          <Texto x={540} y={700} size={50} color={C.yellow}>
            Salar de Uyuni
          </Texto>
        </Tarjeta>
        <Texto x={540} y={830} size={36} color={C.white} op={aparece(t, T.grande)}>
          el más grande del mundo
        </Texto>
        <Cifra x={540} y={1250} texto="+3.500 m" sub="de altura" op={aparece(t, T.metros - 0.3)} color="#3A6AC8" w={460} />
      </Lienzo>
      <Destello t={t} d={T.uyuni} x={540} y={680} tam={80} color={C.yellow} />
    </>
  );
};

// D. Lo plano: en más de 10.000 km² la altura cambia menos de un metro
export const Plano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.plano, T.lluvias], [1, 1.05])}>
      <Texto x={540} y={680} size={40} color={C.yellow} op={aparece(t, T.plano)}>
        ¡plano!
      </Texto>
      <path d="M 140 1050 L 540 900 L 940 1050 L 540 1200 Z" fill={SAL} opacity={aparece(t, T.kilometros - 0.2)} />
      <Texto x={540} y={1060} size={36} color="#3A3A4A" op={aparece(t, T.kilometros)}>
        +10.000 km²
      </Texto>
      <g opacity={aparece(t, T.metro2)}>
        <line x1={140} y1={1320} x2={940} y2={1320} stroke={C.cyan} strokeWidth={6} />
        <line x1={140} y1={1308} x2={940} y2={1316} stroke={C.yellow} strokeWidth={4} strokeDasharray="12 8" />
        <Texto x={540} y={1400} size={34} color={C.cyan}>
          desnivel: menos de 1 metro
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. En lluvias, una capa delgada de agua lo cubre; sin olas ni desniveles: el espejo natural más grande
export const Espejo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lluvias, T.usa2], [1, 1.05])}>
        <Salar espejo={interpolate(t, [T.delgada, T.olas + 0.5], [0, 1], clamp)} t={t} />
        <Texto x={540} y={660} size={34} color={C.white} op={aparece(t, T.delgada)}>
          una capa delgada de agua
        </Texto>
        <Texto x={540} y={1480} size={34} color={C.yellow} op={aparece(t, T.planeta)}>
          el espejo natural más grande
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.olas + 0.5} x={540} y={1040} r={300} color="#FFFFFF" />
    </>
  );
};

// F. Satélites que miden alturas lo usan para calibrar sus instrumentos
export const Satelite: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.usa2, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={600} fill="#0B091D" />
        <rect x={-60} y={1160} width={1200} height={360} fill={SAL} />
        <g opacity={aparece(t, T.satelites - 0.2)} transform="translate(540 720)">
          <rect x={-200} y={-30} width={140} height={60} fill="#2A5AC8" />
          <rect x={60} y={-30} width={140} height={60} fill="#2A5AC8" />
          <rect x={-50} y={-50} width={100} height={100} rx={10} fill={C.yellow} />
        </g>
        <line x1={540} y1={780} x2={540} y2={1160} stroke="#3DFFA6" strokeWidth={6} strokeDasharray="20 12" strokeDashoffset={-t * 80} opacity={aparece(t, T.satelites)} />
        <Texto x={540} y={1280} size={34} color="#1A1630" op={aparece(t, T.calibrar)}>
          lo usan para calibrar
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.calibrar} x={540} y={1160} tam={70} color="#3DFFA6" />
    </>
  );
};

// G. Cierre: así es el salar que es espejo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
