import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/islaserpientes/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Queimada Grande (Brasil): Bothrops insularis, endémica; aislada al subir el mar hace
// ~11.000 años; caza aves migratorias; acceso restringido a científicos y la Marina.
export const T = {
  brasil: 2.58, // Brasil
  prohibido: 4.29, // prohibido
  final: 6.18, // final
  queimada: 9.53, // Queimada
  miles: 11.56, // miles
  once: 15.31, // once
  aislada: 17.82, // aislada
  atrapadas: 19.60, // atrapadas
  suelo: 20.73, // suelo
  cazar: 24.36, // cazar
  aves: 24.73, // aves
  cientificos: 28.00, // científicos
  yp: 29.60, // ¿Y
  mordido: 31.20, // mordido
  pierde: 33.24, // pierde
  segundos: 35.64, // segundos
  eso: 36.73, // eso
  fin: 38.98, // FIN
};

const MAR = "#1A6A9A";
const DORADA = "#D8A838";

// Serpiente ondulante (dorada)
const Serpiente: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly op?: number }> = ({ x, y, t, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d={`M -80 0 Q -50 ${-20 * Math.sin(t * 4)} -20 0 T 40 0 T 90 ${-6 * Math.sin(t * 4)}`} stroke={DORADA} strokeWidth={16} fill="none" strokeLinecap="round" />
    <ellipse cx={100} cy={-6 * Math.sin(t * 4)} rx={20} ry={13} fill="#B88828" />
    <circle cx={106} cy={-10 - 6 * Math.sin(t * 4)} r={3} fill="#1A1A1A" />
  </g>
);

// Isla verde en el mar
const Isla: React.FC<{ readonly t: number; readonly x?: number; readonly s?: number }> = ({ t, x = 540, s = 1 }) => (
  <g transform={`translate(${x} 1080) scale(${s})`}>
    <path d="M -380 80 Q -300 -160 -60 -220 Q 160 -260 320 -80 Q 400 40 380 80 Z" fill="#3A7A3A" />
    <path d="M -380 80 L 380 80 L 360 110 L -360 110 Z" fill="#8A7A5A" />
    {[-220, -60, 120, 250].map((dx, i) => (
      <g key={dx}>
        <rect x={dx - 6} y={-170 + (i % 2) * 40} width={12} height={90} fill="#4A3A2A" />
        <circle cx={dx} cy={-180 + (i % 2) * 40 + 3 * Math.sin(t * 2 + i)} r={46} fill="#2E6A2E" />
      </g>
    ))}
  </g>
);

const Mar: React.FC<{ readonly t: number }> = ({ t }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#8AC8E8" />
    <rect x={-60} y={1120} width={1200} height={400} fill={MAR} />
    <path d={`M -60 1120 ${Array.from({ length: 13 }, (_, i) => `Q ${-15 + i * 100} ${1108 + 6 * Math.sin(t * 2 + i)} ${40 + i * 100} 1120`).join(" ")}`} fill="none" stroke="#CFE8FF" strokeWidth={4} />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mar t={t} />
    <Isla t={t} />
    <Serpiente x={420} y={1000} t={t} />
    <Serpiente x={680} y={940} t={t + 1} s={0.8} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la isla más peligrosa del mundo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.brasil], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Frente a Brasil, una isla donde está prohibido desembarcar + bucle abierto (por qué su veneno es tan rápido)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.brasil, T.queimada], [1, 1.05])}>
      <Mar t={t} />
      <Isla t={t} />
      <Texto x={540} y={650} size={46} color="#0E2A4A" op={aparece(t, T.brasil)}>
        frente a Brasil
      </Texto>
      <g opacity={aparece(t, T.prohibido)} transform="translate(540 1300)">
        <rect x={-260} y={-60} width={520} height={110} rx={14} fill={C.red} />
        <Texto x={0} y={14} size={44} color={C.white}>
          PROHIBIDO DESEMBARCAR
        </Texto>
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.queimada} texto="por qué su veneno es tan rápido: al final" />
    </Lienzo>
  );
};

