import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/colmofeta/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Col de mofeta (Symplocarpus foetidus): termogénesis, derrite la nieve; olor a carroña para moscas.
export const T = {
  bosques: 2.69, // bosques
  canada: 3.13, // Canadá
  invierno: 5.24, // invierno
  hueco: 7.27, // hueco
  final: 8.80, // final
  col: 11.35, // col
  flor: 12.95, // flor
  quema: 13.31, // quema
  raiz: 14.62, // raíz
  calor: 16.62, // calor
  veinte: 18.47, // veinte
  helando: 21.38, // helando
  alrededor: 23.56, // alrededor
  florece: 24.22, // florece
  yo: 26.84, // ¿Y
  carne: 28.44, // carne
  moscas: 31.27, // moscas
  escarabajos: 31.86, // escarabajos
  esparce: 34.91, // esparce
  eso: 37.24, // eso
  fin: 39.20, // FIN
};

const NIEVE = "#EEF4FA";
const FONDO = "#2A3A4A";

// Espata morada moteada que asoma de la nieve; `hueco` 0-1 derrite la nieve alrededor
const Col: React.FC<{ readonly t: number; readonly hueco: number; readonly calor?: number; readonly x?: number; readonly s?: number }> = ({ t, hueco, calor = 0, x = 540, s = 1 }) => (
  <g transform={`translate(${x} 1150) scale(${s})`}>
    <ellipse cx={0} cy={60} rx={60 + 160 * hueco} ry={20 + 50 * hueco} fill="#4A3A2A" opacity={hueco} />
    <circle cx={0} cy={-60} r={160 + 20 * Math.sin(t * 3)} fill="#FF6A3A" opacity={calor * 0.25} filter="url(#brillo)" />
    <path d="M 0 60 C -110 30 -100 -150 10 -210 C 40 -130 110 -40 0 60 Z" fill="#7A2A5A" />
    {[[-40, -40], [-10, -110], [30, -20], [-50, 10], [20, -80]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={9} fill="#C8A040" />
    ))}
    <ellipse cx={5} cy={-50} rx={22} ry={34} fill="#E0C060" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1120} width={1200} height={400} fill={NIEVE} />
    <Col t={t} hueco={1} calor={1} />
    <Texto x={540} y={780} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿una planta que derrite la nieve?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.bosques], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FF6A3A" />
    </>
  );
};

// B. Bosques de Canadá y EE. UU., fin del invierno: una planta abre un hueco en la nieve + bucle abierto (por qué apesta)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.bosques, T.col], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      {[120, 300, 780, 960].map((x, i) => (
        <g key={i}>
          <rect x={x - 14} y={760} width={28} height={380} fill="#3A2A1A" />
          <path d={`M ${x} 640 L ${x + 90} 900 L ${x - 90} 900 Z`} fill="#2A4A3A" />
          <path d={`M ${x} 640 L ${x + 40} 740 L ${x - 40} 740 Z`} fill={NIEVE} />
        </g>
      ))}
      <rect x={-60} y={1120} width={1200} height={400} fill={NIEVE} />
      <Col t={t} hueco={interpolate(t, [T.hueco - 0.3, T.hueco + 0.6], [0, 1], clamp)} s={aparece(t, T.invierno)} />
      <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.canada)}>
        <Texto x={540} y={666} size={40} color={C.yellow}>
          Canadá y EE. UU., en invierno
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.col} texto="por qué apesta: al final" />
    </Lienzo>
  );
};

// C. Col de mofeta: la flor quema el almidón de la raíz muy rápido y produce calor propio
export const Quema: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.col, T.veinte], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1120} width={1200} height={400} fill="#5A4A3A" />
        <Col t={t} hueco={0} calor={aparece(t, T.calor)} s={1.1} />
        <g opacity={aparece(t, T.raiz)}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${540 + (i - 1) * 40} 1220 q ${(i - 1) * 30} 100 ${(i - 1) * 80} 220`} stroke="#C8A070" strokeWidth={10} fill="none" />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <circle key={i} cx={540 + (i - 2) * 30} cy={1400 - ((t * 120 + i * 50) % 220)} r={10} fill="#FFE080" opacity={aparece(t, T.quema)} />
          ))}
        </g>
        <Tarjeta x={290} y={600} w={500} h={100} op={aparece(t, T.col)}>
          <Texto x={540} y={666} size={44} color={C.yellow}>
            col de mofeta
          </Texto>
        </Tarjeta>
        <Texto x={540} y={770} size={40} color="#FF8A3D" op={aparece(t, T.calor)}>
          ¡produce su propio calor!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.calor} x={540} y={1100} tam={90} color="#FF8A3D" />
    </>
  );
};

// D. Hasta ~20 °C más que el aire aunque hiele: derrite la nieve alrededor y florece antes que nadie
export const Derrite: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.veinte, T.yo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1120} width={1200} height={400} fill={NIEVE} />
        <Col t={t} hueco={interpolate(t, [T.alrededor - 0.5, T.alrededor + 1], [0.3, 1], clamp)} calor={1} />
        <g opacity={aparece(t, T.veinte)}>
          <Cifra x={540} y={760} texto="+20 °C" sub="más que el aire" color="#FF8A3D" />
        </g>
        <Texto x={880} y={1380} size={36} color="#4A8AD8" op={aparece(t, T.helando)}>
          afuera: −5 °C
        </Texto>
        <Texto x={540} y={1460} size={38} color={C.cyan} op={aparece(t, T.florece)}>
          florece antes que nadie
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.alrededor} x={540} y={1200} r={300} color="#FF8A3D" />
    </>
  );
};

// E. ¿Y el olor? Carne podrida: la polinizan moscas y escarabajos que buscan animales muertos; el calor esparce el olor
export const Olor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yo, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1120} width={1200} height={400} fill={NIEVE} />
        <Col t={t} hueco={1} calor={1} />
        <g opacity={aparece(t, T.carne)}>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${480 + i * 40} 920 q 20 -40 0 -80 q -20 -40 0 -80`} stroke="#8ABA4A" strokeWidth={8} fill="none" opacity={0.5 + 0.3 * Math.sin(t * 3 + i)} transform={`scale(${1 + aparece(t, T.esparce) * 0.5}) translate(${-aparece(t, T.esparce) * 180} ${-aparece(t, T.esparce) * 300})`} />
          ))}
        </g>
        {Array.from({ length: 5 }, (_, i) => (
          <g key={i} opacity={aparece(t, i < 3 ? T.moscas : T.escarabajos)} transform={`translate(${540 + 260 * Math.cos(t * 1.5 + i * 1.3)} ${880 + 120 * Math.sin(t * 2 + i)})`}>
            <ellipse cx={0} cy={0} rx={i < 3 ? 16 : 22} ry={i < 3 ? 11 : 16} fill={i < 3 ? "#2A2A2A" : "#3A2A5A"} />
            {i < 3 && <ellipse cx={-4} cy={-10} rx={10} ry={6} fill="#B0D0F0" opacity={0.7} />}
          </g>
        ))}
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yo)}>
          ¿y el olor?
        </Texto>
        <Tarjeta x={240} y={1300} w={600} h={100} op={aparece(t, T.carne)}>
          <Texto x={540} y={1366} size={42} color="#8ABA4A">
            huele a carne podrida
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.esparce} x={540} y={900} n={18} color="#8ABA4A" semilla="mofeta" />
    </>
  );
};

// F. Cierre: por eso esta planta derrite la nieve (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
