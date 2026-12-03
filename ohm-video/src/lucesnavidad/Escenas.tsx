import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lucesnavidad/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Series de minilámparas: cada bombilla lleva un derivador (shunt) bajo el filamento que se
// suelda al quemarse; la bombilla intermitente lleva una tira bimetálica que abre y cierra el circuito.
export const T = {
  luces: 2.22, // luces
  final: 7.20, // final
  serie: 10.76, // serie
  siguiente: 13.46, // siguiente
  rompe: 16.36, // rompe
  ninguno: 18.11, // ninguno
  truco: 21.24, // truco
  alambrito: 23.20, // alambrito
  suelda: 26.40, // suelda
  yp: 29.09, // ¿Y
  lamina: 31.64, // lámina
  dobla: 33.85, // dobla
  cerrar: 36.73, // cerrar
  eso: 37.64, // eso
  fin: 39.27, // FIN
};

const NOCHE = "#0E1428";
const COLORES = [C.red, C.yellow, "#3AE87A", C.cyan, C.orange];

// Tira de foquitos en catenaria; `on(i)` 0..1 brillo de cada foco
const Tira: React.FC<{ readonly y: number; readonly on: (i: number) => number; readonly n?: number }> = ({ y, on, n = 8 }) => (
  <>
    <path d={`M 20 ${y} Q 540 ${y + 140} 1060 ${y}`} stroke="#2A5A2A" strokeWidth={6} fill="none" />
    {Array.from({ length: n }, (_, i) => {
      const f = (i + 0.5) / n;
      const x = 20 + f * 1040;
      const yy = y + 4 * 140 * f * (1 - f) / 2 * 2 * 0.5 + 10;
      const b = on(i);
      return (
        <g key={i}>
          <circle cx={x} cy={yy + 34} r={44} fill={COLORES[i % 5]} opacity={0.35 * b} />
          <rect x={x - 10} y={yy} width={20} height={18} fill="#3A3A3A" />
          <ellipse cx={x} cy={yy + 36} rx={16} ry={24} fill={COLORES[i % 5]} opacity={0.25 + 0.75 * b} />
        </g>
      );
    })}
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    <Tira y={900} on={(i) => 0.5 + 0.5 * Math.sin(t * 4 + i)} />
    <Tira y={1200} on={() => (Math.sin(t * 3) > 0 ? 1 : 0.1)} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se apagan todas juntas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.luces], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Con las luces viejas, si fallaba un foquito se apagaba toda la tira + bucle abierto (cómo parpadean)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const off = t > T.luces + 2.6;
  return (
    <Lienzo zoom={interpolate(t, [T.luces, T.serie], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
      <Tira y={980} on={(i) => (off ? 0 : i === 3 && t > T.luces + 1.6 ? 0 : 1)} />
      <Cruz x={20 + 3.5 / 8 * 1040} y={1110} s={50} op={aparece(t, T.luces + 1.6)} />
      <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.luces + 2.6)}>
        <Texto x={540} y={1366} size={42} color={C.red}>
          ¡se apaga toda la tira!
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.serie} texto="cómo las hacen parpadear: al final" />
    </Lienzo>
  );
};

