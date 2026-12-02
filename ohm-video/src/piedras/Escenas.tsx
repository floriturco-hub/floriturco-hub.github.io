import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/piedras/narracion.wav (voz x1,12), sacados con Whisper.
// Calidad alta (estilo.md §11). Playa seca del desierto vista en diagonal.
export const T = {
  piedras: 0.72, // piedras
  valle: 2.04, // Valle
  muerte: 2.44, // Muerte
  estados: 3.12, // Estados
  rocas: 4.24, // rocas
  kilos: 5.36, // kilos
  rastros: 6.60, // rastros
  caminaran: 8.64, // caminaran
  y: 10.06, // Y
  final: 10.26, // final
  resolvieron: 11.22, // resolvieron
  durante: 13.08, // Durante
  decadas: 13.42, // décadas
  nadie: 13.82, // nadie
  teorias: 15.70, // teorías
  vientos: 17.16, // vientos
  campos: 18.34, // campos
  bromistas: 19.60, // bromistas
  hasta: 20.64, // hasta
  gps: 22.22, // GPS
  camaras: 23.28, // cámaras
  invierno: 24.38, // invierno
  lluvia: 25.12, // lluvia
  laguna: 25.80, // laguna
  congela: 27.22, // congela
  noche: 27.72, // noche
  por: 27.94, // Por
  sol: 29.38, // sol
  rompe: 29.56, // rompe
  placas: 30.44, // placas
  ventanas: 31.94, // ventanas
  brisa: 33.00, // brisa
  empuja: 33.76, // empuja
  placas2: 34.76, // placas
  arrastran: 35.16, // arrastran
  metros: 36.68, // metros
  minuto: 37.18, // minuto
  asi: 37.90, // Así
  fin: 39.44, // FIN
};

const SUELO = "#D9C9A3";
const GRIETAS = new Array(40).fill(0).map((_, i) => {
  const x = (i % 8) * 150 - 40 + random(`gx${i}`) * 50;
  const y = 1060 + Math.floor(i / 8) * 95 + random(`gy${i}`) * 30;
  return `M ${x} ${y} l ${60 + random(`ga${i}`) * 40} ${-10 + random(`gb${i}`) * 20} l ${30} ${50 + random(`gc${i}`) * 20}`;
});

const Suelo: React.FC<{ readonly noche?: number; readonly agua?: number; readonly hielo?: number }> = ({ noche = 0, agua = 0, hielo = 0 }) => (
  <g>
    {/* montañas */}
    <path d="M -60 1010 L 120 860 L 260 940 L 420 800 L 600 950 L 760 840 L 900 930 L 1140 820 L 1140 1010 Z" fill={noche > 0.5 ? "#2A2440" : "#7A5A6A"} />
    <rect x={-60} y={1000} width={1200} height={520} fill={SUELO} />
    {GRIETAS.map((d, i) => (
      <path key={i} d={d} stroke="#B8A27A" strokeWidth={3} fill="none" opacity={0.8} />
    ))}
    <rect x={-60} y={1000} width={1200} height={520} fill="#0A0820" opacity={noche * 0.55} />
    <rect x={-60} y={1000} width={1200} height={520} fill="#4FA8E8" opacity={agua * 0.45} />
    <rect x={-60} y={1000} width={1200} height={520} fill="#DFF4FF" opacity={hielo * 0.55} />
  </g>
);

