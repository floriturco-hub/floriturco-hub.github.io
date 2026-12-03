import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aislamientosismi/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Aislamiento sísmico de base: apoyos de capas de goma y acero (elastoméricos), con núcleo de plomo que disipa energía.
export const T = {
  terremoto: 2.40, // terremoto
  mueven: 4.73, // mueven
  final: 5.67, // final
  cimientos: 9.24, // cimientos
  bloques: 12.87, // bloques
  goma: 14.26, // goma
  mueve: 16.14, // mueve
  deforma: 18.47, // deforma
  despacio: 21.42, // despacio
  barco: 22.47, // barco
  sienten: 25.02, // sienten
  yp: 28.44, // ¿Y
  nucleo: 30.57, // núcleo
  calor: 34.18, // calor
  eso: 35.05, // eso
  fin: 36.95, // FIN
};

const CIELO = "#A8C8E8";
const SUELO = "#7A6A50";

const Edificio: React.FC<{ readonly x: number; readonly base: number; readonly dx?: number; readonly rot?: number }> = ({ x, base, dx = 0, rot = 0 }) => (
  <g transform={`translate(${dx} 0) rotate(${rot} ${x} ${base})`}>
    <rect x={x - 160} y={base - 560} width={320} height={560} fill="#D8D0C0" stroke="#8A8478" strokeWidth={4} />
    {Array.from({ length: 6 }, (_, f) =>
      [0, 1, 2].map((c) => <rect key={`${f}${c}`} x={x - 130 + c * 95} y={base - 530 + f * 88} width={70} height={56} fill="#5A7AA0" />),
    )}
  </g>
);

// Apoyo de goma/acero (capas); `def` deforma en cizalla; `plomo` muestra el núcleo
const Apoyo: React.FC<{ readonly x: number; readonly y: number; readonly def?: number; readonly s?: number; readonly plomo?: number; readonly calor?: number }> = ({ x, y, def = 0, s = 1, plomo = 0, calor = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 7 }, (_, i) => (
      <rect key={i} x={-60 + def * (i / 6)} y={-70 + i * 20} width={120} height={20} fill={i % 2 ? "#2A2A2A" : "#A8A8B0"} />
    ))}
    <path d={`M -16 -70 L 16 -70 L ${16 + def} 70 L ${-16 + def} 70 Z`} fill="#7A7A8A" opacity={plomo} />
    <path d={`M -16 -70 L 16 -70 L ${16 + def} 70 L ${-16 + def} 70 Z`} fill="#FF6A2A" opacity={plomo * calor * 0.8} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <g transform={`translate(${14 * Math.sin(t * 18)} 0)`}>
      <rect x={-80} y={1360} width={1240} height={200} fill={SUELO} />
    </g>
    <Edificio x={540} base={1320} />
    {[420, 540, 660].map((x) => (
      <Apoyo key={x} x={x} y={1340} s={0.3} def={40 * Math.sin(t * 18)} />
    ))}
    <Texto x={540} y={700} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este edificio no tiembla?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.terremoto], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En un terremoto algunos edificios casi no se mueven + bucle abierto (por qué llevan plomo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.terremoto, T.cimientos], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <g transform={`translate(${sacudida(t, T.terremoto).dx * 2} 0)`}>
        <rect x={-80} y={1360} width={1240} height={200} fill={SUELO} />
        <Edificio x={260} base={1360} rot={3 * Math.sin(t * 12) * aparece(t, T.terremoto)} />
      </g>
      <Edificio x={800} base={1320} />
      {[700, 800, 900].map((x) => (
        <Apoyo key={x} x={x} y={1340} s={0.3} def={40 * Math.sin(t * 12) * aparece(t, T.terremoto)} />
      ))}
      <BucleAbierto t={t} d={T.final} hasta={T.cimientos} texto="por qué llevan plomo dentro: al final" />
    </Lienzo>
  );
};

// C. En los cimientos: bloques de capas de goma y acero en vez de pegarlo al suelo
export const Bloques: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cimientos, T.mueve], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2A34" />
        <Texto x={540} y={650} size={42} color={C.white} op={aparece(t, T.cimientos)}>
          el secreto: los cimientos
        </Texto>
        <g opacity={aparece(t, T.bloques)}>
          <Apoyo x={540} y={1040} s={2.4} />
        </g>
        <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.goma)}>
          <Texto x={540} y={1366} size={42} color={C.yellow}>
            capas de goma y acero
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.bloques} x={540} y={1040} tam={90} color={C.white} />
    </>
  );
};

// D. El suelo se mueve rápido, la goma se deforma y el edificio se mueve despacio, como un barco; dentro se siente mucho menos
export const Barco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sx = 40 * Math.sin(t * 16) * aparece(t, T.mueve);
  const bx = 14 * Math.sin(t * 2.5) * aparece(t, T.despacio);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mueve, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-80 + sx} y={1380} width={1240} height={200} fill={SUELO} />
        <Edificio x={540} base={1300} dx={bx} />
        {[420, 540, 660].map((x) => (
          <Apoyo key={x} x={x + sx / 2} y={1340} s={0.4} def={(bx - sx) * aparece(t, T.deforma)} />
        ))}
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.barco)}>
          se mueve despacio, como un barco
        </Texto>
        <g opacity={aparece(t, T.sienten)}>
          <circle cx={540} cy={1060} r={24} fill="#FFD84A" />
          <Texto x={540} y={1180} size={30} color="#1A2440">
            mucho menos
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. ¿Y el plomo? Un núcleo de plomo se deforma y convierte la energía del terremoto en calor
export const Plomo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const def = 50 * Math.sin(t * 6) * aparece(t, T.nucleo);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2A34" />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y el plomo?
        </Texto>
        <Apoyo x={540} y={1040} s={2.4} def={def / 2.4} plomo={aparece(t, T.nucleo)} calor={aparece(t, T.calor)} />
        <g opacity={aparece(t, T.nucleo)}>
          <Cifra x={880} y={780} texto="Pb" sub="plomo" color="#C8C8D8" />
        </g>
        <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.calor)}>
          <Texto x={540} y={1366} size={42} color="#FF8A3A">
            energía → calor
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.calor} x={540} y={1040} n={20} color="#FF8A3A" semilla="plomo" />
      <Onda t={t} d={T.calor} x={540} y={1040} r={240} color="#FF8A3A" />
    </>
  );
};

// F. Cierre: por eso este edificio no tiembla (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
