import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perezoso/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Perezoso de tres dedos: baja a defecar; polillas del pelo, algas (Pauli et al., 2014).
export const T = {
  selva: 3.71, // selva
  costa: 4.07, // Costa
  semana: 6.40, // semana
  arriesgadisimo: 7.56, // arriesgadísimo
  final: 9.16, // final
  tres: 12.36, // tres
  suelo: 13.67, // suelo
  necesidades: 14.67, // necesidades
  vuelve: 16.14, // vuelve
  lentisimo: 18.04, // lentísimo
  jaguares: 19.86, // jaguares
  gasta: 21.75, // Gasta
  bano: 24.51, // baño
  yp: 25.24, // ¿Y
  huevos: 28.44, // huevos
  caca: 29.24, // caca
  crias: 30.04, // crías
  vuelan: 31.64, // vuelan
  cientificos: 33.78, // científicos
  algas: 35.27, // algas
  come: 37.67, // come
  eso: 39.05, // eso
  fin: 40.95, // FIN
};

const SELVA = "#1E4A2A";
const PELO = "#9A8A6A";

// Perezoso colgado (y = altura del cuerpo); `verde` tono de algas 0-1
const Perezoso: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly verde?: number }> = ({ x, y, t, s = 1, verde = 0.2 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${3 * Math.sin(t * 0.8)})`}>
    <path d="M -60 -40 L -90 -150 M 60 -40 L 90 -150" stroke={PELO} strokeWidth={28} strokeLinecap="round" />
    <path d="M -50 60 L -80 -150 M 50 60 L 80 -150" stroke={PELO} strokeWidth={24} strokeLinecap="round" opacity={0.8} />
    <ellipse cx={0} cy={0} rx={90} ry={110} fill={PELO} />
    <ellipse cx={0} cy={0} rx={90} ry={110} fill="#6A9A4A" opacity={verde} />
    <circle cx={0} cy={110} r={58} fill="#B8A88A" />
    <ellipse cx={-22} cy={108} rx={20} ry={12} fill="#3A2A1A" />
    <ellipse cx={22} cy={108} rx={20} ry={12} fill="#3A2A1A" />
    <circle cx={-22} cy={108} r={6} fill="#0A0A0A" />
    <circle cx={22} cy={108} r={6} fill="#0A0A0A" />
    <path d="M -14 136 Q 0 146 14 136" stroke="#3A2A1A" strokeWidth={4} fill="none" />
  </g>
);

const Rama: React.FC<{ readonly y?: number }> = ({ y = 700 }) => <rect x={-60} y={y} width={1200} height={30} rx={14} fill="#5A3A1A" />;

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
    <Rama />
    <rect x={720} y={560} width={60} height={960} fill="#5A3A1A" />
    <Perezoso x={400} y={880} t={t} />
    <Texto x={540} y={1300} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el perezoso baja del árbol?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.selva], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#6A9A4A" />
    </>
  );
};

// B. Colgado en la selva de Costa Rica y Panamá; una vez por semana hace algo arriesgadísimo + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.selva, T.tres], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
      {[100, 300, 820, 1000].map((x, i) => (
        <ellipse key={i} cx={x} cy={620 + (i % 2) * 40} rx={180} ry={90} fill="#2A6A3A" />
      ))}
      <Rama />
      <Perezoso x={540} y={880} t={t} />
      <Tarjeta x={190} y={1150} w={700} h={100} op={aparece(t, T.costa)}>
        <Texto x={540} y={1216} size={42} color={C.yellow}>
          Costa Rica y Panamá
        </Texto>
      </Tarjeta>
      <Texto x={540} y={1360} size={40} color="#FF8A5A" op={aparece(t, T.semana)}>
        1 vez por semana: algo arriesgadísimo
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.tres} texto="las polillas que viven en su pelo: al final" />
    </Lienzo>
  );
};

// C. El perezoso de tres dedos baja al suelo a hacer sus necesidades y vuelve a subir
export const Baja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const y = interpolate(t, [T.tres, T.suelo + 0.4, T.vuelve, T.lentisimo], [800, 1260, 1260, 900], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.tres, T.lentisimo], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
      <rect x={-60} y={1420} width={1200} height={100} fill="#4A3A2A" />
      <rect x={510} y={560} width={60} height={860} fill="#5A3A1A" />
      <Perezoso x={540} y={y} t={t} s={0.65} />
      <g opacity={aparece(t, T.necesidades) * (1 - aparece(t, T.vuelve))}>
        <ellipse cx={680} cy={1420} rx={50} ry={16} fill="#2A1A0A" />
      </g>
      <Tarjeta x={240} y={600} w={600} h={100} op={aparece(t, T.tres)}>
        <Texto x={540} y={666} size={40} color={C.yellow}>
          perezoso de tres dedos
        </Texto>
      </Tarjeta>
      <Texto x={820} y={1000} size={36} color={C.white} op={aparece(t, T.necesidades)}>
        ¡al baño!
      </Texto>
    </Lienzo>
  );
};

// D. En el suelo es lentísimo, presa fácil de jaguares; gasta energía y arriesga la vida solo para ir al baño
export const Peligro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lentisimo, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
        <rect x={-60} y={1300} width={1200} height={220} fill="#4A3A2A" />
        <g transform="translate(330 1200) rotate(80)">
          <Perezoso x={0} y={0} t={t * 0.2} s={0.6} />
        </g>
        <g opacity={aparece(t, T.jaguares)} transform={`translate(${1000 - aparece(t, T.jaguares) * 180} 1200)`}>
          <ellipse cx={0} cy={0} rx={150} ry={60} fill="#E0A040" />
          <circle cx={-150} cy={-30} r={50} fill="#E0A040" />
          {[-90, -30, 30, 90, -60, 0, 60].map((x, i) => (
            <circle key={i} cx={x} cy={i < 4 ? -15 : 20} r={10} fill="#3A2A1A" />
          ))}
          <circle cx={-168} cy={-40} r={7} fill="#1A1A1A" />
        </g>
        <Texto x={330} y={1000} size={40} color={C.white} op={aparece(t, T.lentisimo)}>
          lentísimo
        </Texto>
        <Tarjeta x={190} y={600} w={700} h={110} op={aparece(t, T.gasta)}>
          <Texto x={540} y={672} size={40} color="#FF8A5A">
            arriesga la vida por ir al baño
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.jaguares} x={820} y={1170} tam={80} color="#FF8A5A" />
    </>
  );
};

const Polilla: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly op?: number }> = ({ x, y, t, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d={`M 0 0 L -36 ${-14 - 10 * Math.sin(t * 14)} L -30 16 Z M 0 0 L 36 ${-14 - 10 * Math.sin(t * 14)} L 30 16 Z`} fill="#C8B890" />
    <ellipse cx={0} cy={0} rx={6} ry={16} fill="#7A6A4A" />
  </g>
);

// E. ¿Y las polillas? Viven en su pelo y ponen huevos en esa caca; sus crías vuelan al pelo de otro perezoso
export const Polillas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const v = interpolate(t, [T.vuelan, T.cientificos], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.cientificos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
        <rect x={-60} y={1350} width={1200} height={170} fill="#4A3A2A" />
        <Perezoso x={300} y={900} t={t} s={0.8} />
        {[0, 1, 2, 3].map((i) => (
          <Polilla key={i} x={260 + (i % 2) * 70} y={860 + Math.floor(i / 2) * 60} t={t} s={0.7} op={aparece(t, T.yp)} />
        ))}
        <g opacity={aparece(t, T.caca)}>
          <ellipse cx={540} cy={1360} rx={70} ry={20} fill="#2A1A0A" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={510 + i * 30} cy={1345} r={8} fill="#F0E8C0" opacity={aparece(t, T.huevos)} />
          ))}
        </g>
        <Perezoso x={850} y={900} t={t} s={0.6} />
        {[0, 1, 2].map((i) => (
          <Polilla key={i} x={540 + v * 300 + i * 20} y={1300 - v * 420 + 20 * Math.sin(t * 5 + i)} t={t} s={0.6} op={aparece(t, T.crias)} />
        ))}
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y las polillas?
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.crias} x={540} y={1340} n={14} color="#C8B890" semilla="polillas" />
    </>
  );
};

// F. Los científicos creen que abonan las algas del pelo, y el perezoso se come esas algas
export const Algas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cientificos, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
        <Rama />
        <Perezoso x={540} y={950} t={t} s={1.3} verde={interpolate(t, [T.algas, T.algas + 1], [0.2, 0.8], clamp)} />
        <Texto x={540} y={1420} size={40} color="#6ACA4A" op={aparece(t, T.algas)}>
          algas en su pelo
        </Texto>
        <g opacity={aparece(t, T.come)}>
          <Flecha x1={760} y1={900} x2={600} y2={1080} color="#6ACA4A" />
          <Texto x={860} y={860} size={36} color={C.white}>
            ¡se las come!
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.algas} x={540} y={950} r={260} color="#6ACA4A" />
    </>
  );
};

// G. Cierre: por eso el perezoso baja del árbol (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