// C. Queimada Grande: miles de serpientes únicas; hace 11.000 años el mar subió y quedaron atrapadas
export const Atrapadas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.once, T.aislada + 0.5], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.queimada, T.suelo], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#8AC8E8" />
      <path d="M -60 1000 L 300 1000 Q 420 1000 460 1080 L 640 1080 Q 700 980 820 960 L 1140 960 L 1140 1520 L -60 1520 Z" fill="#3A7A3A" />
      <rect x={-60} y={1320 - 300 * sube} width={1200} height={600} fill={MAR} opacity={0.92} />
      <path d="M 640 1080 Q 700 980 820 960 L 1140 960 L 1140 1200 L 640 1200 Z" fill="#3A7A3A" opacity={sube} />
      <Texto x={540} y={650} size={46} color="#0E2A4A" op={aparece(t, T.queimada)}>
        Queimada Grande
      </Texto>
      {[0, 1, 2].map((i) => (
        <Serpiente key={i} x={820 + i * 90} y={930 - (i % 2) * 30} t={t + i} s={0.6} op={aparece(t, T.miles)} />
      ))}
      <Texto x={250} y={900} size={36} color="#0E2A4A" op={aparece(t, T.once) * (1 - sube)}>
        continente
      </Texto>
      <Cifra x={540} y={1400} texto="11.000 años" op={aparece(t, T.once)} w={600} />
      <Texto x={900} y={800} size={40} color={C.red} op={aparece(t, T.atrapadas)}>
        atrapadas
      </Texto>
    </Lienzo>
  );
};

// D. En el suelo no había ratones: aprendieron a cazar aves en los árboles; solo entran científicos y la Marina
export const Caza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ataque = interpolate(t, [T.aves, T.aves + 0.5], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.suelo, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A4A2A" />
      <rect x={-60} y={1380} width={1200} height={140} fill="#4A3A2A" />
      <g opacity={aparece(t, T.suelo) * (1 - aparece(t, T.cazar))}>
        <ellipse cx={540} cy={1340} rx={50} ry={28} fill="#8A8A8A" />
        <circle cx={590} cy={1328} r={18} fill="#8A8A8A" />
        <Cruz x={540} y={1340} s={70} />
      </g>
      <path d="M 200 1380 L 220 760 M 220 900 Q 400 880 620 900" stroke="#5A4030" strokeWidth={26} fill="none" strokeLinecap="round" />
      <Serpiente x={380 + 60 * ataque} y={880} t={t} op={aparece(t, T.cazar)} />
      <g opacity={aparece(t, T.aves)} transform={`translate(${600} ${860 - 10 * Math.sin(t * 8) * (1 - ataque)})`}>
        <ellipse cx={0} cy={0} rx={34} ry={22} fill="#C84A3A" />
        <circle cx={28} cy={-14} r={14} fill="#C84A3A" />
        <path d="M 40 -14 L 54 -10 L 40 -6 Z" fill={C.yellow} />
      </g>
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.cazar)}>
        cazan aves
      </Texto>
      <Tarjeta x={140} y={1100} w={800} h={100} op={aparece(t, T.cientificos)}>
        <Texto x={540} y={1166} size={40} color={C.yellow}>
          solo científicos y la Marina
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// E. ¿Y el veneno? Si el pájaro sale volando, lo pierde: su veneno actúa en segundos
export const Veneno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vuela = interpolate(t, [T.mordido + 0.5, T.pierde], [0, 1], clamp);
  const s = sacudida(t, T.segundos);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1E3A2A" />
        <g transform={`translate(${s.dx} ${s.dy})`}>
          <Serpiente x={300} y={1200} t={t} s={1.4} />
          <g transform={`translate(${interpolate(vuela, [0, 1], [520, 980])} ${interpolate(vuela, [0, 1], [1160, 760])})`} opacity={aparece(t, T.mordido)}>
            <ellipse cx={0} cy={0} rx={34} ry={22} fill="#C84A3A" />
            <path d={`M -10 -10 L -40 ${-50 * Math.abs(Math.sin(t * 12))} L 10 -10 Z`} fill="#A83A2A" />
          </g>
          <Reloj x={540} y={900} r={110} frac={interpolate(t, [T.segundos - 0.3, T.segundos + 1.2], [0, 0.15], clamp)} op={aparece(t, T.segundos)} color={C.red} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y el veneno?
        </Texto>
        <Tarjeta x={190} y={1360} w={700} h={100} op={aparece(t, T.segundos)}>
          <Texto x={540} y={1426} size={42} color={C.yellow}>
            actúa en segundos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.mordido} x={520} y={1160} tam={90} color={C.red} />
      <Onda t={t} d={T.segundos} x={540} y={900} r={200} color={C.red} />
    </>
  );
};

// F. Cierre: por eso es la isla más peligrosa del mundo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
