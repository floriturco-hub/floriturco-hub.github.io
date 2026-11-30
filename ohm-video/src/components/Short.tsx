import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  getInputProps,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Logo } from "../scenes/Logo";
import { C, clamp, H, mono, W } from "../theme";
import { Acabado, DefsEfectos, FondoPro, Polvo } from "./Efectos";
import { Escena } from "./Escena";
import { Etiqueta } from "./Etiqueta";
import { Fondo, FONDOS } from "./Fondo";

// Piezas comunes de los Shorts a partir de oro/inmune/oidos/humo/moneda.
// Los vídeos anteriores conservan sus copias locales de estas funciones.

export const aparece = (t: number, d: number) =>
  interpolate(t, [d - 0.1, d + 0.3], [0, 1], clamp);

export const suave = { ...clamp, easing: Easing.inOut(Easing.cubic) };

export const Lienzo: React.FC<{
  readonly children: React.ReactNode;
  readonly zoom?: number;
  readonly cy?: number;
  readonly dx?: number; // desplazamiento extra (p. ej. sacudida() de Efectos)
  readonly dy?: number;
}> = ({ children, zoom = 1, cy = 960, dx = 0, dy = 0 }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <g
      transform={`translate(${540 - 540 * zoom + dx} ${cy - cy * zoom + dy}) scale(${zoom})`}
    >
      {children}
    </g>
  </svg>
);

export const Texto: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly children: React.ReactNode;
  readonly color?: string;
  readonly op?: number;
  readonly size?: number;
  readonly anchor?: "start" | "middle" | "end";
}> = ({
  x,
  y,
  children,
  color = C.white,
  op = 1,
  size = 36,
  anchor = "middle",
}) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fill={color}
    fontFamily={mono}
    fontSize={size}
    fontWeight={700}
    opacity={op}
  >
    {children}
  </text>
);

export const Flash: React.FC<{
  readonly t: number;
  readonly d: number;
  readonly color?: string;
}> = ({ t, d, color = C.white }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: color,
      opacity: interpolate(t, [d, d + 0.08, d + 0.45], [0, 0.25, 0], clamp),
    }}
  />
);

// Tarjeta oscura redondeada (§4 del estilo)
export const Tarjeta: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly op?: number;
  readonly children?: React.ReactNode;
}> = ({ x, y, w, h, op = 1, children }) => (
  <g opacity={op}>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={24}
      fill={C.card}
      stroke={C.cardBorder}
      strokeWidth={2}
    />
    {children}
  </g>
);

export type EscenaDef = {
  readonly nombre: string;
  readonly desde: number;
  readonly hasta: number;
  readonly render: (t0: number) => React.ReactNode;
};

// [texto, desde, hasta, color, tamaño]
export type EtiquetaDef = readonly [string, number, number, string, number?];

// cola = segundos de logo al final: 6,5 en los vídeos antiguos; 4 en los nuevos (retención)
export const COLA_CORTA = 4;
// Sin logo (desde el 2026-11-12): el video acaba al terminar la narración y empalma con el inicio
export const SIN_LOGO = 0;
// Factor de la música de fondo. En los Shorts es 1 (el usuario la quiere así). Las recopilaciones largas
// renderizan el audio con --props='{"volumenMusica":0.4}' (~12 dB por debajo de la voz en vez de ~4).
export const VOLUMEN_MUSICA = Number(
  (getInputProps() as { volumenMusica?: number }).volumenMusica ?? 1,
);
export const duracionShort = (fin: number, cola = 6.5) => fin + 0.5 + cola;

// Palabras de Whisper (guion/<tema>/narracion.json -> segments[].words[])
export type Palabra = {
  readonly word: string;
  readonly start: number;
  readonly end: number;
};
export const palabrasDe = (json: {
  segments: { words?: Palabra[] }[];
}): Palabra[] => json.segments.flatMap((s) => s.words ?? []);