// C. Conectados en serie: la corriente pasa por uno y luego el siguiente; si un filamento se rompe, ninguno recibe corriente
export const Serie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const roto = t > T.rompe;
  const xs = [200, 420, 640, 860];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.serie, T.truco], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <path d="M 100 1100 L 980 1100 L 980 1340 L 100 1340 Z" stroke="#8A8A9A" strokeWidth={8} fill="none" />
        <rect x={60} y={1280} width={80} height={120} rx={10} fill="#5A5A6A" />
        <Texto x={100} y={1360} size={30} color={C.yellow}>
          +
        </Texto>
        {xs.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={1100} r={60} fill={COLORES[i]} opacity={roto && !(t < T.rompe) ? 0.15 : 0.9} />
            <path d={i === 1 && roto ? `M ${x - 30} 1100 l 20 -20 M ${x + 10} 1090 l 20 10` : `M ${x - 30} 1100 q 15 -30 30 0 q 15 30 30 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" />
          </g>
        ))}
        {!roto &&
          Array.from({ length: 10 }, (_, i) => {
            const p = ((t * 0.4 + i / 10) % 1) * 2 * (880 + 240);
            const x = p < 880 ? 100 + p : p < 1120 ? 980 : p < 2000 ? 980 - (p - 1120) : 100;
            const y = p < 880 ? 1100 : p < 1120 ? 1100 + (p - 880) : 1340;
            return <circle key={i} cx={x} cy={y} r={10} fill={C.yellow} opacity={aparece(t, T.serie)} />;
          })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.serie)}>
          conectados en serie
        </Texto>
        <Tarjeta x={190} y={760} w={700} h={100} op={aparece(t, T.ninguno)}>
          <Texto x={540} y={826} size={40} color={C.red}>
            se corta el camino
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.rompe} x={420} y={1100} tam={100} color={C.white} />
    </>
  );
};

// D. El truco: un alambrito enrollado bajo el filamento; al quemarse, se suelda y la corriente sigue de largo
export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const soldado = t > T.suelda;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <g transform="translate(540 1080)">
          <ellipse cx={0} cy={0} rx={190} ry={280} fill="#FFFFFF" fillOpacity={0.12} stroke="#CFE8F8" strokeWidth={6} />
          <rect x={-90} y={240} width={180} height={140} rx={14} fill="#3A3A3A" />
          <line x1={-60} y1={260} x2={-60} y2={-60} stroke="#C8C8D0" strokeWidth={8} />
          <line x1={60} y1={260} x2={60} y2={-60} stroke="#C8C8D0" strokeWidth={8} />
          <path d={t > T.suelda - 1.2 ? "M -60 -60 l 30 -20 M 60 -60 l -30 -24" : "M -60 -60 q 15 -40 30 0 q 15 40 30 0 q 15 -40 30 0 q 15 40 30 0"} stroke={C.yellow} strokeWidth={6} fill="none" />
          <g opacity={aparece(t, T.alambrito)}>
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse key={i} cx={-42 + i * 12} cy={80} rx={6} ry={14} fill="none" stroke={soldado ? C.orange : "#9AA0B0"} strokeWidth={4} />
            ))}
            <line x1={-60} y1={80} x2={60} y2={80} stroke={soldado ? C.orange : "#9AA0B0"} strokeWidth={soldado ? 8 : 2} />
          </g>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.truco)}>
          el truco escondido
        </Texto>
        <Tarjeta x={190} y={1420} w={700} h={90} op={aparece(t, T.suelda)}>
          <Texto x={540} y={1480} size={38} color={C.yellow}>
            se suelda y sigue la corriente
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.suelda} x={540} y={1160} tam={110} color={C.orange} />
    </>
  );
};

// E. ¿Y el parpadeo? Un foquito con lámina de dos metales: se calienta, se dobla y corta; al enfriarse vuelve a cerrar
export const Parpadeo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ciclo = t > T.dobla ? (t - T.dobla) % 1.4 : 0;
  const abierto = t > T.dobla && ciclo < 0.7;
  const curva = abierto ? 50 : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <path d={`M 300 1080 Q 480 ${1080 - curva} 660 ${1080 - curva * 1.6}`} stroke={C.orange} strokeWidth={14} fill="none" opacity={aparece(t, T.lamina)} />
        <path d={`M 300 1094 Q 480 ${1094 - curva} 660 ${1094 - curva * 1.6}`} stroke="#C8C8D0" strokeWidth={14} fill="none" opacity={aparece(t, T.lamina)} />
        <circle cx={680} cy={1090} r={14} fill="#C8C8D0" opacity={aparece(t, T.lamina)} />
        <Tira y={760} on={() => (abierto ? 0.05 : 1)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y el parpadeo?
        </Texto>
        <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.lamina)}>
          <Texto x={540} y={1366} size={40} color={C.yellow}>
            lámina de dos metales
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.cerrar} x={540} y={900} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso se apagan todas juntas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
