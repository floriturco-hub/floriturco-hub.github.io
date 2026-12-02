import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bahiabrilla/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Bahía Mosquito (Vieques): dinoflagelado Pyrodinium bahamense; luciferina-luciferasa.
export const T = {
  mar: 0.66, // mar
  puerto: 1.89, // Puerto
  azul: 5.53, // azul
  mueves: 6.54, // mueves
  final: 7.56, // final
  mosquito: 10.18, // Mosquito
  vieques: 11.42, // Vieques
  brillante: 14.04, // brillante
  mano: 15.93, // mano
  kayak: 16.73, // kayak
  chispas: 19.34, // chispas
  estrecha: 20.87, // estrecha
  renueva: 22.25, // renueva
  manglares: 23.38, // manglares
  microorganismos: 25.96, // microorganismos
  bicho2: 27.42, // bicho
  microalga: 28.36, // microalga
  celula: 29.45, // célula
  sacude: 30.73, // sacude
  reaccion: 31.49, // reacción
  destello: 33.53, // destello
  asusta: 34.69, // asusta
  eso: 36.51, // eso
  fin: 37.96, // FIN
};

const NOCHE = "#06102A";
const BIO = "#3AE8FF";

const Mar: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    {new Array(30).fill(0).map((_, i) => (
      <circle key={i} cx={random(`s${i}`) * 1080} cy={580 + random(`sy${i}`) * 300} r={2 + random(`sr${i}`) * 3} fill="#FFFFFF" opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />
    ))}
    <rect x={-60} y={900} width={1200} height={620} fill="#0A1A3A" />
  </g>
);

// Estela brillante a lo largo de una curva
const Estela: React.FC<{ readonly pts: readonly [number, number][]; readonly op?: number; readonly t: number }> = ({ pts, op = 1, t }) => (
  <g opacity={op}>
    {pts.map(([x, y], i) => (
      <circle key={i} cx={x + 6 * Math.sin(t * 3 + i)} cy={y} r={14 + 8 * Math.sin(t * 5 + i)} fill={BIO} opacity={0.5 + 0.3 * Math.sin(t * 4 + i)} filter="url(#brillo)" />
    ))}
  </g>
);

const curva = (n: number, x0: number, y0: number, x1: number, y1: number, amp = 40): [number, number][] =>
  new Array(n).fill(0).map((_, i) => {
    const u = i / (n - 1);
    return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + amp * Math.sin(u * Math.PI * 2)];
  });

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mar t={t} />
    <Estela pts={curva(18, 120, 1150, 960, 1250)} t={t} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este mar brilla?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.puerto], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={BIO} />
    </>
  );
};

// B. En Puerto Rico, el agua se enciende de azul cada vez que la mueves + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.mueves - 0.3, T.final], [0, 1], clamp);
  const n = Math.max(2, Math.floor(18 * k));
  const x = 160 + 760 * k;
  return (
    <Lienzo zoom={interpolate(t, [T.puerto, T.mosquito], [1, 1.05])}>
      <Mar t={t} />
      <Tarjeta x={290} y={640} w={500} h={100} op={aparece(t, T.puerto - 0.1)}>
        <Texto x={540} y={705} size={42} color={C.white}>
          Puerto Rico
        </Texto>
      </Tarjeta>
      <Estela pts={curva(18, 160, 1150, 920, 1150, 30).slice(0, n)} t={t} op={aparece(t, T.azul)} />
      <g transform={`translate(${x} 1060)`} opacity={aparece(t, T.mueves - 0.3)}>
        <rect x={-30} y={-160} width={60} height={160} rx={30} fill="#E8B48E" />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.mosquito} texto="el bicho que enciende la luz: al final" />
    </Lienzo>
  );
};

// C. Bahía Mosquito, en Vieques: la bahía luminosa más brillante del mundo
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mosquito, T.mano], [1, 1.05])}>
        <Mar t={t} />
        <Estela pts={curva(16, 140, 1200, 940, 1300, 50)} t={t} />
        <Tarjeta x={190} y={620} w={700} h={150} op={aparece(t, T.mosquito - 0.1)}>
          <Texto x={540} y={688} size={48} color={BIO}>
            Bahía Mosquito
          </Texto>
          <Texto x={540} y={742} size={30} color={C.white} op={aparece(t, T.vieques)}>
            isla de Vieques
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.brillante)}>
          la más brillante del mundo
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.brillante} x={540} y={690} tam={80} color={BIO} />
    </>
  );
};

