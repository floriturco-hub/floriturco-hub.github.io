import React from "react";
import { AbsoluteFill, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, clamp, H, W } from "../theme";

// Efectos de «calidad alta» (desde el 2026-11-30): más detalle sin gastar créditos.
// - A nivel de video (los pone <Short calidad="alta">): fondo con nebulosas y estrellas en 3 capas,
//   polvo de luz en primer plano, viñeta, grano de película y transiciones con desenfoque.
// - Para las escenas: filtros de resplandor (filter="url(#brillo)"), partículas, ondas de choque,
//   rayos de luz, destellos de lente y sacudida de cámara.
// Todo lo que se mueve en bucle hace un número entero de ciclos por video, para que empalme.

const TAU = Math.PI * 2;

// Filtros SVG globales: un id definido en cualquier <svg> de la página sirve para todos los <svg>.
export const DefsEfectos: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <defs>
      <filter id="brillo" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="9" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="brillo-fuerte" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="22" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="neblina" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="28" />
      </filter>
      <filter id="suave" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  </svg>
);

const capa = (n: number, sem: string, rMin: number, rMax: number) =>
  new Array(n).fill(0).map((_, i) => ({
    x: random(`${sem}x${i}`) * W,
    y: random(`${sem}y${i}`) * H,
    r: rMin + random(`${sem}r${i}`) * (rMax - rMin),
    f: random(`${sem}f${i}`) * TAU,
    v: 1 + Math.floor(random(`${sem}v${i}`) * 3), // ciclos de titileo por video
  }));
const LEJANAS = capa(110, "el", 0.7, 1.4);
const MEDIAS = capa(45, "em", 1.3, 2.2);
const BRILLANTES = capa(9, "eb", 2.2, 3.2);

// Fondo de calidad alta: degradado, dos nebulosas que derivan y estrellas en 3 profundidades
export const FondoPro: React.FC<{ readonly colores: readonly [string, string, string] }> = ({ colores }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames; // 0..1 a lo largo del video (bucle)
  const t = frame / fps;
  const [c0, c1, c2] = colores;
  const deriva = (amp: number, k: number, fase: number) => amp * Math.sin(TAU * (k * u) + fase);
  return (
    <AbsoluteFill
      style={{ background: `radial-gradient(ellipse 90% 60% at 50% 45%, ${c0} 0%, ${c1} 55%, ${c2} 100%)` }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 55% 30% at ${30 + deriva(6, 1, 0)}% ${28 + deriva(4, 1, 1)}%, rgba(88,40,136,0.38) 0%, rgba(88,40,136,0) 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 45% 25% at ${72 + deriva(5, 1, 2)}% ${70 + deriva(4, 1, 3)}%, rgba(8,216,232,0.12) 0%, rgba(8,216,232,0) 70%)`,
        }}
      />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g transform={`translate(${deriva(10, 1, 0)} ${deriva(8, 1, 1.5)})`}>
          {LEJANAS.map((e, i) => (
            <circle key={i} cx={e.x} cy={e.y} r={e.r} fill="#FFFFFF"
              opacity={0.18 + 0.18 * Math.sin(TAU * e.v * u + e.f)} />
          ))}
        </g>
        <g transform={`translate(${deriva(22, 1, 0)} ${deriva(16, 1, 1.5)})`}>
          {MEDIAS.map((e, i) => (
            <circle key={i} cx={e.x} cy={e.y} r={e.r} fill="#F2EEFF"
              opacity={0.3 + 0.25 * Math.sin(TAU * e.v * u + e.f)} />
          ))}
        </g>
        <g transform={`translate(${deriva(36, 1, 0)} ${deriva(26, 1, 1.5)})`}>
          {BRILLANTES.map((e, i) => {
            const o = 0.55 + 0.35 * Math.sin(TAU * e.v * u + e.f + t * 0);
            const l = e.r * 6 * (0.8 + 0.2 * Math.sin(TAU * e.v * u + e.f));
            return (
              <g key={i} opacity={o}>
                <circle cx={e.x} cy={e.y} r={e.r * 3.5} fill="#CFC8FF" opacity={0.18} />
                <circle cx={e.x} cy={e.y} r={e.r} fill="#FFFFFF" />
                <path d={`M ${e.x - l} ${e.y} L ${e.x + l} ${e.y} M ${e.x} ${e.y - l} L ${e.x} ${e.y + l}`}
                  stroke="#FFFFFF" strokeWidth={1.2} opacity={0.6} />
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const MOTAS = new Array(22).fill(0).map((_, i) => ({
  x: random(`mx${i}`) * W,
  y: random(`my${i}`) * H,
  r: 3 + random(`mr${i}`) * 9,
  o: 0.08 + random(`mo${i}`) * 0.2,
  k: 1 + Math.floor(random(`mk${i}`) * 2), // vueltas por video (sube y reaparece abajo)
  a: 20 + random(`ma${i}`) * 50,
  f: random(`mf${i}`) * TAU,
}));

// Polvo de luz en primer plano: motas desenfocadas que suben despacio
export const Polvo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const u = frame / durationInFrames;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="mota">
            <stop offset="0%" stopColor="#FFF4D6" stopOpacity={1} />
            <stop offset="100%" stopColor="#FFF4D6" stopOpacity={0} />
          </radialGradient>
        </defs>
        {MOTAS.map((m, i) => {
          const y = (((m.y - m.k * u * (H + 200)) % (H + 200)) + H + 200) % (H + 200) - 100;
          const x = m.x + m.a * Math.sin(TAU * (m.k * u) * 2 + m.f);
          return <circle key={i} cx={x} cy={y} r={m.r * 2.2} fill="url(#mota)" opacity={m.o} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// Viñeta suave y grano de película (textura de ruido que se desplaza en cada fotograma)
export const Acabado: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 75% 62% at 50% 48%, rgba(0,0,0,0) 55%, rgba(1,0,10,0.62) 100%)",
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile("efectos/grano.png")})`,
          backgroundPosition: `${Math.floor(random(`gx${frame}`) * 256)}px ${Math.floor(random(`gy${frame}`) * 256)}px`,
          opacity: 0.07,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />
    </>
  );
};

