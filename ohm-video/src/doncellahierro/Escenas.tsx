import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/doncellahierro/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Johann Philipp Siebenkees (1793) narró una supuesta ejecución en Núremberg en 1515, sin
// documentos. Los ejemplares de museo (p. ej. el de Núremberg, destruido en 1944) se montaron en el siglo XIX con piezas sueltas.
export const T = {
  seguro: 2.40, // Seguro
  sarcofago: 3.75, // sarcófago
  final: 7.20, // final
  prueba: 10.98, // prueba
  setecientos: 14.62, // setecientos
  escritor: 16.80, // escritor
  nuremberg: 19.53, // Núremberg
  documentos: 21.67, // documentos
  gusto: 24.11, // gustó
  diecinueve: 25.24, // diecinueve
  yp: 28.44, // ¿Y
  fabricaron: 30.04, // fabricaron
  piezas: 31.71, // piezas
  atraer: 34.47, // atraer
  eso: 35.93, // eso
  fin: 38.47, // FIN
};

const FONDO = "#241E24";

// Doncella de hierro (sarcófago con cara y puertas con pinchos); `abre` 0..1 abre las puertas
const Doncella: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly abre?: number; readonly piezas?: number }> = ({ x, y, s = 1, abre = 0, piezas = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 -260 Q -150 -320 0 -340 Q 150 -320 120 -260 L 140 200 L -140 200 Z" fill="#5A5A60" stroke="#3A3A40" strokeWidth={8} />
    <ellipse cx={0} cy={-270} rx={50} ry={60} fill="#7A7A80" />
    <circle cx={-18} cy={-280} r={7} fill="#222" />
    <circle cx={18} cy={-280} r={7} fill="#222" />
    <path d="M -15 -245 Q 0 -238 15 -245" stroke="#222" strokeWidth={4} fill="none" />
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * 140} 0) scale(${1 - abre * 0.85 * 1} 1) translate(${-l * 140} 0)`}>
        <rect x={l < 0 ? -140 : 0} y={-200} width={140} height={400} fill="#6A6A70" stroke="#3A3A40" strokeWidth={6} />
        {abre > 0.2 && Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${l * (30 + (i % 3) * 40)} ${-170 + Math.floor(i / 3) * 90} l ${-l * 26} 8 l ${l * 26} 8 Z`} fill="#C8C8D0" />)}
      </g>
    ))}
    {piezas > 0 && (
      <g stroke={C.yellow} strokeWidth={5} strokeDasharray="14 10" fill="none" opacity={piezas}>
        <line x1={-140} y1={-60} x2={140} y2={-60} />
        <line x1={-140} y1={80} x2={140} y2={80} />
        <line x1={0} y1={-200} x2={0} y2={200} />
      </g>
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Doncella x={460} y={1140} s={1.05} abre={0.5} />
    <Texto x={860} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la doncella de hierro existió?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.seguro], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Un sarcófago lleno de pinchos donde encerraban a la víctima + bucle abierto (de dónde salieron las de los museos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.seguro, T.prueba], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Doncella x={540} y={1140} s={1.05} abre={interpolate(t, [T.sarcofago, T.sarcofago + 1], [0, 1], clamp) * (1 - interpolate(t, [T.sarcofago + 2, T.sarcofago + 2.6], [0, 1], clamp))} />
      <BucleAbierto t={t} d={T.final} hasta={T.prueba} texto="de dónde salieron las de los museos: al final" />
    </Lienzo>
  );
};

// C. Ninguna prueba en la Edad Media. Primera mención: 1793, un escritor alemán, una supuesta ejecución en Núremberg siglos antes
export const Mencion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.prueba, T.documentos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.setecientos ? (
          <g>
            <Emoji x={540} y={1020} s={200}>
              🏰
            </Emoji>
            <Cruz x={540} y={1020} s={120} op={aparece(t, T.prueba + 0.4)} />
          </g>
        ) : (
          <g>
            <rect x={300} y={860} width={480} height={360} rx={12} fill="#E8D8B0" />
            <line x1={540} y1={860} x2={540} y2={1220} stroke="#B8A880" strokeWidth={6} />
            {Array.from({ length: 6 }, (_, i) => (
              <line key={i} x1={330} y1={910 + i * 45} x2={510} y2={910 + i * 45} stroke="#8A7A5A" strokeWidth={5} />
            ))}
            <Texto x={660} y={1050} size={60} color="#5A3A2A">
              1793
            </Texto>
            <Emoji x={860} y={900} s={90} op={aparece(t, T.escritor)}>
              ✍️
            </Emoji>
            <Texto x={540} y={1330} size={40} color={C.grey} op={aparece(t, T.nuremberg)}>
              «Núremberg, 1515»
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.prueba)}>
          {t < T.setecientos ? "ninguna prueba en la Edad Media" : t < T.escritor ? "primera mención: 1793" : t < T.nuremberg ? "un escritor alemán" : "contaba una ejecución siglos antes"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.setecientos} x={660} y={1040} tam={110} color={C.yellow} />
    </>
  );
};

// D. Sin documentos; pero la historia gustó y en el siglo XIX museos y coleccionistas querían una
export const Fama: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.documentos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.gusto ? (
          <g>
            <Emoji x={540} y={1020} s={200}>
              📂
            </Emoji>
            <Texto x={540} y={1240} size={60} color={C.red} op={aparece(t, T.documentos + 0.4)}>
              vacío
            </Texto>
          </g>
        ) : (
          <g>
            <Emoji x={300} y={1000} s={160} op={aparece(t, T.gusto)}>
              😱
            </Emoji>
            <Emoji x={760} y={1000} s={160} op={aparece(t, T.diecinueve + 0.8)}>
              🏛️
            </Emoji>
            <Emoji x={540} y={1250} s={110} op={aparece(t, T.diecinueve + 1.4)}>
              💰
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.documentos)}>
          {t < T.gusto ? "ningún documento lo confirmaba" : t < T.diecinueve ? "pero la historia gustó" : "siglo XIX: todos querían una"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.diecinueve + 0.8} x={760} y={1000} r={200} color={C.yellow} />
    </>
  );
};

// E. ¿Y las de los museos? Se fabricaron entonces juntando piezas viejas, para atraer al público
export const Museos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Doncella x={540} y={1120} s={0.95} abre={0.4} piezas={aparece(t, T.piezas)} />
        {t >= T.atraer &&
          [0, 1, 2, 3].map((i) => (
            <Emoji key={i} x={150 + i * 260} y={1400} s={70}>
              {i % 2 ? "🧑" : "👩"}
            </Emoji>
          ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.fabricaron ? "¿y las de los museos?" : t < T.piezas ? "se fabricaron en el siglo XIX" : t < T.atraer ? "juntando piezas viejas" : "para atraer al público"}
        </Texto>
        <Tarjeta x={290} y={780} w={500} h={90} op={aparece(t, T.fabricaron)}>
          <Texto x={540} y={838} size={40} color={C.yellow}>
            🔧 un montaje
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.piezas} x={540} y={1100} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso la doncella de hierro nunca existió (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
