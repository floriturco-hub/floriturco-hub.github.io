import React from "react";
import { AbsoluteFill, random } from "remotion";
import { Acabado, DefsEfectos } from "../components/Efectos";
import { mono } from "../theme";
import { Degradado, frac, H, Halo, Lienzo, Marca, osc, TAU, useBucle, W } from "./Base";

// Lo-fi en una estación espacial (calidad alta, 2026-11-30): estudiante flotando frente a la cúpula,
// la Tierra de noche girando (ciudades, nubes con rayos, aurora, luminiscencia del aire, amanecer orbital),
// escritorio con portátil, lámpara, planta y objetos en gravedad cero.
// Bucle perfecto: todo lo que se mueve hace un número entero de ciclos por bucle (97,5 s = 30 compases).

const VX = 1180; // centro de la cúpula
const VY = 455;
const VR = 400;
const TX = VX; // centro de la Tierra (solo se ve la parte de arriba)
const TY = 1300;
const TR = 880;
const INCL = -0.6; // inclinación del eje (rad): se ven el ecuador y las latitudes medias

type Lugar = { lat: number; lon: number; s: number; k: number };
const proyecta = (lat: number, lon: number) => {
  const X = Math.cos(lat) * Math.sin(lon);
  const Y = Math.sin(lat);
  const Z = Math.cos(lat) * Math.cos(lon);
  const Y2 = Y * Math.cos(INCL) - Z * Math.sin(INCL);
  const Z2 = Y * Math.sin(INCL) + Z * Math.cos(INCL);
  return { x: TX + TR * X, y: TY - TR * Y2, z: Z2 };
};

// Ciudades en racimos
const CIUDADES: Lugar[] = [];
for (let c = 0; c < 80; c++) {
  const lat0 = (random(`cl${c}`) * 75 - 15) * (Math.PI / 180);
  const lon0 = random(`cn${c}`) * TAU;
  const n = 6 + Math.floor(random(`cc${c}`) * 12);
  for (let i = 0; i < n; i++) {
    CIUDADES.push({
      lat: lat0 + (random(`cy${c}-${i}`) - 0.5) * 0.09,
      lon: lon0 + (random(`cx${c}-${i}`) - 0.5) * 0.12,
      s: 1 + random(`cs${c}-${i}`) * 2.4,
      k: i === 0 ? 1 : 0,
    });
  }
}
const NUBES_T = new Array(34).fill(0).map((_, i) => ({
  lat: (random(`nl${i}`) * 75 - 5) * (Math.PI / 180),
  lon: random(`nn${i}`) * TAU,
  r: 40 + random(`nr${i}`) * 90,
  rayo: random(`nk${i}`) > 0.6 ? Math.floor(random(`nf${i}`) * 1000) / 1000 : -1,
}));
const ESTRELLAS = new Array(220).fill(0).map((_, i) => ({
  x: VX - VR + random(`ex${i}`) * VR * 2,
  y: VY - VR + random(`ey${i}`) * VR * 1.3,
  r: 0.7 + random(`er${i}`) * 1.8,
  n: 2 + Math.floor(random(`en${i}`) * 7),
  d: random(`ed${i}`),
}));
// Vía Láctea: estrellas finas a lo largo de una banda diagonal
const LACTEA = new Array(260).fill(0).map((_, i) => {
  const u = random(`lu${i}`);
  const v = (random(`lv${i}`) - 0.5) * (random(`lw${i}`) * 120);
  return { x: VX - VR + u * VR * 2 + v * 0.42, y: VY - 320 + u * 330 + v, r: 0.5 + random(`lr${i}`) * 1.1 };
});

// Pulso periódico (n por bucle) estrecho, para rayos y luces
const pulso = (fase: number, n: number, d: number, ancho = 0.012) => {
  const u = frac(n * fase - d);
  return u < ancho ? 1 - u / ancho : 0;
};