// Sacudida de cámara tras un impacto en d (s): devuelve el desplazamiento para <Lienzo dx dy>
export const sacudida = (t: number, d: number, fuerza = 14, dur = 0.45) => {
  if (t < d || t > d + dur) {
    return { dx: 0, dy: 0 };
  }
  const k = 1 - (t - d) / dur;
  return {
    dx: fuerza * k * Math.sin((t - d) * 70),
    dy: fuerza * 0.7 * k * Math.cos((t - d) * 53),
  };
};

// Onda de choque: anillo que se expande y se desvanece a partir de d
export const Onda: React.FC<{
  readonly t: number; readonly d: number; readonly x: number; readonly y: number;
  readonly r?: number; readonly color?: string; readonly dur?: number;
}> = ({ t, d, x, y, r = 380, color = C.white, dur = 0.8 }) => {
  if (t < d || t > d + dur) {
    return null;
  }
  const p = (t - d) / dur;
  const e = 1 - (1 - p) ** 3;
  return (
    <g filter="url(#brillo)">
      <circle cx={x} cy={y} r={r * e} fill="none" stroke={color} strokeWidth={10 * (1 - p) + 1} opacity={1 - p} />
      <circle cx={x} cy={y} r={r * e * 0.7} fill="none" stroke={color} strokeWidth={4 * (1 - p)} opacity={(1 - p) * 0.6} />
    </g>
  );
};

// Partículas: chispas o motas que salen de (x, y) entre d y d + duracion, con gravedad y vida propia
export const Particulas: React.FC<{
  readonly t: number; readonly d: number; readonly x: number; readonly y: number;
  readonly n?: number; readonly semilla?: string; readonly color?: string; readonly colores?: readonly string[];
  readonly velocidad?: number; readonly gravedad?: number; readonly vida?: number; readonly duracion?: number;
  readonly angulo?: number; readonly apertura?: number; readonly tam?: number; readonly brillo?: boolean;
}> = ({
  t, d, x, y, n = 40, semilla = "p", color = C.yellow, colores, velocidad = 600, gravedad = 900, vida = 0.9,
  duracion = 0.15, angulo = -90, apertura = 360, tam = 5, brillo = true,
}) => {
  if (t < d || t > d + duracion + vida) {
    return null;
  }
  const items = [];
  for (let i = 0; i < n; i++) {
    const nace = d + random(`${semilla}n${i}`) * duracion;
    const edad = t - nace;
    const vidaI = vida * (0.6 + 0.4 * random(`${semilla}v${i}`));
    if (edad < 0 || edad > vidaI) {
      continue;
    }
    const a = ((angulo + (random(`${semilla}a${i}`) - 0.5) * apertura) * Math.PI) / 180;
    const v = velocidad * (0.4 + 0.6 * random(`${semilla}s${i}`));
    const px = x + Math.cos(a) * v * edad;
    const py = y + Math.sin(a) * v * edad + 0.5 * gravedad * edad * edad;
    const f = 1 - edad / vidaI;
    const c = colores ? colores[i % colores.length] : color;
    items.push(<circle key={i} cx={px} cy={py} r={tam * (0.5 + 0.5 * f)} fill={c} opacity={f} />);
  }
  return <g filter={brillo ? "url(#brillo)" : undefined}>{items}</g>;
};

// Rayos de luz que giran despacio detrás de un objeto
export const Rayos: React.FC<{
  readonly x: number; readonly y: number; readonly t: number; readonly n?: number; readonly largo?: number;
  readonly color?: string; readonly op?: number; readonly id: string; readonly giro?: number;
}> = ({ x, y, t, n = 14, largo = 900, color = "#FFE9A8", op = 0.35, id, giro = 6 }) => (
  <g opacity={op}>
    <defs>
      <radialGradient id={id} cx={x} cy={y} r={largo} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={color} stopOpacity={0.9} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    {new Array(n).fill(0).map((_, i) => {
      const a = ((360 / n) * i + t * giro) * (Math.PI / 180);
      const w = (Math.PI / n) * (0.35 + 0.25 * Math.sin(i * 1.7));
      return (
        <path key={i} fill={`url(#${id})`}
          d={`M ${x} ${y} L ${x + Math.cos(a - w) * largo} ${y + Math.sin(a - w) * largo} L ${x + Math.cos(a + w) * largo} ${y + Math.sin(a + w) * largo} Z`} />
      );
    })}
  </g>
);

