import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cereal/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Cereal genérico, sin marcas.
export const T = {
  junta: 0.96, // junta
  aros: 2.04, // aros
  agrupados: 4.30, // agrupados
  final: 5.36, // final
  borde: 7.12, // borde
  flota: 8.74, // flota
  superficie: 10.18, // superficie
  hunde: 11.74, // hunde
  trampolin: 13.18, // trampolín
  cerca: 14.84, // cerca
  hondonada: 16.62, // hondonada
  acercan: 18.24, // acercan
  grupos: 20.28, // grupos
  tension: 21.26, // tensión
  cheerios: 24.36, // Cheerios
  borde2: 25.82, // borde
  sube: 26.90, // sube
  pared: 28.26, // pared
  rampa: 29.66, // rampa
  arriba: 31.50, // arriba
  orilla: 33.76, // orilla
  eso: 34.56, // eso
  fin: 35.90, // FIN
};

const ARO = "#E8B860";
const LECHE = "#F4F2EC";

// Aros vistos desde arriba en un tazón; junta = 0 sueltos .. 1 en grupos; orilla = 0..1 pegados al borde
const AROS = new Array(22).fill(0).map((_, i) => ({ a: random(`a${i}`) * Math.PI * 2, r: 60 + random(`r${i}`) * 220, g: i % 4 }));
const Tazon: React.FC<{ readonly junta?: number; readonly orilla?: number; readonly t: number }> = ({ junta = 0, orilla = 0, t }) => (
  <g>
    <circle cx={540} cy={1040} r={360} fill="#5A8AC8" />
    <circle cx={540} cy={1040} r={330} fill={LECHE} />
    {AROS.map((p, i) => {
      const gx = 540 + Math.cos(p.g * 1.57 + 0.6) * 150;
      const gy = 1040 + Math.sin(p.g * 1.57 + 0.6) * 150;
      const sx = 540 + Math.cos(p.a + t * 0.05) * p.r;
      const sy = 1040 + Math.sin(p.a + t * 0.05) * p.r;
      const off = (i % 5) * 0.9;
      const cx0 = sx + (gx + Math.cos(off) * 40 - sx) * junta;
      const cy0 = sy + (gy + Math.sin(off) * 40 - sy) * junta;
      const ox = 540 + Math.cos(p.a) * 300;
      const oy = 1040 + Math.sin(p.a) * 300;
      const cx = cx0 + (ox - cx0) * orilla;
      const cy = cy0 + (oy - cy0) * orilla;
      return (
        <g key={i}>
          <circle cx={cx} cy={cy} r={24} fill={ARO} />
          <circle cx={cx} cy={cy} r={9} fill={LECHE} />
        </g>
      );
    })}
  </g>
);

// Superficie de la leche de perfil con hondonadas bajo cada aro
const Perfil: React.FC<{ readonly aros: number[]; readonly hondo: number }> = ({ aros, hondo }) => {
  const pts = [];
  for (let x = 100; x <= 980; x += 10) {
    let y = 1000;
    for (const a of aros) {
      y += hondo * 40 * Math.exp(-((x - a) ** 2) / 4000);
    }
    pts.push(`${x},${y}`);
  }
  return (
    <g>
      <path d={`M 100 1000 L ${pts.join(" L ")} L 980 1400 L 100 1400 Z`} fill={LECHE} />
      <polyline points={pts.join(" ")} fill="none" stroke="#C8D2E4" strokeWidth={5} />
      {aros.map((a, i) => (
        <rect key={i} x={a - 50} y={1000 + hondo * 40 - 34} width={100} height={30} rx={14} fill={ARO} />
      ))}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Tazon t={t} junta={0.5 + 0.5 * Math.sin(t * 0.8)} />
    <Texto x={890} y={700} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el cereal se junta?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.aros], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ARO} />
    </>
  );
};

