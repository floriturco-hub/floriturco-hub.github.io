import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayo, sacudida } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/meniquegolpe/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// El meñique del pie tiene poca grasa y músculo que amortigüen; los dedos del pie tienen muchas terminaciones nerviosas
// (propiocepción y equilibrio); la fuerza se concentra en un área pequeña. El mapa corporal del cerebro calcula peor la punta del pie.
export const T = {
  golpeas: 2.11, // golpeas
  mueble: 4.07, // mueble
  final: 6.91, // final
  grasa: 11.05, // grasa
  hueso: 14.87, // hueso
  terminaciones: 18.91, // terminaciones
  equilibrio: 23.05, // equilibrio
  presion: 26.98, // presión
  yp: 28.80, // ¿Y
  mapa: 31.78, // mapa
  peor: 34.26, // peor
  eso: 36.87, // eso
  fin: 38.47, // FIN
};

const FONDO = "#1E1A2A";
const PIEL = "#E8B48C";

// Pie visto de lado con cinco dedos; el meñique delante
const Pie: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rojo?: number }> = ({ x, y, s = 1, rojo = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -260 60 Q -280 -40 -180 -70 L 120 -60 Q 200 -50 210 10 Q 215 70 150 80 L -220 90 Q -260 85 -260 60 Z" fill={PIEL} />
    {[0, 1, 2, 3, 4].map((i) => (
      <ellipse key={i} cx={150 + i * 8} cy={-40 + i * 26} rx={38 - i * 4} ry={20 - i * 1.5} fill={i === 4 ? `rgb(${232 + 20 * rojo},${180 - 120 * rojo},${140 - 100 * rojo})` : PIEL} stroke="#00000030" strokeWidth={3} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={700} y={820} width={300} height={420} rx={10} fill="#7A5232" />
    <Pie x={400} y={1100} s={1.3} rojo={0.5 + 0.5 * Math.sin(t * 4)} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.golpeas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// Golpe contra el mueble, dolor desproporcionado + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const avance = interpolate(t, [T.golpeas, T.mueble], [0, 1], clamp);
  const s = sacudida(t, T.mueble, 22, 0.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.golpeas, T.grasa], [1, 1.05])}>
        <g transform={`translate(${s.dx} 0)`}>
          <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
          <rect x={740} y={820} width={300} height={420} rx={10} fill="#7A5232" />
          <Pie x={260 + 240 * avance} y={1100} s={1.1} rojo={t > T.mueble ? 1 : 0} />
          {t >= T.mueble && (
            <Emoji x={300} y={820} s={150}>
              😫
            </Emoji>
          )}
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.grasa} texto="por qué siempre le atinas al mueble: al final" />
      </Lienzo>
      <Destello t={t} d={T.mueble} x={740} y={1100} tam={160} color={C.red} />
      <Onda t={t} d={T.mueble} x={740} y={1100} r={320} color={C.yellow} />
    </>
  );
};

// Sin grasa ni músculo: el golpe llega directo al hueso y a los nervios
export const Hueso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.grasa, T.terminaciones], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <ellipse cx={540} cy={1060} rx={300} ry={170} fill={PIEL} opacity={0.35} />
        <rect x={330} y={1030} width={420} height={60} rx={30} fill="#F4EEDC" />
        <circle cx={330} cy={1060} r={44} fill="#F4EEDC" />
        <circle cx={750} cy={1060} r={44} fill="#F4EEDC" />
        <g opacity={aparece(t, T.hueso - 0.4)}>
          <path d="M 540 760 L 540 990" stroke={C.red} strokeWidth={16} strokeLinecap="round" />
          <path d="M 500 950 L 540 1000 L 580 950" fill="none" stroke={C.red} strokeWidth={16} strokeLinecap="round" />
        </g>
        <Texto x={540} y={1320} size={40} color={C.white} op={aparece(t, T.grasa)}>
          casi sin grasa ni músculo
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.grasa)}>
          {t < T.hueso ? "nada que amortigüe" : "directo al hueso y a los nervios"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.hueso} x={540} y={1000} tam={140} color={C.yellow} />
    </>
  );
};

// Muchas terminaciones nerviosas (equilibrio) + toda la fuerza en un punto pequeño: presión enorme
export const Nervios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.terminaciones, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Pie x={500} y={1060} s={1.2} rojo={t > T.presion ? 1 : 0} />
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={620 + (i % 4) * 30} cy={960 + Math.floor(i / 4) * 36} r={9} fill={C.cyan} opacity={aparece(t, T.terminaciones + i * 0.08) * (t > T.presion ? 0.3 : 1)} />
        ))}
        {t >= T.equilibrio && t < T.presion && (
          <Emoji x={540} y={1340} s={110}>
            ⚖️
          </Emoji>
        )}
        {t >= T.presion && (
          <Texto x={540} y={1340} size={64} color={C.red}>
            presión enorme
          </Texto>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.terminaciones)}>
          {t < T.equilibrio ? "lleno de terminaciones nerviosas" : t < T.presion ? "para sentir el suelo y el equilibrio" : "toda la fuerza en un punto"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.terminaciones} x={680} y={1020} color={C.cyan} />
      <Rayo t={t} d={T.presion} x1={680} y1={760} x2={700} y2={1020} color={C.yellow} />
    </>
  );
};

// ¿Y por qué siempre le atinas? El mapa corporal calcula peor la punta del pie
export const Mapa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const borde = interpolate(t, [T.peor, T.peor + 1], [0, 40], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={300} y={1000} s={200}>
          🧠
        </Emoji>
        <g opacity={aparece(t, T.mapa)}>
          <Pie x={720} y={1040} s={0.8} />
          <rect x={720 + 120 - borde} y={960 - borde / 2} width={110 + borde * 2} height={140 + borde} rx={12} fill="none" stroke={C.yellow} strokeWidth={6} strokeDasharray="16 12" />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.mapa ? "¿y por qué siempre le atinas?" : t < T.peor ? "tu cerebro lleva un mapa del cuerpo" : "la punta del pie es lo que peor calcula"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.peor + 1)}>
          <Texto x={540} y={1446} size={40} color={C.yellow}>
            👣 sobre todo descalzo
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.mapa} x={300} y={1000} r={260} color={C.purple} />
    </>
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
