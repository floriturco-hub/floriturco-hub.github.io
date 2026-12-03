import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/frascotapa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Envasado en caliente: al enfriarse condensa el vapor del espacio de cabeza y queda vacío
// parcial; la presión atmosférica empuja la tapa (varios kg sobre ~40 cm²). El acero se dilata más que el vidrio.
export const T = {
  nuevo: 3.20, // nuevo
  final: 6.04, // final
  caliente: 10.26, // caliente
  enfriarse: 11.93, // enfriarse
  vacio: 14.91, // vacío
  aire: 15.78, // aire
  kilos: 18.55, // kilos
  golpear: 20.11, // golpear
  iguala: 23.13, // iguala
  agua: 24.51, // agua
  expande: 26.55, // expande
  afloja: 28.14, // afloja
  yp: 28.95, // ¿Y
  hundido: 30.66, // hundido
  cerrado: 33.09, // cerrado
  salta: 34.04, // salta
  perder: 35.71, // perder
  eso: 36.51, // eso
  fin: 38.18, // FIN
};

const FONDO = "#2A1E1A";
const TAPA = "#C8402A";

// Frasco de mermelada; `lleno` color; `boton` 0 hundido, 1 saltado; `vapor` 0..1
const Frasco: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly boton?: number; readonly vapor?: number; readonly dx?: number }> = ({ x, y, s = 1, boton = 0, vapor = 0, dx = 0 }) => (
  <g transform={`translate(${x + dx} ${y}) scale(${s})`}>
    <path d="M -170 -180 L 170 -180 L 190 -120 L 190 260 Q 190 300 150 300 L -150 300 Q -190 300 -190 260 L -190 -120 Z" fill="#FFFFFF" fillOpacity={0.2} stroke="#E8F0F8" strokeWidth={6} />
    <path d="M -186 -60 L 186 -60 L 186 260 Q 186 296 150 296 L -150 296 Q -186 296 -186 260 Z" fill="#9A2A4A" />
    {Array.from({ length: 4 }, (_, i) => (
      <circle key={i} cx={-60 + i * 40} cy={-100 - ((i * 30 + vapor * 80) % 60)} r={10} fill="#FFFFFF" opacity={0.6 * vapor} />
    ))}
    <rect x={-190} y={-250} width={380} height={80} rx={14} fill={TAPA} />
    <path d={`M -60 -250 Q 0 ${-250 + (boton > 0.5 ? -24 : 16)} 60 -250`} stroke="#8A2A1A" strokeWidth={6} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform={`rotate(${q * 6 * Math.sin(t * 9)} 540 900)`}>
      <Frasco x={540} y={1120} s={1.2} />
    </g>
    <Texto x={840} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no abre este frasco?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.nuevo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. La tapa de un frasco nuevo no se mueve por más fuerza que hagas + bucle abierto (el botón de la tapa)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nuevo, T.caliente], [1, 1.05])}>
      <Inicio t={t} q={aparece(t, T.nuevo)} />
      <BucleAbierto t={t} d={T.final} hasta={T.caliente} texto="lo que dice el botón: al final" />
    </Lienzo>
  );
};

// C. Lo llenan caliente; al enfriarse el vapor se vuelve líquido y queda vacío; el aire de fuera empuja con varios kilos
export const Vacio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vapor = t < T.enfriarse ? 1 : interpolate(t, [T.enfriarse, T.vacio], [1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.caliente, T.golpear], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Frasco x={540} y={1160} s={1.1} vapor={vapor} />
        {t > T.aire &&
          [-1, 0, 1].map((i) => <Flecha key={i} x1={540 + i * 140} y1={720} x2={540 + i * 140} y2={860} color={C.cyan} op={aparece(t, T.aire + 0.3 * (i + 1))} />)}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.caliente)}>
          {t < T.enfriarse ? "se envasa caliente" : t < T.aire ? "el vapor se condensa: vacío" : "el aire empuja la tapa"}
        </Texto>
        <Tarjeta x={290} y={1420} w={500} h={90} op={aparece(t, T.kilos - 0.4)}>
          <Texto x={540} y={1480} size={44} color={C.yellow}>
            varios kilos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.vacio} x={540} y={930} tam={100} color={C.cyan} />
    </>
  );
};

// D. Golpear el borde deja entrar aire y la presión se iguala; el agua caliente expande el metal más que el vidrio
export const Abrir: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sk = sacudida(t, T.golpear + 0.3, 14, 0.4).dx;
  const agua = t > T.agua;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.golpear, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Frasco x={540} y={1160} s={1.1} dx={sk} />
        {!agua && (
          <rect x={720} y={interpolate(t, [T.golpear, T.golpear + 0.3], [760, 860], clamp)} width={180} height={50} rx={10} fill="#B8B8C8" opacity={aparece(t, T.golpear)} />
        )}
        {!agua && t > T.golpear + 0.4 && <circle cx={680} cy={890} r={10} fill={C.cyan} opacity={1 - ((t - T.golpear) % 1)} />}
        {agua &&
          Array.from({ length: 10 }, (_, i) => {
            const p = ((t - T.agua) * 1.2 + i / 10) % 1;
            return <line key={i} x1={380 + i * 36} y1={700 + p * 180} x2={380 + i * 36} y2={730 + p * 180} stroke={C.cyan} strokeWidth={6} opacity={1 - p} />;
          })}
        {agua && t > T.expande && [-1, 1].map((d) => <Flecha key={d} x1={540 + d * 200} y1={895} x2={540 + d * 280} y2={895} color={C.orange} op={aparece(t, T.expande)} />)}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.golpear)}>
          {t < T.iguala ? "golpea el borde: entra aire" : t < T.agua ? "la presión se iguala" : t < T.expande ? "agua caliente" : "el metal se expande más"}
        </Texto>
        <Visto x={860} y={1240} s={60} op={aparece(t, T.afloja)} />
      </Lienzo>
      <Destello t={t} d={T.golpear + 0.3} x={700} y={890} tam={90} color={C.yellow} />
    </>
  );
};

// E. ¿Y el botón? Hundido: hay vacío, bien cerrado. Si salta: se abrió o se echó a perder
export const Boton: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const salto = t > T.salta;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform="translate(540 1100) scale(2.4) translate(-540 -880)">
          <Frasco x={540} y={1120} s={1} boton={salto ? 1 : 0} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y el botón de la tapa?
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.hundido)}>
          <Texto x={540} y={1466} size={42} color={salto ? C.red : "#3AE87A"}>
            {salto ? "saltó: abierto o dañado" : "hundido: bien cerrado"}
          </Texto>
        </Tarjeta>
        {salto ? <Cruz x={880} y={900} s={60} op={aparece(t, T.salta)} /> : <Visto x={880} y={900} s={60} op={aparece(t, T.cerrado - 0.6)} />}
      </Lienzo>
      <Onda t={t} d={T.salta} x={540} y={900} r={300} color={C.red} />
    </>
  );
};

// F. Cierre: por eso no abre este frasco (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
