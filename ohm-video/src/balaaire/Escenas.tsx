import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/balaaire/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Solo se dibuja la bala: nunca un arma apuntando a personas.
export const T = {
  aire: 1.12, // aire
  vuelve: 1.78, // Vuelve
  final: 2.98, // final
  ano: 4.20, // Año
  peligrosa: 4.96, // peligrosa
  disparada: 6.42, // disparada
  sube: 7.32, // sube
  kilometro: 8.22, // kilómetro
  frena: 9.16, // frena
  caer: 10.30, // caer
  vertical: 11.86, // vertical
  tumbos: 13.12, // tumbos
  frena2: 14.26, // frena
  kilometros: 16.44, // kilómetros
  suficiente: 17.72, // suficiente
  pero: 19.18, // Pero
  inclinada: 22.44, // inclinada
  giro: 24.08, // giro
  punta: 24.94, // punta
  lejos: 26.60, // lejos
  por: 27.82, // Por
  ano2: 28.90, // Año
  mexico: 29.72, // México
  heridos: 32.10, // heridos
  venir: 34.34, // venir
  siempre: 35.78, // siempre
  fin: 37.32, // FIN
};

const LATON = "#D8A060";
const CIUDAD = new Array(18).fill(0).map((_, i) => ({ x: -20 + i * 64, h: 120 + random(`ch${i}`) * 260 }));

const Bala: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -40 -14 L 18 -14 Q 46 -10 56 0 Q 46 10 18 14 L -40 14 Z" fill={LATON} />
    <rect x={-40} y={-14} width={10} height={28} fill="#A87040" />
    <path d="M 18 -14 Q 46 -10 56 0" fill="none" stroke="#FFE0B0" strokeWidth={3} opacity={0.7} />
  </g>
);

const Ciudad: React.FC<{ readonly luz?: number }> = ({ luz = 1 }) => (
  <g>
    {CIUDAD.map((b, i) => (
      <g key={i}>
        <rect x={b.x} y={1500 - b.h} width={56} height={b.h + 300} fill="#0B0918" />
        {new Array(Math.floor(b.h / 50)).fill(0).map((_, j) => (
          <rect key={j} x={b.x + 14} y={1500 - b.h + 20 + j * 50} width={10} height={14} fill={C.yellow} opacity={random(`w${i}${j}`) > 0.5 ? 0.5 * luz : 0} />
        ))}
      </g>
    ))}
    <rect x={-100} y={1500} width={1280} height={400} fill="#07060F" />
  </g>
);

const FUEGOS = [0.3, 1.1, 1.9, 2.7];
const Fuegos: React.FC<{ readonly t: number; readonly base?: number; readonly lados?: boolean }> = ({ t, base = 0, lados = false }) => (
  <>
    {FUEGOS.map((d, i) => (
      <Particulas key={i} t={t} d={base + d} x={(lados ? [170, 910, 230, 850] : [260, 800, 480, 900])[i]} y={(lados ? [760, 720, 960, 900] : [620, 560, 520, 700])[i]} n={46} semilla={`fu${i}${base}`}
        velocidad={420} gravedad={180} vida={1.3} duracion={0.05} tam={5} colores={[["#FF6A9A", "#FFD27A"], ["#5FC8FF", "#FFFFFF"], ["#3DFFA6", "#FFD27A"], ["#C080FF", "#FF6A9A"]][i]} />
    ))}
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const u = ((t % 2.4) / 2.4);
  return (
    <>
      <Fuegos t={t % 3.2} />
      <Ciudad />
      <line x1={540} y1={1500 - u * 900} x2={540} y2={1500 - u * 900 + 160} stroke={LATON} strokeWidth={4} opacity={0.5} filter="url(#brillo)" />
      <Bala x={540} y={1500 - u * 900} r={-90} s={1.4} />
      <Texto x={860} y={640} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿adónde va una bala al aire?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.vuelve], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Vuelve a bajar + bucle abierto (Año Nuevo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.vuelve, T.vuelve + 1.6], [0, 1], clamp);
  const y = 1450 - 800 * Math.sin(p * Math.PI);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vuelve, T.disparada], [1, 1.05])}>
        <Ciudad luz={0.7} />
        <Bala x={540} y={y} r={p < 0.5 ? -90 : 90} s={1.4} />
        <Flecha x1={760} y1={1300} x2={760} y2={760} color={C.cyan} op={aparece(t, T.vuelve)} />
        <Flecha x1={860} y1={760} x2={860} y2={1300} color={C.red} op={aparece(t, T.vuelve + 0.6)} />
        <BucleAbierto t={t} d={T.final} hasta={T.disparada} texto="por qué en Año Nuevo: al final" />
      </Lienzo>
    </>
  );
};