// Subtítulos palabra a palabra (grupos de 3), en la franja superior reservada (y ~ 270)
const Subtitulos: React.FC<{
  readonly palabras: readonly Palabra[];
  readonly fin: number;
}> = ({ palabras, fin }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t > fin + 0.3) return null;
  const i = palabras.findIndex(
    (p, k) =>
      t >= p.start && (k === palabras.length - 1 || t < palabras[k + 1].start),
  );
  if (i < 0) return null;
  const g0 = i - (i % 3);
  const grupo = palabras.slice(g0, g0 + 3);
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 230 }}>
      <div
        style={{
          fontFamily: mono,
          fontWeight: 700,
          fontSize: 64,
          textAlign: "center",
          width: 960,
          lineHeight: 1.15,
        }}
      >
        {grupo.map((p, k) => {
          const activa = g0 + k === i;
          return (
            <span
              key={k}
              style={{
                color: activa ? C.yellow : C.white,
                textShadow: "0 4px 0 #000, 0 0 18px #000",
                display: "inline-block",
                margin: "0 22px",
                transform: `scale(${activa ? 1.12 : 1})`,
              }}
            >
              {p.word.trim().toUpperCase()}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Barra de progreso fina arriba: anima a llegar al final
const Progreso: React.FC<{ readonly fin: number }> = ({ fin }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const u = Math.min(1, frame / fps / fin);
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: 10,
          width: `${u * 100}%`,
          background: C.yellow,
          opacity: 0.85,
        }}
      />
    </AbsoluteFill>
  );
};

// Plantilla de composición: escenas + etiquetas + narración + música + tics + logo
export const Short: React.FC<{
  readonly carpeta: string;
  readonly fin: number;
  readonly escenas: readonly EscenaDef[];
  readonly etiquetas: readonly EtiquetaDef[];
  readonly tics: readonly number[];
  readonly musica?: string;
  readonly cola?: number;
  readonly palabras?: readonly Palabra[];
  readonly fondo?: keyof typeof FONDOS;
  readonly calidad?: "normal" | "alta"; // alta: Efectos.tsx (nebulosas, polvo, viñeta, grano, desenfoque)
}> = ({
  carpeta,
  fin,
  escenas,
  etiquetas,
  tics,
  musica = "audio/musica.mp3",
  cola = 6.5,
  palabras,
  fondo = "noche",
  calidad = "normal",
}) => {
  const { fps } = useVideoConfig();
  const alta = calidad === "alta";
  const inicio = fin + 0.5;
  const dur = duracionShort(fin, cola);
  const bucle = cola === SIN_LOGO;
  const D = inicio - 61.5;
  return (
    <AbsoluteFill style={{ backgroundColor: FONDOS[fondo][1] }}>
      {alta ? <DefsEfectos /> : null}
      {alta ? <FondoPro colores={FONDOS[fondo]} /> : <Fondo tono={fondo} />}
      {escenas.map((e, k) => (
        <Escena
          key={e.nombre}
          nombre={e.nombre}
          desde={e.desde}
          hasta={k === escenas.length - 1 ? inicio : e.hasta}
          entrada={!(bucle && k === 0)}
          salida={!(bucle && k === escenas.length - 1)}
          desenfoque={alta}
        >
          {e.render}
        </Escena>
      ))}
      {bucle ? null : (
        <Escena nombre="Logo" desde={inicio} hasta={dur}>
          {(t0) => <Logo t0={t0} inicio={inicio} />}
        </Escena>
      )}

      {alta ? <Polvo /> : null}
      {alta ? <Acabado /> : null}
      {palabras ? <Subtitulos palabras={palabras} fin={fin} /> : null}
      {cola < 6.5 ? <Progreso fin={fin} /> : null}
      {etiquetas.map(([texto, desde, hasta, color, tamano]) => (
        <Etiqueta
          key={texto}
          texto={texto}
          desde={desde}
          hasta={hasta - 0.1}
          y={1560}
          color={color}
          tamano={tamano ?? 44}
        />
      ))}

      <Audio src={staticFile(`audio/${carpeta}/narracion.wav`)} />
      <Audio
        src={staticFile(musica)}
        volume={(f) =>
          interpolate(
            f / fps,
            bucle
              ? [0, dur]
              : [0, 1.5, inicio - 0.3, inicio + 0.7, dur - 1.5, dur],
            bucle ? [0.1, 0.1] : [0, 0.1, 0.1, 0.225, 0.225, 0],
            clamp,
          ) * VOLUMEN_MUSICA
        }
      />
      {tics.map((tc) => (
        <Sequence
          key={tc}
          name="Tic"
          from={Math.round(tc * fps)}
          durationInFrames={Math.round(0.3 * fps)}
        >
          <Audio src={staticFile("audio/choque.wav")} volume={0.45} />
        </Sequence>
      ))}
      {bucle ? null : (
        <>
          <Sequence
            name="SFX logo"
            from={Math.round((62.35 + D) * fps)}
            durationInFrames={Math.round(2.9 * fps)}
          >
            <Audio src={staticFile("audio/sfx_logo.wav")} volume={0.7} />
          </Sequence>
          <Sequence
            name="Voz: Frecuencia Cero"
            from={Math.round((63.75 + D) * fps)}
            durationInFrames={Math.round(1.7 * fps)}
          >
            <Audio src={staticFile("audio/frecuencia_cero.wav")} />
          </Sequence>
        </>
      )}
    </AbsoluteFill>
  );
};