// Roca irregular
const Roca: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly semilla?: string }> = ({ x, y, s = 1, semilla = "r" }) => {
  const pts = new Array(9).fill(0).map((_, i) => {
    const a = (i / 9) * Math.PI * 2;
    const r = 1 + 0.25 * (random(`${semilla}${i}`) - 0.5);
    return `${Math.cos(a) * 60 * r},${Math.sin(a) * 38 * r}`;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={6} cy={22} rx={64} ry={18} fill="#000" opacity={0.25} />
      <polygon points={pts.join(" ")} fill="#6A6470" />
      <path d="M -40 -18 Q -10 -36 30 -24" stroke="#9A94A0" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
};

// Rastro: surco desde el inicio hasta la fracción p del recorrido
const RUTAS = [
  { x0: 140, y0: 1440, x1: 420, y1: 1180, curva: 120 },
  { x0: 520, y0: 1460, x1: 760, y1: 1160, curva: -90 },
  { x0: 820, y0: 1400, x1: 960, y1: 1110, curva: 60 },
];
const punto = (r: (typeof RUTAS)[number], p: number) => ({
  x: r.x0 + (r.x1 - r.x0) * p + r.curva * Math.sin(p * Math.PI),
  y: r.y0 + (r.y1 - r.y0) * p,
});
const Rastros: React.FC<{ readonly p: number; readonly rocas?: boolean }> = ({ p, rocas = true }) => (
  <g>
    {RUTAS.map((r, i) => {
      const pts = new Array(30).fill(0).map((_, k) => {
        const q = punto(r, (k / 29) * p);
        return `${q.x},${q.y}`;
      });
      const fin = punto(r, p);
      return (
        <g key={i}>
          <polyline points={pts.join(" ")} fill="none" stroke="#A8916A" strokeWidth={34} strokeLinecap="round" />
          <polyline points={pts.join(" ")} fill="none" stroke="#C9B78F" strokeWidth={16} strokeLinecap="round" />
          {rocas ? <Roca x={fin.x} y={fin.y} s={0.9 - i * 0.1} semilla={`r${i}`} /> : null}
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Suelo />
    <Rastros p={0.75 + 0.03 * Math.sin(t)} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿quién mueve estas piedras?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.valle], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Valle de la Muerte: rocas de cientos de kilos con largos rastros, como si caminaran solas
export const Valle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.rastros - 0.4, T.caminaran + 0.6], [0.05, 0.8], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.valle, T.y], [1, 1.05])}>
        <Suelo />
        <Rastros p={p} />
        <Tarjeta x={190} y={540} w={700} h={120} op={aparece(t, T.valle - 0.1)}>
          <Texto x={540} y={612} size={46} color={C.yellow}>
            Valle de la Muerte
          </Texto>
        </Tarjeta>
        <Texto x={540} y={720} size={34} color={C.white} op={aparece(t, T.estados)}>
          Estados Unidos
        </Texto>
        <Cifra x={540} y={900} texto="100+ kg" sub="cientos de kilos" op={aparece(t, T.kilos) * (1 - aparece(t, T.caminaran - 0.3))} color={C.white} w={460} />
        <Texto x={540} y={880} size={40} color={C.cyan} op={aparece(t, T.caminaran)}>
          ...como si caminaran solas
        </Texto>
      </Lienzo>
    </>
  );
};

// C. Bucle abierto: cómo lo resolvieron en 2014
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y, T.durante], [1, 1.05])}>
        <Suelo />
        <Rastros p={0.8} />
        <BucleAbierto t={t} d={T.final} hasta={T.durante} texto="cómo lo resolvieron en 2014: al final" />
        <Cifra x={540} y={820} texto="2014" op={aparece(t, T.resolvieron)} color={C.yellow} w={340} />
      </Lienzo>
    </>
  );
};

// D. Durante décadas nadie las vio moverse; teorías: vientos, magnetismo, bromistas
export const Teorias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tarjeta = (i: number, d: number, texto: string, icono: React.ReactNode) => (
    <g opacity={aparece(t, d)}>
      <Tarjeta x={140} y={760 + i * 210} w={800} h={170} />
      <g transform={`translate(260 ${845 + i * 210})`}>{icono}</g>
      <Texto x={380} y={862 + i * 210} size={44} color={C.white} anchor="start">
        {texto}
      </Texto>
      <Cruz x={870} y={845 + i * 210} s={44} op={aparece(t, d + 0.7)} />
    </g>
  );
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.durante, T.hasta], [1, 1.04])}>
        <Texto x={540} y={600} size={44} color={C.white} op={aparece(t, T.decadas)}>
          décadas sin verlas moverse
        </Texto>
        {/* nadie las vio: ojo tachado */}
        <g opacity={aparece(t, T.decadas) * (1 - aparece(t, T.vientos - 0.4))}>
          <path d="M 300 1030 Q 540 820 780 1030 Q 540 1240 300 1030 Z" fill="#E9EEF5" />
          <circle cx={540} cy={1030} r={90} fill="#5A8AC8" />
          <circle cx={540} cy={1030} r={44} fill="#0E0B22" />
          <Cruz x={540} y={1030} s={150} op={aparece(t, T.nadie)} />
        </g>
        <Texto x={540} y={680} size={36} color={C.yellow} op={aparece(t, T.teorias)}>
          teorías de todo tipo:
        </Texto>
        {tarjeta(
          0,
          T.vientos,
          "vientos huracanados",
          <g>
            {[-30, 0, 30].map((y) => (
              <path key={y} d={`M -60 ${y} q 40 -20 80 0 q 20 10 40 -6`} stroke={C.cyan} strokeWidth={8} fill="none" strokeLinecap="round" />
            ))}
          </g>,
        )}
        {tarjeta(
          1,
          T.campos,
          "campos magnéticos",
          <g>
            <path d="M -50 -50 L -50 20 A 50 50 0 0 0 50 20 L 50 -50 L 20 -50 L 20 20 A 20 20 0 0 1 -20 20 L -20 -50 Z" fill={C.red} />
            <rect x={-50} y={-60} width={30} height={22} fill="#E9EEF5" />
            <rect x={20} y={-60} width={30} height={22} fill="#E9EEF5" />
          </g>,
        )}
        {tarjeta(2, T.bromistas, "bromistas", <Persona x={0} y={40} s={0.45} color={C.purpleLight} />)}
      </Lienzo>
    </>
  );
};