// C. Sube más de un kilómetro, se frena y empieza a caer
export const Sube: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.disparada, T.frena + 0.6], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) * (1 - x) });
  const cae = interpolate(t, [T.caer, T.vertical], [0, 0.25], clamp);
  const alt = Math.round(1200 * p * (1 - cae * 0.6));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.disparada, T.vertical], [1, 1.05])}>
        <rect x={120} y={560} width={24} height={900} rx={12} fill="#2A2440" />
        <rect x={120} y={1460 - 900 * p * (1 - cae)} width={24} height={900 * p * (1 - cae)} rx={12} fill={C.cyan} filter="url(#brillo)" />
        <Texto x={260} y={560} size={30} color={C.grey} anchor="start">
          altura
        </Texto>
        <Bala x={540} y={1460 - 860 * p * (1 - cae)} r={cae > 0 ? 90 : -90} s={1.5} />
        <Cifra x={760} y={760} texto={`${alt} m`} op={aparece(t, T.sube)} w={360} color={C.cyan} />
        <Texto x={760} y={980} size={34} color={C.yellow} op={aparece(t, T.frena)}>
          se frena...
        </Texto>
        <Texto x={760} y={1060} size={34} color={C.red} op={aparece(t, T.caer)}>
          ...y cae
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Si sale vertical cae dando tumbos y el aire la frena: aún más de 200 km/h
export const Vertical: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const y = 600 + ((t - T.vertical) * 160) % 700;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vertical, T.pero], [1, 1.05])}>
        <Bala x={540} y={y} r={t * 400} s={1.6} />
        <g opacity={aparece(t, T.frena2)}>
          {[-1, 0, 1].map((k) => (
            <Flecha key={k} x1={540 + k * 120} y1={y + 260} x2={540 + k * 120} y2={y + 120} color="#BFE8FF" grosor={6} />
          ))}
          <Texto x={720} y={y + 200} size={30} color="#BFE8FF" anchor="start">
            el aire la frena
          </Texto>
        </g>
        <Texto x={540} y={540} size={36} color={C.white} op={aparece(t, T.tumbos)}>
          cae dando tumbos
        </Texto>
        <Cifra x={540} y={1420} texto="+200 km/h" sub="suficiente para herir" op={aparece(t, T.kilometros)} color={C.red} w={560} />
      </Lienzo>
    </>
  );
};

// E. Si sale inclinada conserva su giro, cae de punta, mucho más rápido y lejos
export const Inclinada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.inclinada, T.lejos + 0.4], [0, 1], clamp);
  const x = 140 + 820 * p;
  const y = 1350 - 640 * 4 * p * (1 - p);
  const ang = (Math.atan2(-640 * 4 * (1 - 2 * p), 820) * 180) / Math.PI;
  const tray = new Array(40).fill(0).map((_, i) => {
    const u = (i / 39) * p;
    return `${140 + 820 * u},${1350 - 640 * 4 * u * (1 - u)}`;
  });
  const vert = aparece(t, T.pero) * (1 - aparece(t, T.inclinada - 0.3));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.por], [1, 1.05])}>
        <rect x={-100} y={1350} width={1280} height={300} fill="#1A1438" />
        <polyline points={tray.join(" ")} fill="none" stroke={LATON} strokeWidth={5} strokeDasharray="16 12" opacity={0.7} filter="url(#brillo)" />
        {/* casi nadie dispara perfectamente vertical */}
        <g opacity={vert}>
          <line x1={540} y1={1340} x2={540} y2={700} stroke={C.white} strokeWidth={6} strokeDasharray="18 14" opacity={0.7} />
          <Texto x={540} y={660} size={34} color={C.white}>
            perfectamente vertical
          </Texto>
          <Cruz x={540} y={1000} s={80} op={aparece(t, T.pero + 0.4)} />
          {[-24, -12, 12, 24].map((g, i) => (
            <line key={g} x1={540} y1={1340} x2={540 + 640 * Math.sin((g * Math.PI) / 180)} y2={1340 - 640 * Math.cos((g * Math.PI) / 180)} stroke={LATON} strokeWidth={6} strokeDasharray="18 14" opacity={aparece(t, T.pero + 1.2 + i * 0.2) * 0.8} />
          ))}
        </g>
        <g opacity={aparece(t, T.inclinada)}>
          <Bala x={x} y={y} r={ang} s={1.4} />
        </g>
        <Texto x={540} y={540} size={36} color={C.white} op={aparece(t, T.giro)}>
          conserva su giro
        </Texto>
        <Texto x={540} y={600} size={36} color={C.orange} op={aparece(t, T.punta)}>
          y cae de punta
        </Texto>
        <Onda t={t} d={T.lejos + 0.4} x={960} y={1350} r={200} color={C.orange} />
        <Texto x={880} y={1440} size={32} color={C.orange} op={aparece(t, T.lejos)}>
          lejos
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.lejos + 0.4} color={C.orange} />
    </>
  );
};

// F. Cada Año Nuevo hay heridos y muertos por balas que nadie vio venir
export const AnoNuevo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.por, T.siempre], [1, 1.05])}>
        <Fuegos t={(t - T.por) % 3.2} base={0} lados />
        <Ciudad />
        <Texto x={540} y={540} size={48} color={C.yellow} op={aparece(t, T.ano2)}>
          Año Nuevo
        </Texto>
        <Texto x={540} y={610} size={32} color={C.white} op={aparece(t, T.mexico)}>
          México, Puerto Rico...
        </Texto>
        {/* señal de peligro */}
        <g opacity={aparece(t, T.heridos)} filter="url(#brillo)">
          <path d="M 540 760 L 680 1010 L 400 1010 Z" fill="none" stroke={C.red} strokeWidth={14} strokeLinejoin="round" />
          <rect x={532} y={830} width={16} height={110} rx={8} fill={C.red} />
          <circle cx={540} cy={970} r={11} fill={C.red} />
        </g>
        <Texto x={540} y={1110} size={34} color={C.red} op={aparece(t, T.venir)}>
          balas que nadie vio venir
        </Texto>
        <Destello t={t} d={T.heridos} x={680} y={760} tam={90} color={C.red} />
      </Lienzo>
    </>
  );
};

// G. Cierre: una bala al aire siempre cae en algún lugar (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.siempre, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
