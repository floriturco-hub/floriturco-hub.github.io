import { interpolate } from "remotion";
import { C, clamp } from "../theme";
import { Destello, Onda, Particulas, Rayo, sacudida } from "./Efectos";
import { BucleAbierto, Emoji } from "./Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "./Short";

// Escena genérica (lote 6): fondo, título que cambia por instantes, piezas (emoji o texto) que aparecen con
// movimiento, efectos de calidad alta, tarjeta final y bucle abierto. Cada video solo define los datos.

export type Pieza = {
  readonly e: string; // emoji, o texto si txt
  readonly x: number;
  readonly y: number;
  readonly s?: number; // tamaño
  readonly d?: number; // aparece en (s)
  readonly h?: number; // desaparece en (s)
  readonly rot?: number;
  readonly mov?: "late" | "flota" | "gira" | "cae" | "sube" | "izq" | "der" | "crece";
  readonly txt?: boolean;
  readonly color?: string;
};

export type Fx = {
  readonly k: "destello" | "onda" | "particulas" | "rayo";
  readonly d: number;
  readonly x: number;
  readonly y: number;
  readonly x2?: number;
  readonly y2?: number;
  readonly r?: number;
  readonly color?: string;
};

const PiezaV: React.FC<{ readonly t: number; readonly p: Pieza }> = ({ t, p }) => {
  const d = p.d ?? -1;
  if (t < d - 0.05) return null;
  const op = aparece(t, d) * (p.h !== undefined ? 1 - aparece(t, p.h) : 1);
  if (op <= 0.01) return null;
  const pop = interpolate(t, [d, d + 0.25], [0.6, 1], clamp);
  let s = (p.s ?? 160) * pop;
  let x = p.x;
  let y = p.y;
  let rot = p.rot ?? 0;
  const e = t - d;
  if (p.mov === "late") s *= 1 + 0.05 * Math.sin(e * 5);
  if (p.mov === "flota") y += 12 * Math.sin(e * 2);
  if (p.mov === "gira") rot += e * 90;
  if (p.mov === "cae") y += interpolate(e, [0, 0.6], [-320, 0], clamp);
  if (p.mov === "sube") y += interpolate(e, [0, 0.6], [240, 0], clamp);
  if (p.mov === "izq") x += interpolate(e, [0, 0.7], [320, 0], clamp);
  if (p.mov === "der") x += interpolate(e, [0, 0.7], [-320, 0], clamp);
  if (p.mov === "crece") s *= interpolate(e, [0, 2.5], [0.5, 1.15], clamp);
  if (p.txt)
    return (
      <g transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
        <Texto x={x} y={y} size={s} color={p.color ?? C.white} op={op}>
          {p.e}
        </Texto>
      </g>
    );
  return (
    <Emoji x={x} y={y} s={s} op={op} rot={rot}>
      {p.e}
    </Emoji>
  );
};

const FxV: React.FC<{ readonly t: number; readonly f: Fx }> = ({ t, f }) => {
  const color = f.color ?? C.yellow;
  if (f.k === "destello") return <Destello t={t} d={f.d} x={f.x} y={f.y} tam={f.r ?? 150} color={color} />;
  if (f.k === "onda") return <Onda t={t} d={f.d} x={f.x} y={f.y} r={f.r ?? 300} color={color} />;
  if (f.k === "particulas") return <Particulas t={t} d={f.d} x={f.x} y={f.y} color={color} />;
  return <Rayo t={t} d={f.d} x1={f.x} y1={f.y} x2={f.x2 ?? f.x} y2={f.y2 ?? f.y + 300} color={color} />;
};

export const Escena: React.FC<{
  readonly t: number;
  readonly zoom: number;
  readonly fondo: string;
  readonly titulos?: readonly (readonly [number, string])[];
  readonly piezas?: readonly Pieza[];
  readonly fx?: readonly Fx[];
  readonly tarjeta?: { readonly d: number; readonly texto: string; readonly color?: string };
  readonly bucle?: { readonly d: number; readonly hasta: number; readonly texto: string };
  readonly golpe?: number;
  readonly children?: React.ReactNode;
}> = ({ t, zoom, fondo, titulos = [], piezas = [], fx = [], tarjeta, bucle, golpe, children }) => {
  const dx = golpe !== undefined ? sacudida(t, golpe, 18, 0.5).dx : 0;
  const actual = [...titulos].reverse().find(([d]) => t >= d - 0.15);
  const titulo = actual ?? titulos[0];
  return (
    <>
      <Lienzo zoom={zoom} dx={dx}>
        <rect x={-60} y={560} width={1200} height={960} fill={fondo} />
        {children}
        {piezas.map((p, i) => (
          <PiezaV key={i} t={t} p={p} />
        ))}
        {titulo && (
          <Texto x={540} y={650} size={titulo[1].length > 34 ? 40 : 44} color={C.white} op={aparece(t, titulos[0][0] - 0.15)}>
            {titulo[1]}
          </Texto>
        )}
        {tarjeta && (
          <Tarjeta x={150} y={1380} w={780} h={100} op={aparece(t, tarjeta.d)}>
            <Texto x={540} y={1446} size={tarjeta.texto.length > 30 ? 36 : 40} color={tarjeta.color ?? C.yellow}>
              {tarjeta.texto}
            </Texto>
          </Tarjeta>
        )}
        {bucle && <BucleAbierto t={t} d={bucle.d} hasta={bucle.hasta} texto={bucle.texto} />}
      </Lienzo>
      {fx.map((f, i) => (
        <FxV key={i} t={t} f={f} />
      ))}
    </>
  );
};

// Portada del gancho y del cierre (el cierre vuelve a ella para empalmar el bucle)
export const Portada: React.FC<{
  readonly t: number;
  readonly zoom: number;
  readonly q: number;
  readonly fondo: string;
  readonly piezas: readonly Pieza[];
  readonly flash?: boolean;
  readonly children?: React.ReactNode;
}> = ({ t, zoom, q, fondo, piezas, flash, children }) => (
  <>
    <Lienzo zoom={zoom}>
      <rect x={-60} y={560} width={1200} height={960} fill={fondo} />
      {children}
      {piezas.map((p, i) => (
        <PiezaV key={i} t={t} p={{ ...p, d: -1, mov: p.mov ?? "late" }} />
      ))}
      <Texto x={870} y={790} size={130} color={C.yellow} op={q}>
        ?
      </Texto>
    </Lienzo>
    {flash && <Flash t={t} d={0.6} color={C.white} />}
  </>
);
