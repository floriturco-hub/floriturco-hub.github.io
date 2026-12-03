import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sillagas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Pistón de gas de las sillas de oficina: cilindro con nitrógeno a presión, pistón y válvula
// entre dos cámaras; el accionador abre la válvula. Un sello gastado deja que el gas pase y la silla se hunde.
export const T = {
  oficina: 3.06, // oficina
  final: 5.75, // final
  cilindro: 9.74, // cilindro
  nitrogeno: 12.11, // nitrógeno
  piston: 13.74, // pistón
  valvula: 16.69, // válvula
  sentado: 20.14, // sentado
  sube: 22.69, // sube
  sientas: 23.56, // sientas
  baja: 26.07, // baja
  soltar: 26.80, // soltar
  fija: 29.75, // fija
  yp: 30.50, // ¿Y
  sello: 32.22, // sello
  escapa: 34.33, // escapa
  eso: 36.36, // eso
  fin: 37.89, // FIN
};

const FONDO = "#1A2238";
const NEGRO = "#2A2A32";

// Silla de oficina: `h` altura extra del asiento (px)
const Silla: React.FC<{ readonly x: number; readonly y: number; readonly h: number; readonly s?: number }> = ({ x, y, h, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, -0.4, 0.4, 1].map((k) => (
      <g key={k}>
        <line x1={0} y1={250} x2={k * 220} y2={300} stroke={NEGRO} strokeWidth={22} strokeLinecap="round" />
        <circle cx={k * 220} cy={312} r={18} fill="#4A4A52" />
      </g>
    ))}
    <rect x={-26} y={60 - h} width={52} height={200 + h} fill="#8A8A9A" />
    <rect x={-40} y={140} width={80} height={120} rx={10} fill={NEGRO} />
    <rect x={-180} y={20 - h} width={360} height={60} rx={24} fill="#3A4A7A" />
    <path d={`M 140 ${-20 - h} L 160 ${-320 - h} Q 0 ${-360 - h} -160 ${-320 - h} L -140 ${-20 - h} Z`} fill="#3A4A7A" />
    <line x1={150} y1={70 - h} x2={230} y2={90 - h} stroke={NEGRO} strokeWidth={12} strokeLinecap="round" />
  </g>
);

// Cilindro de gas en corte: `p` posición del pistón (0 abajo, 1 arriba); `abierta` válvula
const Cilindro: React.FC<{ readonly p: number; readonly abierta: boolean; readonly fuga?: boolean; readonly t: number }> = ({ p, abierta, fuga = false, t }) => {
  const yp = 1340 - p * 420;
  return (
    <g>
      <rect x={380} y={820} width={320} height={600} rx={30} fill="#3A4A6A" stroke="#8A9AB8" strokeWidth={8} />
      {Array.from({ length: 24 }, (_, i) => {
        const arriba = i % 2 === 0;
        const cy = arriba ? 840 + ((i * 37 + t * 60) % Math.max(20, yp - 860)) : yp + 30 + ((i * 41 + t * 60) % Math.max(20, 1400 - yp - 40));
        return <circle key={i} cx={410 + ((i * 53) % 260)} cy={cy} r={8} fill={C.cyan} opacity={0.8} />;
      })}
      <rect x={390} y={yp - 20} width={300} height={40} rx={8} fill="#C8C8D0" />
      <rect x={526} y={yp - 520} width={28} height={500} fill="#C8C8D0" />
      <circle cx={660} cy={yp} r={14} fill={abierta ? "#3AE87A" : C.red} />
      {fuga && <circle cx={400} cy={yp} r={10} fill={C.cyan} opacity={(t * 2) % 1} />}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Silla x={540} y={1080} h={60 + 50 * Math.sin(t * 1.5)} />
    <Texto x={840} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo sube tu silla sola?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.oficina], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Jalas la palanca y sube sin que hagas fuerza + bucle abierto (por qué algunas se hunden solas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.oficina, T.cilindro], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Silla x={540} y={1080} h={interpolate(t, [T.oficina, T.oficina + 1.5], [0, 110], clamp)} />
      <Flecha x1={820} y1={1100} x2={820} y2={880} color={"#3AE87A"} op={aparece(t, T.oficina + 0.4)} />
      <BucleAbierto t={t} d={T.final} hasta={T.cilindro} texto="por qué algunas se hunden: al final" />
    </Lienzo>
  );
};

// C. Bajo el asiento: cilindro de gas a presión (nitrógeno), pistón entre dos cámaras, válvula que abre la palanca
export const Gas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cilindro, T.sentado], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.cilindro)}>
          <Cilindro p={0.5} abierta={t > T.valvula} t={t} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.cilindro)}>
          {t < T.piston ? "un cilindro con gas a presión" : t < T.valvula ? "un pistón, dos cámaras" : "la palanca abre una válvula"}
        </Texto>
        <Tarjeta x={760} y={760} w={280} h={90} op={aparece(t, T.nitrogeno)}>
          <Texto x={900} y={820} size={40} color={C.cyan}>
            N₂
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.valvula} x={660} y={1130} tam={90} color={"#3AE87A"} />
    </>
  );
};

// D. Sin nadie, el gas empuja y sube; sentado, tu peso comprime el gas y baja; al soltar, la válvula cierra y la altura queda fija
export const Sube: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = t < T.sientas ? interpolate(t, [T.sentado, T.sube + 0.4], [0.3, 0.8], clamp) : interpolate(t, [T.sientas, T.baja + 0.4], [0.8, 0.4], clamp);
  const abierta = t < T.soltar;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sentado, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cilindro p={p} abierta={abierta} t={t} />
        {t > T.sientas && t < T.soltar && <Flecha x1={540} y1={720} x2={540} y2={820} color={C.orange} op={aparece(t, T.sientas)} />}
        {t < T.sientas && <Flecha x1={760} y1={1200} x2={760} y2={1000} color={"#3AE87A"} op={aparece(t, T.sentado)} />}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sentado)}>
          {t < T.sientas ? "sin peso: el gas empuja" : t < T.soltar ? "con tu peso: baja" : "válvula cerrada: altura fija"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.soltar + 0.3} x={660} y={1340 - p * 420} tam={90} color={C.red} />
    </>
  );
};

// E. ¿Y las que se hunden solas? El sello del pistón se gasta y el gas se escapa entre cámaras poco a poco
export const Hunde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.escapa, T.eso], [0.7, 0.25], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cilindro p={p} abierta={false} fuga={t > T.sello} t={t} />
        <circle cx={390} cy={1340 - p * 420} r={30} fill="none" stroke={C.yellow} strokeWidth={5} opacity={aparece(t, T.sello)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.sello ? "¿y las que se hunden solas?" : "el sello se gasta"}
        </Texto>
        <Tarjeta x={190} y={1420} w={700} h={90} op={aparece(t, T.escapa)}>
          <Texto x={540} y={1480} size={40} color={C.yellow}>
            el gas se escapa poco a poco
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.sello} x={390} y={1060} r={260} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso tu silla sube sola (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
