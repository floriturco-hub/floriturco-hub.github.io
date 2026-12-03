import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/patoeco/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Universidad de Salford (2003, Trevor Cox): el cuac de la pata Daisy sí produce eco; se
// confunde porque el cuac decae gradualmente. En el ánade real solo la hembra emite el cuac sonoro.
export const T = {
  mito: 2.04, // mito
  final: 5.71, // final
  tres: 8.65, // tres
  grabaron: 11.56, // Grabaron
  camara: 12.87, // cámara
  si: 15.78, // sí
  apaga: 18.40, // apaga
  mezcla: 20.29, // mezcla
  lagos: 25.38, // lagos
  paredes: 26.98, // paredes
  yp: 28.73, // ¿Y
  hembras: 30.84, // hembras
  machos: 32.80, // machos
  ronco: 35.64, // ronco
  eso: 36.36, // eso
  fin: 38.62, // FIN
};

const FONDO = "#1E2A3A";

const Pato: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly macho?: boolean; readonly abre?: number }> = ({ x, y, s = 1, macho = false, abre = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={40} rx={150} ry={90} fill={macho ? "#C8C8C0" : "#A8784A"} />
    <path d="M 120 20 Q 200 -40 170 60 Z" fill={macho ? "#C8C8C0" : "#A8784A"} />
    <circle cx={-110} cy={-60} r={70} fill={macho ? "#1E7A3A" : "#A8784A"} />
    {macho && <rect x={-150} y={0} width={80} height={14} fill="#FFFFFF" />}
    <circle cx={-130} cy={-80} r={10} fill="#1A1A1A" />
    <path d={`M -170 -60 L -240 ${-60 - 14 * abre} L -240 -48 Z`} fill={C.orange} />
    <path d={`M -170 -50 L -240 ${-44 + 14 * abre} L -230 -40 Z`} fill="#E88A2A" />
  </g>
);

// Ondas de sonido; `x0` origen; `dir` 1 hacia la derecha; `eco` reflejo
const Ondas: React.FC<{ readonly t: number; readonly x0: number; readonly y: number; readonly col: string; readonly n?: number; readonly dec?: boolean }> = ({ t, x0, y, col, n = 4, dec = false }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const p = (t * 0.8 + i / n) % 1;
      return <path key={i} d={`M ${x0 + p * 400} ${y - 80 - p * 40} Q ${x0 + 40 + p * 420} ${y} ${x0 + p * 400} ${y + 80 + p * 40}`} stroke={col} strokeWidth={6} fill="none" opacity={(1 - p) * (dec ? 1 - i / n : 1)} />;
    })}
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1240} width={1200} height={280} fill="#2A5A8A" />
    <Pato x={460} y={1180} abre={Math.abs(Math.sin(t * 5))} />
    <Ondas t={t} x0={200} y={1120} col={C.yellow} />
    <Texto x={800} y={760} size={110} color={C.yellow} op={q}>
      ¿eco?
    </Texto>
  </>
);

// A. Gancho: ¿el cuac no hace eco?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mito], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. El mito: el cuac de un pato no produce eco + bucle abierto (qué patos hacen cuac de verdad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mito, T.tres], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={290} y={620} w={500} h={100} op={aparece(t, T.mito)}>
        <Texto x={540} y={686} size={44} color={C.yellow}>
          un mito famoso
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.tres} texto="qué patos hacen cuac: al final" />
    </Lienzo>
  );
};

// C. En 2003 lo probaron con una pata en una cámara de eco: el cuac sí hace eco
export const Prueba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tres, T.apaga], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2A3A" />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M ${-60 + i * 120} 760 l 60 60 l 60 -60`} stroke="#4A4A5A" strokeWidth={20} fill="none" opacity={aparece(t, T.camara)} />
        ))}
        <rect x={960} y={760} width={40} height={640} fill="#8A8A9A" opacity={aparece(t, T.camara)} />
        <Pato x={320} y={1180} s={0.9} abre={t > T.grabaron ? Math.abs(Math.sin(t * 5)) : 0} />
        {t > T.grabaron && <Ondas t={t} x0={120} y={1120} col={C.yellow} />}
        {t > T.si - 0.4 && (
          <g transform="translate(1080 0) scale(-1 1)">
            <Ondas t={t + 0.3} x0={120} y={1120} col={C.cyan} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.tres)}>
          {t < T.si - 0.4 ? "2003: científicos de acústica" : "¡sí hace eco!"}
        </Texto>
        <Visto x={860} y={900} s={60} op={aparece(t, T.si)} />
      </Lienzo>
      <Destello t={t} d={T.si} x={900} y={1120} tam={120} color={C.cyan} />
    </>
  );
};

// D. El cuac se apaga poco a poco y el eco se mezcla con el final; en lagos abiertos no hay paredes que lo devuelvan
export const Mezcla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.apaga, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t < T.lagos ? "#1A2238" : "#8AC8E8"} />
        {t < T.lagos ? (
          <g>
            <path d={`M 100 1080 ${Array.from({ length: 40 }, (_, i) => `L ${100 + i * 20} ${1080 + (i % 2 ? -1 : 1) * 160 * Math.exp(-i / 12)}`).join(" ")}`} stroke={C.yellow} strokeWidth={6} fill="none" opacity={aparece(t, T.apaga)} />
            <path d={`M 400 1080 ${Array.from({ length: 30 }, (_, i) => `L ${400 + i * 20} ${1080 + (i % 2 ? -1 : 1) * 70 * Math.exp(-i / 10)}`).join(" ")}`} stroke={C.cyan} strokeWidth={6} fill="none" opacity={aparece(t, T.mezcla)} />
          </g>
        ) : (
          <g>
            <rect x={-60} y={1160} width={1200} height={360} fill="#2A6AA8" />
            <Pato x={540} y={1110} s={0.8} abre={Math.abs(Math.sin(t * 5))} />
            <Ondas t={t} x0={340} y={1050} col={C.yellow} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={t < T.lagos ? C.white : "#1A2A3A"} op={aparece(t, T.apaga)}>
          {t < T.mezcla ? "el cuac se apaga poco a poco" : t < T.lagos ? "y el eco se mezcla" : "en un lago: sin paredes"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.mezcla} x={600} y={1080} tam={100} color={C.cyan} />
    </>
  );
};

// E. ¿Y qué patos hacen cuac? Solo las hembras hacen el cuac fuerte; muchos machos suenan suave y ronco
export const Hembras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.hembras)}>
          <Pato x={320} y={1060} s={0.8} abre={Math.abs(Math.sin(t * 5))} />
          <Texto x={320} y={1240} size={44} color={C.yellow}>
            ¡CUAC!
          </Texto>
        </g>
        <g opacity={aparece(t, T.machos)}>
          <Pato x={820} y={1060} s={0.8} macho abre={0.3 * Math.abs(Math.sin(t * 3))} />
          <Texto x={820} y={1240} size={32} color={C.grey}>
            rrreb...
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y qué patos hacen cuac?
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.hembras)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            {t < T.machos ? "solo las hembras" : "los machos: suave y ronco"}
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.hembras} x={320} y={1060} r={240} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso parece que el cuac no hace eco (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
