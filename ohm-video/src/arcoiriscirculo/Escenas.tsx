import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arcoiriscirculo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). El arcoíris es un círculo de 42° alrededor del punto antisolar; el suelo corta la mitad de abajo.
export const T = {
  siempre: 1.89, // siempre
  arco: 2.98, // arco
  final: 5.71, // final
  gota: 8.29, // gota
  prisma: 9.89, // prisma
  rebota: 12.00, // rebota
  colores: 13.82, // colores
  cuarenta: 16.29, // cuarenta
  sombra: 22.76, // sombra
  circulo: 25.75, // círculo
  problema: 27.20, // problema
  corta: 28.55, // corta
  yp: 31.34, // ¿Y
  avion: 33.31, // avión
  completo: 36.87, // completo
  eso: 37.74, // eso
  fin: 39.71, // FIN
};

const CIELO = "#5A8AC8";
const COLS = ["#E53935", "#FB8C00", "#FDD835", "#43A047", "#1E88E5", "#5E35B1"];

// Arcoíris: círculo de radio r; `corte` = altura del suelo (y), por debajo no se dibuja
const Arco: React.FC<{ readonly cx: number; readonly cy: number; readonly r: number; readonly suelo?: number; readonly id: string; readonly op?: number }> = ({ cx, cy, r, suelo = 2000, id, op = 1 }) => (
  <g opacity={op}>
    <defs>
      <clipPath id={`suelo-${id}`}>
        <rect x={-100} y={0} width={1300} height={suelo} />
      </clipPath>
    </defs>
    <g clipPath={`url(#suelo-${id})`}>
      {COLS.map((c, i) => (
        <circle key={c} cx={cx} cy={cy} r={r - i * 14} fill="none" stroke={c} strokeWidth={14} opacity={0.85} />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1250} width={1200} height={270} fill="#4A8A3A" />
    <Arco cx={540} cy={1250} r={400 + 4 * Math.sin(t * 2)} suelo={1250} id="ini" />
    <Texto x={540} y={1120} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el arcoíris es un círculo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.siempre], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Siempre lo vemos como un arco que sale del suelo + bucle abierto (dónde se ve entero)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.siempre, T.gota], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <BucleAbierto t={t} d={T.final} hasta={T.gota} texto="desde dónde se ve entero: al final" />
    </Lienzo>
  );
};

// C. Cada gota actúa como un prisma: la luz entra, rebota y sale en colores, siempre a ~42°
export const Gota: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.prisma, T.colores + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gota, T.sombra], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A2440" />
        <circle cx={600} cy={1000} r={240} fill="#7AB8FF" opacity={0.3} stroke="#AED6FF" strokeWidth={6} />
        <line x1={-60} y1={880} x2={interpolate(k, [0, 0.3], [-60, 420], clamp)} y2={880} stroke={C.white} strokeWidth={10} opacity={aparece(t, T.prisma)} />
        <path d="M 420 880 L 800 1150 L 520 1220" fill="none" stroke={C.white} strokeWidth={6} opacity={aparece(t, T.rebota) * 0.8} />
        <g opacity={aparece(t, T.colores)}>
          {COLS.map((c, i) => (
            <line key={c} x1={520} y1={1220} x2={180 - i * 12} y2={1400 + i * 18} stroke={c} strokeWidth={7} />
          ))}
        </g>
        <g opacity={aparece(t, T.cuarenta)}>
          <Cifra x={540} y={680} texto="42°" sub="siempre el mismo ángulo" color={C.yellow} />
        </g>
      </Lienzo>
      <Destello t={t} d={T.rebota} x={800} y={1150} tam={60} color={C.white} />
    </>
  );
};

// D. Solo ves colores en las gotas a 42° del punto opuesto al Sol (la sombra de tu cabeza): forman un círculo completo
export const Cono: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sombra, T.problema], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <g opacity={aparece(t, T.sombra)}>
          <circle cx={540} cy={1040} r={22} fill="#1A2440" />
          <Texto x={540} y={1110} size={30} color="#1A2440">
            sombra de tu cabeza
          </Texto>
        </g>
        <Arco cx={540} cy={1040} r={360} id="cono" op={aparece(t, T.circulo)} />
        <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.circulo)}>
          <Texto x={540} y={666} size={42} color={C.yellow}>
            ¡un círculo completo!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.circulo} x={540} y={1040} r={360} color={C.white} />
    </>
  );
};

// E. El problema es el suelo: corta la parte de abajo porque ahí no hay gotas
export const Suelo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = interpolate(t, [T.corta, T.corta + 0.8], [1520, 1180], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.problema, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <Arco cx={540} cy={1040} r={360} suelo={s} id="corte" />
      <rect x={-60} y={s} width={1200} height={600} fill="#4A8A3A" />
      <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.problema)}>
        el problema es el suelo
      </Texto>
      <Texto x={540} y={1360} size={36} color={C.white} op={aparece(t, T.corta + 0.8)}>
        aquí abajo no hay gotas
      </Texto>
    </Lienzo>
  );
};

// F. ¿Y desde dónde se ve entero? Desde un avión o una montaña alta con lluvia debajo
export const Avion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1200} width={1200} height={320} fill="#C8D8E8" opacity={0.6} />
        <Arco cx={540} cy={1120} r={300} id="avion" op={aparece(t, T.completo - 0.6)} />
        <g opacity={aparece(t, T.avion)} transform={`translate(${interpolate(t, [T.avion, T.eso], [380, 560], clamp)} 780)`}>
          <path d="M -90 0 L 90 0 L 110 -10 L 90 -20 L -60 -20 Z" fill={C.white} />
          <path d="M -10 -10 L 30 -60 L 50 -60 L 30 -10 Z M -10 0 L 30 50 L 50 50 L 30 0 Z" fill="#D8E0E8" />
        </g>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿desde dónde se ve entero?
        </Texto>
        <Texto x={540} y={1470} size={36} color="#1A2440" op={aparece(t, T.completo)}>
          avión o montaña alta
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.completo} x={540} y={1120} tam={110} color={C.white} />
    </>
  );
};

// G. Cierre: por eso el arcoíris es un círculo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