// D. Con la mano o en kayak, el agua deja estelas de luz azul, como chispas
export const Kayak: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.kayak, T.estrecha], [200, 760], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mano, T.estrecha], [1, 1.05])}>
        <Mar t={t} />
        <Estela pts={curva(14, 100, 1150, x - 140, 1150, 10)} t={t} op={aparece(t, T.kayak)} />
        <g transform={`translate(${x} 1110)`} opacity={aparece(t, T.kayak - 0.2)}>
          <path d="M -170 20 Q 0 50 170 20 Q 0 -10 -170 20 Z" fill={C.orange} />
          <line x1={-80} y1={-100} x2={60} y2={80} stroke="#C8C8D8" strokeWidth={10} />
          <circle cx={0} cy={-30} r={22} fill="#E8B48E" />
        </g>
        <Texto x={540} y={1440} size={34} color={BIO} op={aparece(t, T.chispas)}>
          estelas de luz, como chispas
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.chispas} x={x} y={1150} n={18} semilla="bb" velocidad={200} gravedad={200} vida={0.8} duracion={0.6} colores={[BIO, "#FFFFFF"]} />
    </>
  );
};

// E. Entrada estrecha (el agua se renueva poco) y manglares que alimentan a muchísimos microorganismos
export const Bahia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.estrecha, T.bicho2], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A4A2A" />
      <path d="M 200 760 Q 540 620 880 760 Q 960 1000 820 1200 Q 640 1240 600 1340 L 480 1340 Q 440 1240 260 1200 Q 120 1000 200 760 Z" fill="#0A1A3A" />
      <rect x={-60} y={1340} width={1200} height={180} fill="#0A1A3A" />
      <circle cx={540} cy={1330} r={70} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.estrecha)} />
      <Texto x={780} y={1440} size={30} color={C.yellow} op={aparece(t, T.estrecha)}>
        entrada estrecha
      </Texto>
      {new Array(16).fill(0).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <circle key={i} cx={540 + Math.cos(a) * 360} cy={980 + Math.sin(a) * 260} r={34} fill="#3A7A3A" opacity={aparece(t, T.manglares)} />;
      })}
      {new Array(40).fill(0).map((_, i) => (
        <circle key={i} cx={300 + random(`m${i}`) * 480} cy={800 + random(`my${i}`) * 380} r={5} fill={BIO} opacity={aparece(t, T.microorganismos) * (0.5 + 0.5 * Math.sin(t * 4 + i))} />
      ))}
      <Texto x={540} y={680} size={32} color={C.white} op={aparece(t, T.manglares)}>
        manglares: comida para microorganismos
      </Texto>
    </Lienzo>
  );
};

// F. Una microalga de una sola célula: al sacudirla, una reacción química produce un destello
export const Alga: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sac = t > T.sacude && t < T.destello + 0.5 ? 14 * Math.sin(t * 40) : 0;
  const luz = interpolate(t, [T.destello - 0.1, T.destello + 0.2, T.destello + 1.2], [0, 1, 0.4], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bicho2, T.asusta], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <g transform={`translate(${540 + sac} 1000)`} opacity={aparece(t, T.microalga - 0.2)}>
          <circle cx={0} cy={0} r={180} fill={BIO} opacity={luz * 0.6} filter="url(#brillo)" />
          <path d="M -120 0 Q -120 -120 0 -130 Q 120 -120 120 0 Q 120 120 0 130 Q -120 120 -120 0 Z" fill="#2A6A5A" stroke="#6ADAC8" strokeWidth={6} />
          <path d="M -120 0 Q 0 20 120 0" stroke="#6ADAC8" strokeWidth={6} fill="none" />
          <path d="M 120 0 Q 200 -40 240 20" stroke="#6ADAC8" strokeWidth={4} fill="none" />
        </g>
        <Texto x={540} y={720} size={36} color={C.white} op={aparece(t, T.celula)}>
          microalga de una sola célula
        </Texto>
        <Texto x={540} y={1300} size={34} color={C.yellow} op={aparece(t, T.reaccion)}>
          reacción química →
        </Texto>
        <Texto x={540} y={1370} size={40} color={BIO} op={aparece(t, T.destello)}>
          ¡destello!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.destello} x={540} y={1000} tam={120} color={BIO} />
    </>
  );
};

// G. Así asusta a quien quiere comérsela
export const Asusta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const huye = interpolate(t, [T.asusta + 0.3, T.eso], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.asusta, T.eso], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <circle cx={420} cy={1000} r={60} fill={BIO} opacity={aparece(t, T.asusta)} filter="url(#brillo)" />
        <g transform={`translate(${680 + 300 * huye} 1000) scale(${1 - 2 * Math.min(huye, 0.0)})`}>
          <ellipse cx={0} cy={0} rx={90} ry={40} fill="#C8A060" />
          <path d="M 80 0 L 140 -40 L 140 40 Z" fill="#C8A060" />
          <circle cx={-50} cy={-10} r={10} fill="#1A1A1A" />
        </g>
        <Texto x={540} y={1300} size={36} color={C.white} op={aparece(t, T.asusta)}>
          así asusta a quien quiere comérsela
        </Texto>
        <Visto x={420} y={1150} s={0} op={0} />
      </Lienzo>
      <Onda t={t} d={T.asusta} x={420} y={1000} r={200} color={BIO} />
    </>
  );
};

// H. Cierre: por eso este mar brilla (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