// B. Los aros terminan agrupados + bucle abierto (por qué se pegan al borde)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aros, T.flota], [1, 1.05])}>
        <Tazon t={t} junta={interpolate(t, [T.aros, T.agrupados + 0.6], [0, 1], clamp)} />
        <BucleAbierto t={t} d={T.final} hasta={T.flota} texto="por qué se pegan al borde: al final" />
      </Lienzo>
    </>
  );
};

// C. Cada aro flota y hunde un poco la superficie a su alrededor, como un trampolín
export const Trampolin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.flota, T.cerca], [1, 1.05])}>
        <Perfil aros={[540]} hondo={aparece(t, T.hunde - 0.3)} />
        <Texto x={540} y={720} size={40} color={C.white} op={aparece(t, T.superficie)}>
          hunde la superficie de la leche
        </Texto>
        <Texto x={540} y={1300} size={40} color={C.cyan} op={aparece(t, T.trampolin)}>
          como un trampolín
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Dos aros cerca caen hacia la hondonada del otro y se juntan en grupos
export const Hondonada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.hondonada, T.acercan + 0.6], [0, 1], clamp);
  const grupos = aparece(t, T.grupos);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cerca, T.tension], [1, 1.05])}>
        <g opacity={1 - grupos}>
          <Perfil aros={[360 + 120 * k, 720 - 120 * k]} hondo={1} />
          <Flecha x1={400} y1={900} x2={480} y2={900} color={C.yellow} op={aparece(t, T.hondonada)} />
          <Flecha x1={680} y1={900} x2={600} y2={900} color={C.yellow} op={aparece(t, T.hondonada)} />
          <Texto x={540} y={720} size={38} color={C.white} op={aparece(t, T.cerca)}>
            cada uno cae hacia el otro
          </Texto>
        </g>
        <g opacity={grupos}>
          <Tazon t={t} junta={1} />
          <Texto x={540} y={620} size={40} color={C.yellow}>
            se juntan en grupos
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Es la tensión superficial: los científicos lo llaman efecto Cheerios
export const Tension: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tension, T.borde2], [1, 1.05])}>
        <Tazon t={t} junta={1} />
        <Tarjeta x={190} y={600} w={700} h={130} op={aparece(t, T.tension - 0.2)}>
          <Texto x={540} y={682} size={46} color={C.cyan}>
            tensión superficial
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1460} size={40} color={C.yellow} op={aparece(t, T.cheerios)}>
          «efecto Cheerios»
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cheerios} x={760} y={1420} tam={80} color={C.yellow} />
    </>
  );
};

// F. La leche sube junto a la pared del tazón y forma una rampa; los aros suben y se quedan en la orilla
export const Borde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.arriba - 0.3, T.orilla + 0.4], [0, 1], clamp);
  const curva = (x: number) => 1060 - 160 * Math.exp(-(980 - x) / 90) * aparece(t, T.sube);
  const pts = [];
  for (let x = 100; x <= 980; x += 10) {
    pts.push(`${x},${curva(x)}`);
  }
  const ax = 600 + 320 * sube;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.borde2, T.eso], [1, 1.05])}>
        <rect x={980} y={700} width={40} height={700} fill="#5A8AC8" />
        <path d={`M 100 1060 L ${pts.join(" L ")} L 980 1400 L 100 1400 Z`} fill={LECHE} />
        <polyline points={pts.join(" ")} fill="none" stroke="#C8D2E4" strokeWidth={5} />
        <rect x={ax - 50} y={curva(ax) - 30} width={100} height={30} rx={14} fill={ARO} transform={`rotate(${-30 * sube} ${ax} ${curva(ax)})`} />
        <Texto x={540} y={720} size={38} color={C.white} op={aparece(t, T.sube)}>
          la leche sube junto a la pared
        </Texto>
        <Texto x={760} y={880} size={36} color={C.cyan} op={aparece(t, T.rampa)}>
          una rampa
        </Texto>
        <Texto x={540} y={1300} size={38} color={C.yellow} op={aparece(t, T.orilla)}>
          y se quedan pegados a la orilla
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.orilla} x={940} y={920} r={160} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso el cereal se junta (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
