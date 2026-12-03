import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/nochebuena/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Euphorbia pulcherrima: las brácteas rojas son hojas; las flores son los ciatios amarillos.
// Planta de día corto: ~12-14 h de oscuridad diaria durante semanas dispara el color. Joel R. Poinsett la llevó a EE. UU. (1828).
export const T = {
  nochebuena: 2.91, // Nochebuena
  final: 5.96, // final
  petalos: 9.67, // pétalos
  hojas: 10.76, // hojas
  bolitas: 13.89, // bolitas
  noche: 17.02, // noche
  doce: 20.14, // doce
  clorofila: 23.27, // clorofila
  pigmentos: 25.31, // pigmentos
  viveros: 27.16, // viveros
  yp: 30.84, // ¿Y
  mexicana: 32.00, // mexicana
  poinsett: 35.42, // Poinsett
  eso: 36.44, // eso
  fin: 38.26, // FIN
};

const FONDO = "#1E1A2A";

// Planta: `rojo` 0..1 tiñe las brácteas; `x`,`y` centro
const Planta: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rojo?: number; readonly flores?: number }> = ({ x, y, s = 1, rojo = 1, flores = 1 }) => {
  const col = (k: number) => `rgb(${Math.round(60 + (220 - 60) * rojo * k)}, ${Math.round(140 - 110 * rojo * k)}, ${Math.round(60 - 20 * rojo * k)})`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -120 220 L 120 220 L 90 340 L -90 340 Z" fill="#B8502A" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={`v${i}`} d="M 0 0 Q 60 -30 190 0 Q 60 30 0 0 Z" fill="#2A6A2A" transform={`rotate(${i * 45 + 22}) translate(0 0) scale(1.1)`} />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <path key={`r${i}`} d="M 0 0 Q 50 -34 160 0 Q 50 34 0 0 Z" fill={col(1)} transform={`rotate(${i * (360 / 7)})`} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <circle key={`f${i}`} cx={18 * Math.cos(i)} cy={18 * Math.sin(i)} r={9} fill={C.yellow} opacity={flores} />
      ))}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform={`rotate(${2 * Math.sin(t)} 540 1100)`}>
      <Planta x={540} y={1060} s={1.3} />
    </g>
    <Texto x={540} y={720} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta planta se pone roja?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.nochebuena], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. La Nochebuena se pinta de rojo justo en diciembre + bucle abierto (de dónde sale su nombre en inglés)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nochebuena, T.petalos], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Planta x={540} y={1060} s={1.2} rojo={interpolate(t, [T.nochebuena, T.nochebuena + 2], [0, 1], clamp)} />
      <Tarjeta x={290} y={620} w={500} h={100} op={aparece(t, T.nochebuena + 1.5)}>
        <Texto x={540} y={686} size={44} color={C.red}>
          diciembre
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.petalos} texto="su nombre en inglés: al final" />
    </Lienzo>
  );
};

// C. Lo rojo no son pétalos: son hojas; las flores de verdad son las bolitas amarillas del centro
export const Hojas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const z = interpolate(t, [T.bolitas - 0.4, T.bolitas + 0.8], [1, 2.2], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.petalos, T.noche], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform={`translate(540 1080) scale(${z}) translate(-540 -1080)`}>
          <Planta x={540} y={1080} s={1.2} />
          <circle cx={540} cy={1080} r={44} fill="none" stroke={C.yellow} strokeWidth={4 / z} opacity={aparece(t, T.bolitas)} />
        </g>
        <Cruz x={260} y={820} s={60} op={aparece(t, T.petalos) * (1 - aparece(t, T.hojas))} />
        <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.petalos)}>
          {t < T.hojas ? "no son pétalos..." : t < T.bolitas ? "¡son hojas!" : "las flores: bolitas amarillas"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.hojas} x={700} y={1000} tam={100} color={C.red} />
    </>
  );
};

// D. La dispara la noche: más de 12 h a oscuras durante semanas; deja de fabricar clorofila y aparecen los pigmentos rojos
export const Noche: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const r = interpolate(t, [T.clorofila, T.pigmentos + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.noche, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0A0A1A" />
        {Array.from({ length: 24 }, (_, i) => (
          <circle key={i} cx={(i * 151) % 1100} cy={600 + ((i * 97) % 300)} r={3} fill="#FFFFFF" opacity={0.6} />
        ))}
        <circle cx={900} cy={720} r={50} fill="#F0F0D8" />
        <circle cx={925} cy={705} r={46} fill="#0A0A1A" />
        <Reloj x={220} y={860} r={110} frac={(t * 0.5) % 1} color={C.cyan} op={aparece(t, T.doce)} />
        <Texto x={220} y={1030} size={40} color={C.cyan} op={aparece(t, T.doce)}>
          +12 h a oscuras
        </Texto>
        <Planta x={620} y={1150} s={1} rojo={r} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.noche)}>
          la noche lo dispara
        </Texto>
        <Tarjeta x={140} y={1420} w={800} h={90} op={aparece(t, T.viveros)}>
          <Texto x={540} y={1480} size={36} color={C.yellow}>
            los viveros las encierran a oscuras
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.pigmentos} x={620} y={1150} tam={130} color={C.red} />
    </>
  );
};

// E. ¿Y su nombre? Es mexicana y la llevó a EE. UU. el embajador Joel Poinsett
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Planta x={540} y={1100} s={1} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y su nombre?
        </Texto>
        <Tarjeta x={290} y={760} w={500} h={100} op={aparece(t, T.mexicana)}>
          <Texto x={540} y={826} size={44} color={"#3AE87A"}>
            mexicana
          </Texto>
        </Tarjeta>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.poinsett - 0.4)}>
          <Texto x={540} y={1466} size={44} color={C.yellow}>
            Poinsett → poinsettia
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.poinsett - 0.4} x={540} y={1100} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso esta planta se pone roja (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