// E. Unos científicos les pusieron GPS y cámaras
export const Gps: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hasta, T.invierno], [1, 1.05])}>
        <Suelo />
        <Roca x={420} y={1260} s={2.2} semilla="g" />
        <g opacity={aparece(t, T.gps)}>
          <rect x={390} y={1150} width={60} height={40} rx={8} fill="#2A2F3A" />
          <line x1={430} y1={1150} x2={450} y2={1080} stroke="#E9EEF5" strokeWidth={5} />
          <circle cx={450} cy={1076} r={8} fill={C.red} />
          {[0, 1, 2].map((k) => {
            const u = ((t - T.gps) * 1.2 + k / 3) % 1;
            return <path key={k} d={`M ${450 - 30 - u * 60} ${1060 - u * 40} A ${40 + u * 70} ${40 + u * 70} 0 0 1 ${450 + 30 + u * 60} ${1060 - u * 40}`} fill="none" stroke={C.cyan} strokeWidth={5 * (1 - u)} opacity={1 - u} />;
          })}
          <Texto x={450} y={980} size={44} color={C.cyan}>
            GPS
          </Texto>
        </g>
        <g opacity={aparece(t, T.camaras)}>
          <line x1={820} y1={1300} x2={780} y2={1450} stroke="#8A90A4" strokeWidth={8} />
          <line x1={820} y1={1300} x2={860} y2={1450} stroke="#8A90A4" strokeWidth={8} />
          <rect x={760} y={1230} width={120} height={80} rx={12} fill="#2A2F3A" />
          <circle cx={760} cy={1270} r={26} fill="#5FC8FF" />
          <circle cx={860} cy={1245} r={8} fill={C.red} opacity={0.5 + 0.5 * Math.sin(t * 8)} />
          <Texto x={820} y={1190} size={36} color={C.white}>
            cámaras
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// F. En invierno la lluvia forma una laguna poco profunda que se congela de noche
export const Laguna: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const agua = interpolate(t, [T.lluvia, T.laguna + 0.5], [0, 1], clamp);
  const noche = interpolate(t, [T.congela - 0.4, T.congela + 0.2], [0, 1], clamp);
  const hielo = interpolate(t, [T.congela, T.noche + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.invierno, T.por], [1, 1.05])}>
        <Suelo noche={noche} agua={agua * (1 - hielo)} hielo={hielo} />
        <Rastros p={0.35} />
        {/* lluvia */}
        <g opacity={aparece(t, T.lluvia) * (1 - noche)}>
          {new Array(40).fill(0).map((_, i) => {
            const y = 520 + ((t * 900 + i * 97) % 520);
            const x = (i * 53) % 1080;
            return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 40} stroke="#9FD4FF" strokeWidth={4} opacity={0.7} />;
          })}
        </g>
        <g opacity={noche}>
          <circle cx={820} cy={680} r={70} fill="#F2F0E0" filter="url(#brillo)" />
          <circle cx={845} cy={665} r={60} fill="#0E0B22" />
        </g>
        <Texto x={540} y={600} size={40} color={C.cyan} op={aparece(t, T.laguna) * (1 - noche)}>
          laguna de pocos centímetros
        </Texto>
        <Texto x={400} y={600} size={40} color="#DFF4FF" op={aparece(t, T.congela)}>
          se congela de noche
        </Texto>
      </Lienzo>
    </>
  );
};