const Cupula: React.FC<{ readonly fase: number }> = ({ fase }) => {
  const giro = TAU * fase; // una vuelta de la Tierra por bucle
  const amanecer = Math.max(0, osc(fase, 1, 0.25)) ** 3;
  const satelite = frac(fase * 1);
  const meteoro = frac(fase - 0.58);
  return (
    <g>
      <defs>
        <clipPath id="cupula">
          <circle cx={VX} cy={VY} r={VR} />
        </clipPath>
        <radialGradient id="espacio" cx="50%" cy="35%">
          <stop offset="0%" stopColor="#0C1236" />
          <stop offset="100%" stopColor="#02030C" />
        </radialGradient>
        <radialGradient id="noche" cx="50%" cy="10%" r="70%">
          <stop offset="0%" stopColor="#10264A" />
          <stop offset="60%" stopColor="#081428" />
          <stop offset="100%" stopColor="#040A16" />
        </radialGradient>
        <radialGradient id="sol" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#FFF2D0" stopOpacity={1} />
          <stop offset="25%" stopColor="#FFB45A" stopOpacity={0.8} />
          <stop offset="100%" stopColor="#FF6A2A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <g clipPath="url(#cupula)">
        <rect x={VX - VR} y={VY - VR} width={VR * 2} height={VR * 2} fill="url(#espacio)" />
        <ellipse cx={VX - 40} cy={VY - 150} rx={430} ry={70} transform={`rotate(-38 ${VX - 40} ${VY - 150})`}
          fill="#7A6AD8" opacity={0.13} filter="url(#neblina)" />
        {LACTEA.map((e, i) => (
          <circle key={`l${i}`} cx={e.x} cy={e.y} r={e.r} fill="#DCD6FF" opacity={0.35} />
        ))}
        {ESTRELLAS.map((e, i) => (
          <circle key={i} cx={e.x} cy={e.y} r={e.r} fill="#FFFFFF" opacity={0.35 + 0.3 * osc(fase, e.n, e.d)} />
        ))}
        {/* satélite que cruza una vez por bucle, con luz que parpadea */}
        <g opacity={satelite > 0.1 && satelite < 0.45 ? 1 : 0}>
          <circle cx={VX - VR + ((satelite - 0.1) / 0.35) * VR * 2} cy={VY - 230 + (satelite - 0.1) * 160} r={2.6} fill="#FFFFFF" />
          <circle cx={VX - VR + ((satelite - 0.1) / 0.35) * VR * 2} cy={VY - 230 + (satelite - 0.1) * 160} r={5}
            fill="#FF5A5A" opacity={pulso(fase, 40, 0, 0.3)} />
        </g>
        {/* la Tierra de noche */}
        <circle cx={TX} cy={TY} r={TR} fill="url(#noche)" />
        {NUBES_T.map((n, i) => {
          const p = proyecta(n.lat, n.lon + giro);
          if (p.z < 0.05 || p.y > VY + VR + 60) {
            return null;
          }
          const flash = n.rayo >= 0 ? Math.max(pulso(fase, 3, n.rayo, 0.01), 0.6 * pulso(fase, 3, n.rayo + 0.004, 0.008)) : 0;
          return (
            <g key={i}>
              <ellipse cx={p.x} cy={p.y} rx={n.r} ry={n.r * (0.35 + 0.65 * p.z) * 0.7} fill="#20324F" opacity={0.55 * p.z} filter="url(#neblina)" />
              {flash > 0 ? (
                <ellipse cx={p.x} cy={p.y} rx={n.r * 0.9} ry={n.r * 0.5} fill="#D6EAFF" opacity={0.9 * flash * p.z} filter="url(#brillo-fuerte)" />
              ) : null}
            </g>
          );
        })}
        <g filter="url(#brillo)">
          {CIUDADES.map((c, i) => {
            const p = proyecta(c.lat, c.lon + giro);
            if (p.z < 0.04 || p.y > VY + VR + 10) {
              return null;
            }
            return <circle key={i} cx={p.x} cy={p.y} r={c.s * (0.45 + 0.55 * p.z)} fill={c.k ? "#FFE3A0" : "#FFC260"} opacity={0.85 * Math.sqrt(p.z)} />;
          })}
        </g>
        {/* meteoro que arde en la atmósfera, debajo de la estación */}
        {meteoro < 0.03 ? (
          <line x1={VX - 260 + meteoro * 9000} y1={VY + 190 + meteoro * 1500} x2={VX - 330 + meteoro * 9000} y2={VY + 175 + meteoro * 1500}
            stroke="#B8FFD8" strokeWidth={3} strokeLinecap="round" opacity={1 - meteoro / 0.03} filter="url(#brillo)" />
        ) : null}
        {/* luminiscencia del aire (verde) y atmósfera azul en el borde */}
        <circle cx={TX} cy={TY} r={TR + 16} fill="none" stroke="#3DFFA6" strokeWidth={10} opacity={0.18} filter="url(#suave)" />
        <circle cx={TX} cy={TY} r={TR + 4} fill="none" stroke="#5FC8FF" strokeWidth={7} opacity={0.75} filter="url(#brillo)" />
        {/* aurora sobre el borde, a la izquierda */}
        <g filter="url(#brillo)" style={{ mixBlendMode: "screen" }}>
          {new Array(48).fill(0).map((_, i) => {
            const a = (-0.155 + (i / 47) * 0.12) * Math.PI;
            const alto = 60 + 50 * Math.max(0, osc(fase, 2, i / 15)) + 24 * osc(fase, 3, i / 7);
            const r0 = TR - 6;
            const x0 = TX + r0 * Math.sin(a);
            const y0 = TY - r0 * Math.cos(a);
            const x1 = TX + (r0 + alto) * Math.sin(a);
            const y1 = TY - (r0 + alto) * Math.cos(a);
            return (
              <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={i % 5 === 0 ? "#FF6A9A" : "#46FFB0"} strokeWidth={9}
                strokeLinecap="round" opacity={(0.4 + 0.3 * osc(fase, 4, i / 9)) * (1 - Math.abs(i - 24) / 28)} />
            );
          })}
        </g>
        {/* amanecer orbital en el borde derecho (una vez por bucle) */}
        <circle cx={VX + VR - 70} cy={TY - Math.sqrt(TR * TR - (VR - 70) ** 2)} r={260} fill="url(#sol)" opacity={0.85 * amanecer} />
        {/* reflejos del vidrio */}
        <path d={`M ${VX - 300} ${VY - 120} L ${VX - 150} ${VY - 300} L ${VX - 110} ${VY - 280} L ${VX - 260} ${VY - 100} Z`} fill="#FFFFFF" opacity={0.035} />
        <path d={`M ${VX + 160} ${VY + 250} L ${VX + 300} ${VY + 70} L ${VX + 320} ${VY + 85} L ${VX + 180} ${VY + 265} Z`} fill="#FFFFFF" opacity={0.03} />
      </g>
      {/* marco de la cúpula */}
      <circle cx={VX} cy={VY} r={VR + 24} fill="none" stroke="#2B2552" strokeWidth={48} />
      <circle cx={VX} cy={VY} r={VR + 2} fill="none" stroke="#4A4290" strokeWidth={4} />
      <circle cx={VX} cy={VY} r={VR + 46} fill="none" stroke="#1A1636" strokeWidth={6} />
      {new Array(16).fill(0).map((_, i) => {
        const a = (i / 16) * TAU;
        return <circle key={i} cx={VX + Math.cos(a) * (VR + 24)} cy={VY + Math.sin(a) * (VR + 24)} r={6} fill="#5A529A" />;
      })}
      <Halo id="resplandorTierra" cx={VX} cy={VY + 300} r={620} color="#4FA0FF" op={0.12} />
    </g>
  );
};

// Pared interior con paneles, remaches, tubos y cables flotando
const Pared: React.FC<{ readonly fase: number }> = ({ fase }) => (
  <g>
    <Degradado id="pared" arriba="#16133A" abajo="#0B0920" />
    <rect width={W} height={H} fill="url(#pared)" />
    {new Array(9).fill(0).map((_, i) => (
      <g key={i}>
        <rect x={i * 220 - 20} y={30} width={210} height={760} rx={14} fill="none" stroke="#211D4A" strokeWidth={3} />
        {[50, 770].map((y) => [i * 220, i * 220 + 170].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r={4} fill="#2C2760" />))}
      </g>
    ))}
    <rect x={40} y={0} width={26} height={H} fill="#1D1946" />
    <rect x={80} y={0} width={14} height={H} fill="#231E52" />
    {/* cables que flotan en gravedad cero */}
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M ${1680 + k * 30} 0 C ${1640 + k * 30 + 30 * osc(fase, 2, k / 3)} 200, ${1720 + k * 30 - 30 * osc(fase, 2, k / 3 + 0.3)} 380, ${1690 + k * 30} 560`}
        fill="none" stroke={["#3A2F6A", "#2E5A6A", "#5A2F4A"][k]} strokeWidth={9} strokeLinecap="round" />
    ))}
  </g>
);

// Guirnalda de luces cálidas
const Guirnalda: React.FC<{ readonly fase: number }> = ({ fase }) => {
  const pts = new Array(15).fill(0).map((_, i) => {
    const u = i / 14;
    return { x: 120 + u * 640, y: 80 + 70 * Math.sin(u * Math.PI) + 6 * osc(fase, 2, u) };
  });
  return (
    <g>
      <path d={`M ${pts.map((p) => `${p.x} ${p.y}`).join(" L ")}`} fill="none" stroke="#2A2450" strokeWidth={3} />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y + 12} r={24} fill="#FFC870" opacity={0.12} filter="url(#neblina)" />
          <circle cx={p.x} cy={p.y + 12} r={7} fill={i % 3 === 0 ? "#FF9AB0" : "#FFD27A"} opacity={0.75 + 0.25 * osc(fase, 6 + (i % 4), i / 7)} filter="url(#brillo)" />
        </g>
      ))}
    </g>
  );
};

// Escritorio: consola, portátil con una onda en pantalla, lámpara y planta bajo luz de cultivo
const Escritorio: React.FC<{ readonly fase: number }> = ({ fase }) => {
  const onda = new Array(40).fill(0).map((_, i) => `${i === 0 ? "M" : "L"} ${470 + i * 6.5} ${700 + 26 * Math.sin(i * 0.5 + TAU * 8 * fase) * (0.5 + 0.5 * osc(fase, 1))}`).join(" ");
  return (
    <g>
      <Halo id="lampara" cx={300} cy={820} r={420} color="#FFB45A" op={0.3} />
      <Halo id="pantallaLuz" cx={560} cy={690} r={300} color="#3FD8FF" op={0.16} />
      {/* consola */}
      <rect x={0} y={840} width={920} height={260} fill="#1F1A44" />
      <rect x={0} y={830} width={940} height={22} rx={8} fill="#342D6A" />
      {new Array(10).fill(0).map((_, i) => (
        <circle key={i} cx={60 + i * 80} cy={930} r={7} fill={["#3DFFA6", "#FFC870", "#5FC8FF", "#FF6A9A"][i % 4]}
          opacity={0.35 + 0.65 * Math.max(0, osc(fase, 3 + (i % 5), i / 10))} filter="url(#brillo)" />
      ))}
      {new Array(6).fill(0).map((_, i) => (
        <rect key={i} x={70 + i * 140} y={980} width={100} height={14} rx={7} fill="#2A2458" />
      ))}
      {/* portátil */}
      <path d="M 430 830 L 760 830 L 790 846 L 400 846 Z" fill="#3A3470" />
      <rect x={450} y={612} width={290} height={210} rx={10} fill="#141030" stroke="#3A3470" strokeWidth={6} />
      <rect x={462} y={624} width={266} height={186} rx={4} fill="#06122A" />
      <path d={onda} fill="none" stroke="#3FD8FF" strokeWidth={4} filter="url(#brillo)" />
      {new Array(4).fill(0).map((_, i) => (
        <rect key={i} x={478} y={646 + i * 16} width={60 + ((i * 47) % 90)} height={6} rx={3} fill="#5A5AA0" opacity={0.7} />
      ))}
      {/* lámpara articulada */}
      <rect x={170} y={812} width={90} height={18} rx={6} fill="#3A3470" />
      <path d="M 215 815 L 250 690 L 330 640" fill="none" stroke="#4A4290" strokeWidth={10} strokeLinecap="round" />
      <path d="M 300 615 L 380 640 L 350 680 Z" fill="#5A529A" />
      <circle cx={360} cy={665} r={12} fill="#FFE6A8" filter="url(#brillo-fuerte)" />
      <path d="M 352 672 L 300 830 L 470 830 Z" fill="#FFD48A" opacity={0.07} />
      {/* planta con luz de cultivo */}
      <Halo id="cultivo" cx={110} cy={700} r={170} color="#B060FF" op={0.22} />
      <rect x={60} y={560} width={110} height={10} rx={5} fill="#C080FF" filter="url(#brillo)" />
      <path d="M 70 830 L 80 760 L 150 760 L 160 830 Z" fill="#6A3F2A" />
      {[-0.9, -0.5, -0.15, 0.2, 0.55, 0.9].map((a, i) => {
        const b = a + 0.08 * osc(fase, 3, i / 6);
        return (
          <path key={i} d={`M 115 762 Q ${115 + Math.sin(b) * 60} ${700} ${115 + Math.sin(b) * 95} ${650 + Math.abs(a) * 40}`}
            fill="none" stroke={i % 2 ? "#3FA36B" : "#57C07F"} strokeWidth={14} strokeLinecap="round" />
        );
      })}
    </g>
  );
};

// Objetos flotando en gravedad cero (taza, lápiz, gotas de agua)
const Flotantes: React.FC<{ readonly fase: number }> = ({ fase }) => {
  const taza = { x: 300 + 18 * osc(fase, 1, 0.1), y: 520 + 16 * osc(fase, 2, 0.3), r: 8 * osc(fase, 1, 0.6) };
  const lapiz = { x: 640 + 14 * osc(fase, 1, 0.7), y: 470 + 12 * osc(fase, 2, 0.1), r: 360 * fase };
  return (
    <g>
      <g transform={`translate(${taza.x} ${taza.y}) rotate(${taza.r})`}>
        <rect x={-34} y={-40} width={68} height={80} rx={12} fill="#E8E6F0" />
        <rect x={-38} y={-50} width={76} height={18} rx={8} fill="#5FC8FF" />
        <path d="M 34 -18 q 28 0 28 22 q 0 22 -28 22" fill="none" stroke="#E8E6F0" strokeWidth={9} />
        <text x={0} y={14} textAnchor="middle" fill="#6A5ACD" fontFamily={mono} fontWeight={700} fontSize={26}>
          F0
        </text>
      </g>
      <g transform={`translate(${lapiz.x} ${lapiz.y}) rotate(${lapiz.r})`}>
        <rect x={-70} y={-7} width={120} height={14} fill="#FFC870" />
        <path d="M 50 -7 L 74 0 L 50 7 Z" fill="#E8C8A0" />
        <path d="M 66 -2 L 74 0 L 66 2 Z" fill="#2A2450" />
        <rect x={-82} y={-7} width={14} height={14} rx={3} fill="#FF6A9A" />
      </g>
      {[0, 1, 2].map((k) => {
        const a = TAU * (fase + k / 3);
        const x = 470 + Math.cos(a) * 70;
        const y = 400 + Math.sin(a) * 26 + 8 * osc(fase, 3, k / 3);
        const r = [14, 9, 11][k];
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={r} fill="#7FD8FF" opacity={0.45} />
            <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.3} fill="#FFFFFF" opacity={0.85} />
          </g>
        );
      })}
    </g>
  );
};

// Estudiante de espaldas, flotando frente a la cúpula con auriculares (pelo flotando)
const Estudiante: React.FC<{ readonly fase: number }> = ({ fase }) => {
  const dy = 9 * osc(fase, 2);
  const giro = 1.5 * osc(fase, 1, 0.2);
  return (
    <g transform={`translate(1150 ${700 + dy}) rotate(${giro})`}>
      {/* torso con sudadera */}
      <path d="M -150 380 Q -170 200 -110 120 Q -60 70 0 70 Q 60 70 110 120 Q 170 200 150 380 Z" fill="#3B3466" />
      <path d="M -110 120 Q -60 70 0 70 Q 60 70 110 120" fill="none" stroke="#7FD0FF" strokeWidth={4} opacity={0.5} />
      {/* cuello y cabeza */}
      <rect x={-26} y={40} width={52} height={50} rx={14} fill="#2A2350" />
      <ellipse cx={0} cy={-10} rx={78} ry={86} fill="#1A1430" />
      {/* gorro de lana con pompón que flota */}
      <path d="M -80 -26 Q -86 -112 0 -116 Q 86 -112 80 -26 Z" fill="#C2566E" />
      {[-48, -16, 16, 48].map((x) => (
        <path key={x} d={`M ${x} -34 Q ${x * 1.05} -80 ${x * 0.6} -110`} fill="none" stroke="#A8435A" strokeWidth={5} opacity={0.7} />
      ))}
      <rect x={-84} y={-40} width={168} height={28} rx={12} fill="#A8435A" />
      <path d="M -70 -84 Q 0 -128 70 -84" fill="none" stroke="#9FDCFF" strokeWidth={4} opacity={0.45} />
      <circle cx={6 + 6 * osc(fase, 2, 0.3)} cy={-132 + 5 * osc(fase, 2, 0.55)} r={22} fill="#E8E6F0" />
      <circle cx={-2 + 6 * osc(fase, 2, 0.3)} cy={-140 + 5 * osc(fase, 2, 0.55)} r={8} fill="#FFFFFF" opacity={0.6} />
      {/* auriculares */}
      <path d="M -84 -10 Q -90 -110 0 -112 Q 90 -110 84 -10" fill="none" stroke="#4A4290" strokeWidth={14} strokeLinecap="round" />
      <rect x={-104} y={-30} width={34} height={62} rx={14} fill="#5A529A" />
      <rect x={70} y={-30} width={34} height={62} rx={14} fill="#5A529A" />
      <circle cx={-87} cy={0} r={5} fill="#3DFFA6" opacity={0.5 + 0.5 * osc(fase, 15)} filter="url(#brillo)" />
    </g>
  );
};

// Panel de control a la derecha con un mapa de la órbita
const Panel: React.FC<{ readonly fase: number }> = ({ fase }) => {
  const orbita = new Array(60).fill(0).map((_, i) => `${i === 0 ? "M" : "L"} ${1652 + i * 3.6} ${720 + 40 * Math.sin((i / 59) * TAU)}`).join(" ");
  const p = fase;
  return (
    <g>
      <rect x={1630} y={620} width={250} height={200} rx={16} fill="#110E2A" stroke="#2C2760" strokeWidth={5} />
      <path d={orbita} fill="none" stroke="#3FD8FF" strokeWidth={3} opacity={0.6} />
      <circle cx={1652 + p * 212} cy={720 + 40 * Math.sin(p * TAU)} r={7} fill="#FFC870" filter="url(#brillo)" />
      <text x={1755} y={660} textAnchor="middle" fill="#8C88A8" fontFamily={mono} fontWeight={700} fontSize={20}>
        ÓRBITA · 90 MIN
      </text>
      {new Array(8).fill(0).map((_, i) => (
        <circle key={i} cx={1660 + (i % 4) * 60} cy={860 + Math.floor(i / 4) * 40} r={8} fill={["#FF6A9A", "#3DFFA6", "#FFC870", "#5FC8FF"][i % 4]}
          opacity={0.3 + 0.7 * Math.max(0, osc(fase, 2 + i, i / 8))} filter="url(#brillo)" />
      ))}
    </g>
  );
};

const MOTAS = new Array(30).fill(0).map((_, i) => ({
  x: random(`mx${i}`) * W, y: random(`my${i}`) * H, r: 2 + random(`mr${i}`) * 4,
  ax: 20 + random(`ma${i}`) * 60, ay: 10 + random(`mb${i}`) * 40, n: 1 + Math.floor(random(`mn${i}`) * 2), d: random(`md${i}`),
}));

export const EstacionEspacial: React.FC = () => {
  const { fase } = useBucle();
  return (
    <AbsoluteFill style={{ background: "#0B0920" }}>
      <DefsEfectos />
      <Lienzo fondo="#0B0920">
        <Pared fase={fase} />
        <Cupula fase={fase} />
        <Panel fase={fase} />
        <Guirnalda fase={fase} />
        <Estudiante fase={fase} />
        <Escritorio fase={fase} />
        <Flotantes fase={fase} />
        <g filter="url(#suave)">
          {MOTAS.map((m, i) => (
            <circle key={i} cx={m.x + m.ax * osc(fase, m.n, m.d)} cy={m.y + m.ay * osc(fase, m.n, m.d + 0.25)} r={m.r}
              fill="#FFE9C0" opacity={0.18} />
          ))}
        </g>
        <Marca />
      </Lienzo>
      <Acabado />
    </AbsoluteFill>
  );
};

// Miniatura para YouTube (1280x720): la escena con el título
export const EstacionEspacialMiniatura: React.FC = () => (
  <AbsoluteFill style={{ background: "#0B0920" }}>
    <div style={{ width: W, height: H, transform: `scale(${1280 / W})`, transformOrigin: "0 0" }}>
      <EstacionEspacial />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(5,4,18,0.88) 0%, rgba(5,4,18,0.55) 38%, rgba(5,4,18,0) 60%)" }} />
    <div style={{ position: "absolute", left: 56, top: 70, width: 600, fontFamily: mono, fontWeight: 700 }}>
      <div style={{ display: "inline-block", padding: "8px 22px", borderRadius: 12, background: "#46FFB0", color: "#05040F", fontSize: 34 }}>
        LOFI
      </div>
      <div style={{ marginTop: 22, fontSize: 92, lineHeight: 1.02, color: "#F2EEFF", textShadow: "0 6px 30px rgba(0,0,0,0.9)" }}>
        <div>ESTUDIA</div>
        <div>EN EL</div>
        <div style={{ color: "#FFC870" }}>ESPACIO</div>
      </div>
      <div style={{ marginTop: 26, fontSize: 30, color: "#B8B4D8" }}>música para estudiar y dormir</div>
    </div>
  </AbsoluteFill>
);
