import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gpsrelatividad/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). GPS a ~20.200 km: la relatividad especial atrasa sus relojes ~7 µs/día y la general los
// adelanta ~45 µs/día; neto +38 µs/día, que sin corregir daría un error de unos 10 km diarios.
export const T = {
  mapa: 3.13, // mapa
  relatividad: 5.31, // relatividad
  final: 6.54, // final
  satelites: 9.05, // satélites
  atomicos: 10.95, // atómicos
  calcula: 14.26, // calcula
  rapido: 19.42, // rápido
  lento: 22.07, // lento
  gravedad: 23.42, // gravedad
  debil: 24.14, // débil
  sumando: 26.98, // Sumando
  treinta: 29.24, // treinta
  yp: 32.02, // ¿Y
  diez: 33.74, // diez
  corrigieran: 35.13, // corrigieran
  eso: 36.11, // eso
  fin: 38.40, // FIN
};

const ESPACIO = "#05061A";

// Teléfono con un mapa y un marcador; `dx` desplaza el marcador
const Telefono: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly dx?: number; readonly t: number }> = ({ x, y, s = 1, dx = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-140} y={-260} width={280} height={520} rx={36} fill="#1A1A22" stroke="#5A5A6A" strokeWidth={6} />
    <rect x={-120} y={-230} width={240} height={460} rx={16} fill="#D8E8D0" />
    <path d="M -120 -60 L 120 -20 M -40 -230 L 0 230 M -120 120 L 120 80" stroke="#FFFFFF" strokeWidth={14} />
    <path d="M -120 -140 Q 0 -100 120 -160" stroke="#8AC8E8" strokeWidth={18} fill="none" />
    <g transform={`translate(${dx} ${-10 - 6 * Math.abs(Math.sin(t * 3))})`}>
      <path d="M 0 0 C -36 -40 -36 -80 0 -80 C 36 -80 36 -40 0 0 Z" fill={C.red} />
      <circle cx={0} cy={-54} r={12} fill="#FFFFFF" />
    </g>
  </g>
);

// Satélite pequeño
const Satelite: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-24} width={60} height={48} rx={6} fill="#C8C8D0" />
    <rect x={-110} y={-16} width={70} height={32} fill="#3A5AA8" />
    <rect x={40} y={-16} width={70} height={32} fill="#3A5AA8" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
    <Telefono x={540} y={1180} t={t} />
    <Satelite x={240 + 20 * Math.sin(t)} y={700} s={0.8} />
    <Satelite x={860 - 20 * Math.sin(t)} y={760} s={0.8} />
    <Texto x={540} y={860} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿tu GPS usa a Einstein?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mapa], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Cada vez que abres un mapa dependes de la relatividad + bucle abierto (cuánto te perderías en un día)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mapa, T.satelites], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
      <Telefono x={540} y={1150} t={t} />
      <Tarjeta x={190} y={1420} w={700} h={90} op={aparece(t, T.relatividad)}>
        <Texto x={540} y={1480} size={40} color={C.yellow}>
          teoría de la relatividad
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.satelites} texto="cuánto te perderías en un día: al final" />
    </Lienzo>
  );
};

// C. Satélites con relojes atómicos a 20.000 km; el teléfono calcula su posición según lo que tarda la señal
export const Senal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.satelites, T.rapido], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
      <circle cx={540} cy={1820} r={560} fill="#2A5AA8" />
      {[180, 540, 900].map((x, i) => (
        <g key={x} opacity={aparece(t, T.satelites + i * 0.3)}>
          <Satelite x={x} y={760 + (i % 2) * 60} s={0.8} />
          <line x1={x} y1={800 + (i % 2) * 60} x2={540} y2={1270} stroke={C.cyan} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-t * 60} opacity={aparece(t, T.calcula)} />
        </g>
      ))}
      <circle cx={540} cy={1270} r={14} fill={C.red} />
      <Texto x={540} y={650} size={42} color={C.white} op={aparece(t, T.atomicos)}>
        relojes atómicos a 20.000 km
      </Texto>
      <Tarjeta x={140} y={1400} w={800} h={100} op={aparece(t, T.calcula)}>
        <Texto x={540} y={1466} size={38} color={C.yellow}>
          lo que tarda la señal
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. Van muy rápido: su tiempo pasa más lento; arriba la gravedad es más débil: su tiempo pasa más rápido
export const Relojes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rapido, T.sumando], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        <g opacity={aparece(t, T.rapido)}>
          <Reloj x={280} y={980} r={150} frac={(t * 0.12) % 1} color={C.cyan} />
          <Flecha x1={140} y1={1180} x2={420} y2={1180} color={C.cyan} grosor={6} />
          <Texto x={280} y={1260} size={36} color={C.cyan}>
            velocidad
          </Texto>
          <Texto x={280} y={1330} size={44} color={C.cyan} op={aparece(t, T.lento)}>
            más lento
          </Texto>
        </g>
        <g opacity={aparece(t, T.gravedad)}>
          <Reloj x={800} y={980} r={150} frac={(t * 0.3) % 1} color={C.orange} />
          <Texto x={800} y={1260} size={36} color={C.orange}>
            menos gravedad
          </Texto>
          <Texto x={800} y={1330} size={44} color={C.orange} op={aparece(t, T.debil)}>
            más rápido
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.rapido)}>
          dos efectos de Einstein
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.debil} x={800} y={980} tam={90} color={C.orange} />
    </>
  );
};

// E. Sumando las dos cosas: se adelantan 38 millonésimas de segundo al día
export const Suma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.sumando, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
      <Texto x={300} y={900} size={64} color={C.cyan} op={aparece(t, T.sumando)}>
        −7 µs
      </Texto>
      <Texto x={780} y={900} size={64} color={C.orange} op={aparece(t, T.sumando + 0.4)}>
        +45 µs
      </Texto>
      <line x1={200} y1={980} x2={880} y2={980} stroke={C.white} strokeWidth={4} opacity={aparece(t, T.treinta)} />
      <Cifra x={540} y={1180} texto="+38 µs" sub="cada día" op={aparece(t, T.treinta)} />
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sumando)}>
        sumando las dos cosas
      </Texto>
    </Lienzo>
  );
};

// F. ¿Y cuánto te perderías? Unos 10 km al día si no los corrigieran
export const Desvio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dx = interpolate(t, [T.diez - 0.4, T.diez + 1.2], [0, 90], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        <Telefono x={540} y={1130} t={t} dx={dx} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿cuánto te perderías?
        </Texto>
        <Cifra x={540} y={1460} texto="~10 km" sub="al día, sin corregir" op={aparece(t, T.diez)} />
      </Lienzo>
      <Onda t={t} d={T.diez} x={630} y={1080} r={160} color={C.red} />
    </>
  );
};

// G. Cierre: por eso tu GPS usa a Einstein (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