// Destello de lente: estrella de 4 puntas con halo que aparece en d
export const Destello: React.FC<{
  readonly t: number; readonly d: number; readonly x: number; readonly y: number;
  readonly tam?: number; readonly color?: string; readonly dur?: number;
}> = ({ t, d, x, y, tam = 120, color = "#FFFFFF", dur = 0.7 }) => {
  const p = interpolate(t, [d, d + dur * 0.25, d + dur], [0, 1, 0], clamp);
  if (p <= 0) {
    return null;
  }
  const l = tam * p;
  return (
    <g opacity={p} filter="url(#brillo)">
      <circle cx={x} cy={y} r={l * 0.35} fill={color} opacity={0.5} />
      <path d={`M ${x - l} ${y} Q ${x} ${y} ${x} ${y - l} Q ${x} ${y} ${x + l} ${y} Q ${x} ${y} ${x} ${y + l} Q ${x} ${y} ${x - l} ${y} Z`}
        fill={color} />
    </g>
  );
};

// Intensidad de un rayo que cae en d (s): parpadeo de 2-3 descargas y apagado (0..1)
export const parpadeoRayo = (t: number, d: number, dur = 0.55) => {
  const p = t - d;
  if (p < 0 || p > dur) {
    return 0;
  }
  if (p < 0.05) return 1;
  if (p < 0.09) return 0.25;
  if (p < 0.16) return 1;
  if (p < 0.24) return 0.45;
  if (p < 0.3) return 0.9;
  return 0.9 * (1 - (p - 0.3) / (dur - 0.3));
};

type Punto = readonly [number, number];
// Trayectoria quebrada entre dos puntos (desplazamiento del punto medio, determinista)
const quebrar = (a: Punto, b: Punto, sem: string, nivel: number, amp: number): Punto[] => {
  if (nivel === 0) {
    return [a, b];
  }
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const largo = Math.hypot(dx, dy) || 1;
  const off = (random(`${sem}${nivel}`) - 0.5) * amp;
  const m: Punto = [mx + (-dy / largo) * off, my + (dx / largo) * off];
  return [
    ...quebrar(a, m, `${sem}a`, nivel - 1, amp * 0.55),
    ...quebrar(m, b, `${sem}b`, nivel - 1, amp * 0.55).slice(1),
  ];
};
const trazo = (pts: Punto[]) => `M ${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L ")}`;

// Rayo con ramas: cae de (x1, y1) a (x2, y2) en d y parpadea durante dur
export const Rayo: React.FC<{
  readonly t: number; readonly d: number; readonly x1: number; readonly y1: number;
  readonly x2: number; readonly y2: number; readonly semilla?: string; readonly ramas?: number;
  readonly color?: string; readonly dur?: number; readonly grosor?: number;
}> = ({ t, d, x1, y1, x2, y2, semilla = "r", ramas = 4, color = "#9FE3FF", dur = 0.55, grosor = 6 }) => {
  const k = parpadeoRayo(t, d, dur);
  if (k <= 0) {
    return null;
  }
  const largo = Math.hypot(x2 - x1, y2 - y1);
  const tronco = quebrar([x1, y1], [x2, y2], semilla, 6, largo * 0.35);
  const brazos = new Array(ramas).fill(0).map((_, i) => {
    const idx = Math.floor((0.15 + 0.6 * random(`${semilla}ri${i}`)) * (tronco.length - 1));
    const o = tronco[idx];
    const ang = Math.atan2(y2 - y1, x2 - x1) + (random(`${semilla}ra${i}`) > 0.5 ? 1 : -1) * (0.4 + 0.5 * random(`${semilla}rb${i}`));
    const l = largo * (0.18 + 0.2 * random(`${semilla}rl${i}`));
    return quebrar(o, [o[0] + Math.cos(ang) * l, o[1] + Math.sin(ang) * l], `${semilla}r${i}`, 4, l * 0.4);
  });
  return (
    <g opacity={k}>
      <g filter="url(#brillo-fuerte)">
        <path d={trazo(tronco)} fill="none" stroke={color} strokeWidth={grosor * 3} strokeLinejoin="round" opacity={0.45} />
        {brazos.map((b, i) => (
          <path key={i} d={trazo(b)} fill="none" stroke={color} strokeWidth={grosor * 1.5} opacity={0.35} />
        ))}
      </g>
      <path d={trazo(tronco)} fill="none" stroke="#FFFFFF" strokeWidth={grosor} strokeLinejoin="round" />
      {brazos.map((b, i) => (
        <path key={i} d={trazo(b)} fill="none" stroke="#FFFFFF" strokeWidth={grosor * 0.5} strokeLinejoin="round" />
      ))}
    </g>
  );
};
