import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Emoji, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gatocajas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Vinke et al. (Utrecht, 2014): gatos de refugio con caja para esconderse se adaptaron antes y con
// menos estrés. Zona termoneutral del gato: ~30-38 °C. Los gatos son mesodepredadores: cazan y también son presa.
export const T = {
  juguete: 2.76, // juguete
  final: 5.96, // final
  cazadores: 10.40, // cazadores
  presas: 11.86, // presas
  escondites: 13.82, // escondites
  vigilar: 16.95, // vigilar
  caja: 18.69, // caja
  entrada: 22.98, // entrada
  carton: 24.36, // cartón
  treinta: 27.42, // treinta
  yp: 29.45, // ¿Y
  holandes: 31.20, // holandés
  adaptaron: 33.89, // adaptaron
  eso: 37.67, // eso
  fin: 39.71, // FIN
};

const FONDO = "#2A2430";

// Caja de cartón abierta; `gato` 0..1 asoma la cabeza
const Caja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly gato?: number; readonly t?: number }> = ({ x, y, s = 1, gato = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g opacity={gato}>
      <Emoji x={0} y={-90 + 6 * Math.sin(t * 2)} s={200}>
        🐱
      </Emoji>
    </g>
    <rect x={-200} y={-60} width={400} height={260} fill="#C8925A" stroke="#8A5A2A" strokeWidth={6} />
    <path d="M -200 -60 L -260 -150 L -60 -150 L 0 -60 Z" fill="#D8A26A" stroke="#8A5A2A" strokeWidth={6} />
    <path d="M 200 -60 L 260 -150 L 60 -150 L 0 -60 Z" fill="#D8A26A" stroke="#8A5A2A" strokeWidth={6} />
    <rect x={-200} y={40} width={400} height={30} fill="#B07A42" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Caja x={540} y={1180} s={1.3} gato={1} t={t} />
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué los gatos aman las cajas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.juguete], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Le compras un juguete caro y prefiere la caja + bucle abierto (el refugio)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.juguete, T.cazadores], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Emoji x={280} y={1180} s={170} op={aparece(t, T.juguete)}>
        🧸
      </Emoji>
      <Tarjeta x={160} y={1310} w={240} h={80} op={aparece(t, T.juguete + 0.4)}>
        <Texto x={280} y={1364} size={36} color={C.yellow}>
          $$$
        </Texto>
      </Tarjeta>
      <Caja x={720} y={1180} gato={aparece(t, T.juguete + 2)} t={t} />
      <BucleAbierto t={t} d={T.final} hasta={T.cazadores} texto="los gatos del refugio: al final" />
    </Lienzo>
  );
};

// C. Cazadores que también son presas: buscan escondites estrechos para vigilar sin ser vistos
export const Instinto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cazadores, T.caja], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={300} y={1000} s={200} op={aparece(t, T.cazadores)}>
          🐈
        </Emoji>
        <Emoji x={760} y={960} s={140} op={aparece(t, T.cazadores + 0.4)}>
          🐭
        </Emoji>
        <Emoji x={760} y={960} s={170} op={aparece(t, T.presas) * (t < T.escondites ? 1 : 0)}>
          🦅
        </Emoji>
        {t >= T.escondites && (
          <g>
            <rect x={560} y={820} width={60} height={520} fill="#5A4A3A" />
            <rect x={900} y={820} width={60} height={520} fill="#5A4A3A" />
            <circle cx={760} cy={1200} r={14} fill={C.yellow} opacity={aparece(t, T.vigilar)} />
            <circle cx={800} cy={1200} r={14} fill={C.yellow} opacity={aparece(t, T.vigilar)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.cazadores)}>
          {t < T.presas ? "son cazadores..." : t < T.escondites ? "...y también presas" : t < T.vigilar ? "buscan escondites estrechos" : "vigilar sin ser vistos"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.presas} x={760} y={960} tam={120} color={C.red} />
    </>
  );
};

// D. La caja: paredes por todos lados y una sola entrada; el cartón aísla y les gustan más de 30 °C
export const Escondite: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.caja, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Caja x={540} y={1100} s={1.2} gato={1} t={t} />
        {t >= T.carton &&
          [0, 1, 2].map((i) => (
            <path key={i} d={`M ${400 + i * 140} ${860 - ((t * 50 + i * 40) % 140)} q 16 -24 0 -48 q -16 -24 0 -48`} stroke={C.orange} strokeWidth={8} fill="none" opacity={0.7} />
          ))}
        <Medidor x={240} y={1420} w={600} valor={interpolate(t, [T.treinta - 0.5, T.treinta + 1], [0.4, 0.85], clamp)} color={C.orange} etiqueta="temperatura" op={aparece(t, T.treinta - 0.5)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.caja)}>
          {t < T.entrada ? "el escondite perfecto" : t < T.carton ? "paredes y una sola entrada" : t < T.treinta ? "el cartón aísla el calor" : "les gustan más de 30 °C"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.carton} x={540} y={1100} r={300} color={C.orange} />
    </>
  );
};

// E. ¿Y el refugio? Estudio holandés: los gatos con caja se adaptaron más rápido y con menos estrés
export const Refugio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a = aparece(t, T.adaptaron);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Caja x={300} y={1120} s={0.8} gato={1} t={t} />
        <Emoji x={780} y={1040} s={200} op={aparece(t, T.holandes)}>
          {a > 0.5 ? "😿" : "🐈"}
        </Emoji>
        <Texto x={300} y={1340} size={40} color={C.yellow} op={a}>
          😌 menos estrés
        </Texto>
        <Texto x={780} y={1340} size={40} color={C.red} op={a}>
          sin caja
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.holandes ? "¿y el refugio?" : t < T.adaptaron ? "un estudio holandés" : "con caja, se adaptaron antes"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.adaptaron} x={300} y={1060} tam={130} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso los gatos aman las cajas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
