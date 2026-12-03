import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/quesoagujeros/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Ojos del Emmental: Propionibacterium freudenreichii convierte lactato en propionato, acetato
// y CO₂. Agroscope (2015): las burbujas nuclean en micropartículas de heno; con ordeño cerrado hay menos ojos.
export const T = {
  suizo: 2.69, // suizo
  final: 5.60, // final
  madura: 9.38, // madura
  bacterias: 10.28, // bacterias
  carbono: 13.38, // carbono
  burbujas: 16.51, // burbujas
  empezar: 21.82, // empezar
  quince: 23.05, // quince
  heno: 27.49, // heno
  ordenar: 28.98, // ordeñar
  yp: 29.75, // ¿Y
  moderno: 32.07, // moderno
  limpia: 33.53, // limpia
  eso: 37.09, // eso
  fin: 39.13, // FIN
};

const FONDO = "#2A2238";
const QUESO = "#F8D86A";

const HUECOS: [number, number, number][] = [[380, 980, 40], [560, 1080, 56], [720, 960, 34], [460, 1220, 46], [680, 1240, 38], [820, 1120, 28], [300, 1140, 26]];

// Cuña de queso con agujeros; `f` 0..1 tamaño de los agujeros; `n` cuántos
const Cuna: React.FC<{ readonly f?: number; readonly n?: number }> = ({ f = 1, n = 7 }) => (
  <g>
    <path d="M 200 1340 L 200 900 L 900 820 L 900 1340 Z" fill={QUESO} />
    <path d="M 200 900 L 640 760 L 900 820 Z" fill="#FCE89A" />
    {HUECOS.slice(0, n).map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r * f} fill="#E0B840" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform={`rotate(${2 * Math.sin(t * 1.5)} 540 1080)`}>
      <Cuna />
    </g>
    <Texto x={540} y={700} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este queso tiene agujeros?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.suizo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. El queso suizo es famoso por sus huecos + bucle abierto (por qué hoy tienen menos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.suizo, T.madura], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={290} y={620} w={500} h={100} op={aparece(t, T.suizo + 0.6)}>
        <Texto x={540} y={686} size={44} color={C.yellow}>
          queso suizo
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.madura} texto="por qué hoy tienen menos: al final" />
    </Lienzo>
  );
};

// C. Al madurar, bacterias comen el ácido de la leche y sueltan CO₂; el gas forma burbujas que crecen durante semanas
export const Gas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const f = interpolate(t, [T.burbujas, T.empezar], [0.1, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.madura, T.quince], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cuna f={t < T.burbujas ? 0 : f} />
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i} opacity={aparece(t, T.bacterias)} transform={`translate(${260 + ((i * 97) % 600)} ${940 + ((i * 59) % 360)}) rotate(${i * 30 + t * 40})`}>
            <rect x={-12} y={-5} width={24} height={10} rx={5} fill="#7A9A3A" />
          </g>
        ))}
        {t > T.carbono &&
          Array.from({ length: 10 }, (_, i) => {
            const p = ((t - T.carbono) * 0.6 + i / 10) % 1;
            return <circle key={i} cx={300 + ((i * 71) % 520)} cy={1260 - p * 160} r={5} fill="#FFFFFF" opacity={1 - p} />;
          })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.madura)}>
          {t < T.carbono ? "bacterias que comen ácido" : t < T.burbujas ? "sueltan dióxido de carbono" : "las burbujas crecen"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.carbono} x={540} y={1100} tam={110} color={C.white} />
    </>
  );
};

// D. Las burbujas necesitan un punto de inicio: en 2015 descubrieron que eran partículas de heno que caían al ordeñar
export const Heno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const r = interpolate(t, [T.heno + 0.4, T.heno + 2], [0, 120], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.quince, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <circle cx={540} cy={1080} r={300} fill={QUESO} />
        <circle cx={540} cy={1080} r={r} fill="#E0B840" />
        <path d="M 510 1070 L 570 1090 M 525 1060 L 560 1100" stroke="#8A6A2A" strokeWidth={6} opacity={aparece(t, T.heno)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.quince)}>
          {t < T.heno ? "¿dónde empieza cada burbuja?" : "en partículas de heno"}
        </Texto>
        <Tarjeta x={340} y={1420} w={400} h={90} op={aparece(t, T.quince)}>
          <Texto x={540} y={1480} size={46} color={C.yellow}>
            2015
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.heno} x={540} y={1080} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y por qué tienen menos? Con el ordeño moderno la leche es tan limpia que casi no cae heno
export const Menos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={t > T.limpia ? 1 : 0.3}>
          <Cuna n={t > T.limpia ? 2 : 7} />
        </g>
        <g opacity={aparece(t, T.moderno) * (1 - aparece(t, T.limpia))}>
          <rect x={420} y={760} width={240} height={260} rx={30} fill="#C8D0D8" />
          <path d="M 440 1020 L 380 1200 M 540 1020 L 540 1200 M 640 1020 L 700 1200" stroke="#8A9AA8" strokeWidth={14} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.moderno ? "¿y por qué tienen menos?" : t < T.limpia ? "ordeño moderno" : "leche limpia: menos agujeros"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.limpia} x={540} y={1080} r={320} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso este queso tiene agujeros (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
