import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/maydaysos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). «Mayday» (Frederick Mockford, Croydon, 1923) ← francés m'aidez; SOS (···−−−···) elegido por ser fácil en Morse,
// no es un acrónimo.
export const T = {
  avion: 2.07, // avión
  repite: 3.64, // repite
  final: 6.47, // final
  sos: 8.36, // SOS
  londres: 11.20, // Londres
  ingleses: 14.54, // ingleses
  operador: 16.36, // operador
  maidez: 19.71, // m'aidez
  tres: 21.75, // tres
  conversacion: 23.78, // conversación
  morse: 25.45, // Morse
  puntos: 28.87, // puntos
  yp: 32.80, // ¿Y
  salven: 35.71, // salven
  facil: 38.26, // fácil
  eso: 39.53, // eso
  fin: 40.87, // FIN
};

const CABINA = "#1E2636";

// Radio con ondas
const Radio: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly on?: number }> = ({ x, y, t, on = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-140} y={-80} width={280} height={160} rx={20} fill="#3A3A44" />
    <circle cx={-70} cy={0} r={44} fill="#2A2A30" stroke="#5A5A64" strokeWidth={6} />
    <rect x={10} y={-30} width={100} height={20} rx={6} fill="#6AE07A" opacity={on} />
    <line x1={100} y1={-80} x2={140} y2={-200} stroke="#8A8A94" strokeWidth={6} />
    {[0, 1, 2].map((i) => {
      const k = (t * 1.2 + i / 3) % 1;
      return <path key={i} d={`M ${140 - 40 - 60 * k} ${-200 - 30 - 40 * k} Q 140 ${-200 - 60 - 60 * k} ${140 + 40 + 60 * k} ${-200 - 30 - 40 * k}`} fill="none" stroke={C.yellow} strokeWidth={5} opacity={on * (1 - k)} />;
    })}
  </g>
);

// Código Morse SOS (···−−−···) hasta `n` símbolos
const Morse: React.FC<{ readonly y: number; readonly n: number }> = ({ y, n }) => {
  const s = [0, 0, 0, 1, 1, 1, 0, 0, 0];
  let x = 150;
  return (
    <g>
      {s.map((v, i) => {
        const el = v ? <rect key={i} x={x} y={y - 14} width={70} height={28} rx={14} fill={C.yellow} opacity={i < n ? 1 : 0.15} /> : <circle key={i} cx={x + 14} cy={y} r={14} fill={C.yellow} opacity={i < n ? 1 : 0.15} />;
        x += (v ? 70 : 28) + (i % 3 === 2 ? 46 : 22);
        return el;
      })}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CABINA} />
    <path d="M -60 560 L 1140 560 L 980 800 L 100 800 Z" fill="#3A5A8A" />
    <Radio x={540} y={1200} t={t} />
    <Texto x={540} y={960} size={70} color="#FF6A5A">
      MAYDAY
    </Texto>
    <Texto x={880} y={1180} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué gritan Mayday?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.avion], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FF6A5A" />
    </>
  );
};

// B. Un avión en peligro: Mayday tres veces por la radio + bucle abierto (lo que no significa SOS)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.avion, T.londres], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CABINA} />
      <Radio x={540} y={1250} t={t} />
      {[0, 1, 2].map((i) => (
        <Texto key={i} x={540} y={820 + i * 100} size={56} color="#FF6A5A" op={aparece(t, T.repite + 0.4 + i * 0.25)}>
          MAYDAY
        </Texto>
      ))}
      <BucleAbierto t={t} d={T.final} hasta={T.londres} texto="lo que no significa SOS: al final" />
    </Lienzo>
  );
};

// C. 1923, Londres: palabra de socorro para pilotos ingleses y franceses; Mayday suena como m'aidez, «ayúdenme»
export const Origen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.londres, T.morse], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A4458" />
        <g opacity={aparece(t, T.londres)}>
          <Cifra x={540} y={700} texto="1923" sub="Londres" color={C.white} />
        </g>
        <g opacity={aparece(t, T.ingleses)}>
          <rect x={160} y={860} width={240} height={150} fill="#2A3A8A" />
          <path d="M 160 860 L 400 1010 M 400 860 L 160 1010" stroke={C.white} strokeWidth={22} />
          <path d="M 280 860 L 280 1010 M 160 935 L 400 935" stroke="#D83A3A" strokeWidth={22} />
          <rect x={680} y={860} width={80} height={150} fill="#2A4AB8" />
          <rect x={760} y={860} width={80} height={150} fill={C.white} />
          <rect x={840} y={860} width={80} height={150} fill="#D83A3A" />
        </g>
        <Tarjeta x={140} y={1100} w={800} h={110} op={aparece(t, T.maidez)}>
          <Texto x={540} y={1170} size={44} color={C.yellow}>
            Mayday ≈ m'aidez: ayúdenme
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1320} size={38} color={C.white} op={aparece(t, T.tres)}>
          ×3 para no confundirla
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.maidez} x={540} y={1150} tam={80} color={C.yellow} />
    </>
  );
};

// D. En código Morse: SOS = tres puntos, tres rayas, tres puntos, imposible de confundir
export const SOS: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.floor(interpolate(t, [T.puntos - 0.4, T.yp - 0.4], [0, 9], clamp));
  return (
    <Lienzo zoom={interpolate(t, [T.morse, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1A1A20" />
      <Texto x={540} y={680} size={44} color={C.white} op={aparece(t, T.morse)}>
        código Morse
      </Texto>
      <Texto x={540} y={940} size={150} color={C.yellow} op={aparece(t, T.morse + 1)}>
        SOS
      </Texto>
      <Morse y={1180} n={n} />
      <Texto x={540} y={1400} size={38} color={C.white} op={aparece(t, T.yp - 1)}>
        imposible de confundir
      </Texto>
    </Lienzo>
  );
};

// E. ¿Y lo que no significa? SOS no es «salven nuestras almas»: se eligió por ser fácil en Morse
export const NoSignifica: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A1A20" />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y lo que no significa?
        </Texto>
        <g opacity={aparece(t, T.salven)}>
          <Texto x={540} y={900} size={46} color={C.white}>
            «salven nuestras almas»
          </Texto>
          <Cruz x={540} y={885} s={120} />
        </g>
        <Morse y={1120} n={9} />
        <Tarjeta x={190} y={1260} w={700} h={110} op={aparece(t, T.facil)}>
          <Texto x={540} y={1330} size={42} color={C.yellow}>
            solo por ser fácil en Morse
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.facil} x={540} y={1120} r={260} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso gritan Mayday (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