// Placas de hielo sobre la laguna
const PLACAS = [
  { x: 40, y: 1060, w: 300, h: 120 },
  { x: 380, y: 1040, w: 320, h: 110 },
  { x: 740, y: 1070, w: 300, h: 130 },
  { x: 100, y: 1230, w: 340, h: 120 },
  { x: 500, y: 1220, w: 300, h: 130 },
  { x: 840, y: 1250, w: 260, h: 110 },
];
const Placas: React.FC<{ readonly roto: number; readonly dx: number; readonly t: number }> = ({ roto, dx, t }) => (
  <g>
    {PLACAS.map((p, i) => {
      const sx = (random(`px${i}`) - 0.5) * 30 * roto + dx * (0.8 + 0.4 * random(`pv${i}`));
      return (
        <g key={i} transform={`translate(${sx} ${(random(`py${i}`) - 0.5) * 20 * roto})`}>
          <polygon points={`${p.x},${p.y} ${p.x + p.w},${p.y + 10} ${p.x + p.w - 20},${p.y + p.h} ${p.x + 10},${p.y + p.h - 6}`} fill="#E6F7FF" opacity={0.7} stroke="#FFFFFF" strokeWidth={4} />
          <line x1={p.x + 30} y1={p.y + 30} x2={p.x + 110} y2={p.y + 20} stroke="#FFFFFF" strokeWidth={6} opacity={0.6 + 0.3 * Math.sin(t * 3 + i)} />
        </g>
      );
    })}
  </g>
);

// G. El sol rompe el hielo en placas finas como ventanas, y una brisa suave las empuja
export const Hielo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const roto = interpolate(t, [T.rompe, T.placas + 0.4], [0, 1], clamp);
  const dx = interpolate(t, [T.empuja, T.placas2], [0, 40], clamp);
  const amanece = interpolate(t, [T.por, T.sol + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.por, T.placas2], [1, 1.05])}>
        <Suelo noche={1 - amanece} agua={0.8} />
        <Rastros p={0.35} />
        <circle cx={180} cy={980 - 260 * amanece} r={80} fill="#FFC23A" filter="url(#brillo)" opacity={amanece} />
        <g opacity={1 - roto}>
          <rect x={-60} y={1000} width={1200} height={520} fill="#E6F7FF" opacity={0.55} />
        </g>
        <g opacity={roto}>
          <Placas roto={roto} dx={dx} t={t} />
        </g>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.placas) * (1 - aparece(t, T.brisa - 0.3))}>
          placas finas, grandes como ventanas
        </Texto>
        <g opacity={aparece(t, T.brisa)}>
          {[700, 790, 880].map((y, i) => (
            <path key={y} d={`M ${120 + ((t * 200 + i * 120) % 300)} ${y} q 60 -24 120 0 q 30 12 60 -8`} stroke={C.cyan} strokeWidth={7} fill="none" strokeLinecap="round" />
          ))}
          <Texto x={700} y={600} size={40} color={C.cyan}>
            brisa suave →
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.sol} x={180} y={720} tam={120} color="#FFE9A8" />
    </>
  );
};

// H. Las placas arrastran las piedras, unos metros por minuto
export const Arrastran: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.arrastran - 0.2, T.asi], [0.35, 0.75], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.placas2, T.asi], [1, 1.06])}>
        <Suelo agua={0.8} />
        <Rastros p={p} />
        <g opacity={0.85}>
          {RUTAS.map((r, i) => {
            const q = punto(r, p);
            return <polygon key={i} points={`${q.x - 150},${q.y + 40} ${q.x - 20},${q.y + 50} ${q.x - 10},${q.y - 40} ${q.x - 160},${q.y - 30}`} fill="#E6F7FF" opacity={0.6} stroke="#FFFFFF" strokeWidth={4} />;
          })}
        </g>
        <Cifra x={540} y={760} texto="metros/min" sub="las placas arrastran las piedras" op={aparece(t, T.metros)} color={C.cyan} w={720} />
        <Particulas t={t} d={T.arrastran} x={420} y={1180} n={20} semilla="ar" angulo={-60} apertura={60} velocidad={160} gravedad={200} vida={0.8} duracion={2} tam={4} colores={["#C9B78F", "#FFFFFF"]} brillo={false} />
      </Lienzo>
      <Onda t={t} d={T.arrastran} x={420} y={1180} r={180} color={C.cyan} />
    </>
  );
};

// I. Cierre: así se mueven estas piedras (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
