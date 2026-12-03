import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pelomojado/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Cutícula del pelo: escamas que dispersan la luz. El agua (n≈1,33, cercano a la queratina
// ≈1,55) reduce la reflexión superficial y la luz penetra y se absorbe. El frizz: puentes de hidrógeno desiguales en la queratina.
export const T = {
  mojado: 2.18, // mojado
  final: 5.60, // final
  escamas: 10.26, // escamas
  rebotan: 12.95, // rebotan
  mojarse: 17.09, // mojarse
  rellena: 19.71, // rellena
  entra: 23.24, // entra
  pigmento: 24.87, // pigmento
  arena: 26.95, // arena
  yp: 30.35, // ¿Y
  enlaces: 32.87, // enlaces
  encrespa: 37.05, // encrespa
  eso: 37.96, // eso
  fin: 39.34, // FIN
};

const FONDO = "#1E1A2A";
const RUBIO = "#E8C86A";
const OSCURO = "#8A6A2A";

// Mechón: `m` 0 seco .. 1 mojado; `frizz` 0..1
const Mechon: React.FC<{ readonly x: number; readonly m: number; readonly frizz?: number; readonly t?: number }> = ({ x, m, frizz = 0, t = 0 }) => {
  const col = m > 0.5 ? OSCURO : RUBIO;
  return (
    <g>
      {Array.from({ length: 9 }, (_, i) => {
        const dx = (i - 4) * 18;
        const w = frizz * 40 * Math.sin(i * 1.7 + t);
        return <path key={i} d={`M ${x + dx} 760 C ${x + dx + w} 960 ${x + dx - w} 1160 ${x + dx + w * 1.5} 1380`} stroke={col} strokeWidth={10} fill="none" strokeLinecap="round" />;
      })}
      {m < 0.5 && <path d={`M ${x - 60} 900 L ${x + 60} 900`} stroke="#FFFFFF" strokeWidth={6} opacity={0.5} />}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Mechon x={330} m={0} />
    <Mechon x={750} m={1} />
    {Array.from({ length: 5 }, (_, i) => (
      <path key={i} d={`M ${720 + i * 15} ${800 + ((t * 120 + i * 90) % 600)} q -10 18 0 26 q 10 -8 0 -26 Z`} fill={C.cyan} />
    ))}
    <Texto x={540} y={700} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se oscurece tu pelo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mojado], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. El pelo mojado se ve más oscuro, aunque sea rubio + bucle abierto (por qué se encrespa con humedad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mojado, T.escamas], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Texto x={330} y={1460} size={38} color={RUBIO} op={aparece(t, T.mojado)}>
        seco
      </Texto>
      <Texto x={750} y={1460} size={38} color={OSCURO} op={aparece(t, T.mojado + 0.4)}>
        mojado
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.escamas} texto="por qué se encrespa: al final" />
    </Lienzo>
  );
};

// Superficie del pelo de cerca: escamas; `agua` 0..1
const Escamas: React.FC<{ readonly agua: number }> = ({ agua }) => (
  <g>
    <rect x={-60} y={1060} width={1200} height={200} fill={agua > 0.5 ? OSCURO : RUBIO} />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M ${-60 + i * 100} 1060 l 100 -24 l 0 24 Z`} fill={agua > 0.5 ? "#A8843A" : "#F8D88A"} />
    ))}
    <rect x={-60} y={1000} width={1200} height={64} fill={C.cyan} opacity={0.5 * agua} />
  </g>
);

// C. Escamas diminutas: secas, rebotan la luz en todas direcciones y se ve claro y brillante
export const Seco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.escamas, T.mojarse], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Escamas agua={0} />
        {t > T.rebotan &&
          [-1, -0.4, 0.3, 1].map((d, i) => {
            const p = ((t - T.rebotan) * 0.8 + i / 4) % 1;
            const x = 540 + d * 40;
            return p < 0.5 ? (
              <line key={i} x1={x - 200} y1={700} x2={x - 200 + (p / 0.5) * 200} y2={700 + (p / 0.5) * 340} stroke={C.yellow} strokeWidth={6} />
            ) : (
              <line key={i} x1={x} y1={1040} x2={x + d * 300 * ((p - 0.5) / 0.5)} y2={1040 - 300 * ((p - 0.5) / 0.5)} stroke={C.yellow} strokeWidth={6} />
            );
          })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.escamas)}>
          {t < T.rebotan ? "escamas diminutas" : "secas, rebotan la luz"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.rebotan} x={540} y={1040} tam={110} color={C.yellow} />
    </>
  );
};

// D. Mojado, el agua rellena los huecos: la luz entra y el pigmento la absorbe; igual la arena y la ropa mojadas
export const Mojado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const agua = aparece(t, T.rellena - 0.6);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mojarse, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.arena ? (
          <g>
            <Escamas agua={agua} />
            {t > T.entra &&
              [0, 1, 2].map((i) => {
                const p = ((t - T.entra) * 0.7 + i / 3) % 1;
                return <line key={i} x1={400 + i * 100} y1={720} x2={400 + i * 100 + p * 100} y2={720 + p * 480} stroke={C.yellow} strokeWidth={6} opacity={1 - Math.max(0, p - 0.7) / 0.3} />;
              })}
          </g>
        ) : (
          <g>
            <rect x={60} y={1000} width={440} height={300} rx={20} fill="#E8D0A0" />
            <rect x={280} y={1000} width={220} height={300} fill="#A8885A" />
            <rect x={580} y={1000} width={440} height={300} rx={20} fill="#5A8AD8" />
            <rect x={800} y={1000} width={220} height={300} fill="#2A4A8A" />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.mojarse)}>
          {t < T.entra ? "el agua rellena los huecos" : t < T.arena ? "la luz entra y se absorbe" : "igual la arena y la ropa"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.pigmento} x={540} y={1160} tam={110} color={OSCURO} />
    </>
  );
};

// E. ¿Y el frizz? El agua del aire crea enlaces desiguales entre proteínas: el pelo se dobla y se encrespa
export const Frizz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2A3A" />
        {Array.from({ length: 16 }, (_, i) => (
          <circle key={i} cx={(i * 131 + t * 30) % 1100} cy={600 + ((i * 71) % 860)} r={6} fill={C.cyan} opacity={0.5} />
        ))}
        <Mechon x={540} m={0} frizz={interpolate(t, [T.enlaces, T.encrespa], [0, 1], clamp)} t={t} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.enlaces ? "¿y el frizz?" : "enlaces desiguales"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.encrespa - 0.6)}>
          <Texto x={540} y={1466} size={44} color={C.yellow}>
            el pelo se encrespa
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.enlaces} x={540} y={1060} r={300} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso se oscurece tu pelo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
