import React from "react";
import { interpolate } from "remotion";
import { C, clamp, mono } from "../theme";
import { aparece, Texto } from "./Short";

// Piezas de dibujo reutilizables para los Shorts de calidad alta (desde el 2026-12-02).

// Flecha con punta
export const Flecha: React.FC<{
  readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number;
  readonly color?: string; readonly grosor?: number; readonly op?: number; readonly brillo?: boolean;
}> = ({ x1, y1, x2, y2, color = C.yellow, grosor = 8, op = 1, brillo = true }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = grosor * 3;
  return (
    <g opacity={op} filter={brillo ? "url(#brillo)" : undefined}>
      <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * p * 0.6} y2={y2 - Math.sin(a) * p * 0.6} stroke={color} strokeWidth={grosor} strokeLinecap="round" />
      <path d={`M ${x2} ${y2} L ${x2 - Math.cos(a - 0.45) * p} ${y2 - Math.sin(a - 0.45) * p} L ${x2 - Math.cos(a + 0.45) * p} ${y2 - Math.sin(a + 0.45) * p} Z`} fill={color} />
    </g>
  );
};

// Texto del bucle abierto (y 470) con su barra de progreso (y 495)
export const BucleAbierto: React.FC<{ readonly t: number; readonly d: number; readonly hasta: number; readonly texto: string }> = ({ t, d, hasta, texto }) => (
  <g opacity={aparece(t, d)}>
    <Texto x={540} y={470} color={C.white} size={34}>
      {texto}
    </Texto>
    <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
    <rect x={290} y={495} width={500 * interpolate(t, [d, hasta], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
  </g>
);

// Medidor horizontal con etiqueta (valor 0..1)
export const Medidor: React.FC<{
  readonly x: number; readonly y: number; readonly w?: number; readonly valor: number;
  readonly color?: string; readonly etiqueta?: string; readonly op?: number;
}> = ({ x, y, w = 420, valor, color = C.cyan, etiqueta, op = 1 }) => (
  <g opacity={op}>
    {etiqueta ? (
      <Texto x={x} y={y - 18} size={30} color={C.white} anchor="start">
        {etiqueta}
      </Texto>
    ) : null}
    <rect x={x} y={y} width={w} height={26} rx={13} fill="#2A2440" />
    <rect x={x} y={y} width={Math.max(0, w * valor)} height={26} rx={13} fill={color} filter="url(#brillo)" />
  </g>
);

// Marcas dibujadas (sin depender de glifos)
export const Cruz: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 60, op = 1 }) => (
  <g opacity={op} filter="url(#brillo)">
    <path d={`M ${x - s} ${y - s} L ${x + s} ${y + s} M ${x + s} ${y - s} L ${x - s} ${y + s}`} stroke={C.red} strokeWidth={s / 3.5} strokeLinecap="round" />
  </g>
);
export const Visto: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 60, op = 1 }) => (
  <g opacity={op} filter="url(#brillo)">
    <path d={`M ${x - s} ${y} L ${x - s * 0.25} ${y + s * 0.7} L ${x + s} ${y - s * 0.7}`} fill="none" stroke="#3DFFA6" strokeWidth={s / 3.5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

// Persona simple (silueta) con brillo de borde
export const Persona: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string; readonly op?: number }> = ({
  x, y, s = 1, color = "#3B3466", op = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <circle cx={0} cy={-150} r={46} fill={color} stroke="#7FD0FF" strokeWidth={3} strokeOpacity={0.4} />
    <path d="M -70 60 Q -78 -60 -40 -90 Q 0 -104 40 -90 Q 78 -60 70 60 Z" fill={color} stroke="#7FD0FF" strokeWidth={3} strokeOpacity={0.35} />
  </g>
);

// Burbuja de pensamiento
export const Burbuja: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly op?: number; readonly children?: React.ReactNode }> = ({
  x, y, r = 120, op = 1, children,
}) => (
  <g opacity={op}>
    <circle cx={x - r * 0.9} cy={y + r * 1.25} r={r * 0.12} fill={C.card} stroke={C.cardBorder} strokeWidth={3} />
    <circle cx={x - r * 0.6} cy={y + r * 0.95} r={r * 0.2} fill={C.card} stroke={C.cardBorder} strokeWidth={3} />
    <circle cx={x} cy={y} r={r} fill={C.card} stroke="rgba(255,255,255,0.18)" strokeWidth={4} />
    {children}
  </g>
);

// Reloj con una aguja (frac 0..1 de vuelta)
export const Reloj: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly frac: number; readonly op?: number; readonly color?: string }> = ({
  x, y, r = 90, frac, op = 1, color = C.yellow,
}) => {
  const a = frac * Math.PI * 2 - Math.PI / 2;
  return (
    <g opacity={op}>
      <circle cx={x} cy={y} r={r} fill={C.card} stroke={color} strokeWidth={6} filter="url(#brillo)" />
      {new Array(12).fill(0).map((_, i) => {
        const b = (i / 12) * Math.PI * 2;
        return <line key={i} x1={x + Math.cos(b) * r * 0.78} y1={y + Math.sin(b) * r * 0.78} x2={x + Math.cos(b) * r * 0.9} y2={y + Math.sin(b) * r * 0.9} stroke={C.grey} strokeWidth={4} />;
      })}
      <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.72} y2={y + Math.sin(a) * r * 0.72} stroke={color} strokeWidth={8} strokeLinecap="round" />
      <circle cx={x} cy={y} r={8} fill={color} />
    </g>
  );
};

// Contador grande en tarjeta
export const Cifra: React.FC<{ readonly x: number; readonly y: number; readonly texto: string; readonly sub?: string; readonly op?: number; readonly color?: string; readonly w?: number }> = ({
  x, y, texto, sub, op = 1, color = C.yellow, w = 520,
}) => (
  <g opacity={op}>
    <rect x={x - w / 2} y={y - 110} width={w} height={sub ? 190 : 150} rx={24} fill={C.card} stroke={C.cardBorder} strokeWidth={2} />
    <text x={x} y={y + (sub ? 0 : 0)} textAnchor="middle" fill={color} fontFamily={mono} fontWeight={700} fontSize={88}>
      {texto}
    </text>
    {sub ? (
      <text x={x} y={y + 55} textAnchor="middle" fill={C.white} fontFamily={mono} fontWeight={700} fontSize={32}>
        {sub}
      </text>
    ) : null}
  </g>
);

// Emoji grande centrado (fuente Noto Color Emoji del sistema); `rot` en grados
export const Emoji: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number; readonly rot?: number; readonly children: React.ReactNode }> = ({
  x, y, s = 160, op = 1, rot = 0, children,
}) => (
  <text x={x} y={y} fontSize={s} textAnchor="middle" dominantBaseline="central" opacity={op} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
    {children}
  </text>
);
