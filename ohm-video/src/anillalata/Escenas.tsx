import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/anillalata/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Anilla «stay-on-tab» (Daniel Cudzik, Reynolds Metals, 1975): palanca de segundo grado con el
// remache como fulcro; la punta empuja la tapa marcada. Las anillas «pull-tab» de los 60 se arrancaban enteras.
export const T = {
  anilla: 2.04, // anilla
  final: 5.46, // final
  pitillo: 9.67, // pitillo
  principal: 12.65, // principal
  palanca: 14.69, // palanca
  remache: 15.64, // remache
  levantar: 18.11, // levantar
  empuja: 19.93, // empuja
  rompe: 21.24, // rompe
  hueco: 23.42, // hueco
  metal: 25.42, // metal
  yp: 25.96, // ¿Y
  arrancaban: 27.49, // arrancaban
  playas: 30.07, // playas
  setenta: 31.86, // setenta
  pegada: 34.29, // pegada
  eso: 35.49, // eso
  fin: 37.09, // FIN
};

const ALU = "#C8CCD8";
const FONDO = "#1A2238";

// Tapa de lata vista desde arriba con la anilla; `giro` 0..1 levanta la anilla (vista en perspectiva simple)
const Tapa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly sin?: boolean }> = ({ x, y, s = 1, sin = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={260} fill="#9AA0B0" />
    <circle cx={0} cy={0} r={236} fill={ALU} />
    <path d="M -70 -40 Q -80 -190 0 -200 Q 80 -190 70 -40 Z" fill="none" stroke="#8A90A0" strokeWidth={4} strokeDasharray="10 8" />
    {!sin && (
      <g>
        <path d="M -60 -20 Q -70 -130 0 -140 Q 70 -130 60 -20 L 60 90 Q 60 150 0 150 Q -60 150 -60 90 Z" fill="#E0E4EC" stroke="#8A90A0" strokeWidth={4} />
        <ellipse cx={0} cy={80} rx={34} ry={40} fill={FONDO} />
        <circle cx={0} cy={-20} r={16} fill="#9AA0B0" />
      </g>
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform={`rotate(${3 * Math.sin(t)} 540 1060)`}>
      <Tapa x={540} y={1060} s={1.4} />
    </g>
    <circle cx={540} cy={1172} r={70} fill="none" stroke={C.yellow} strokeWidth={6} opacity={q} />
    <Texto x={540} y={720} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿para qué es este agujero?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.anilla], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. La anilla tiene un hueco que casi todos ignoran + bucle abierto (cómo eran las latas antes)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.anilla, T.pitillo], [1, 1.05])}>
      <Inicio t={t} q={aparece(t, T.anilla + 1)} />
      <BucleAbierto t={t} d={T.final} hasta={T.pitillo} texto="cómo eran las latas antes: al final" />
    </Lienzo>
  );
};

// C. Dicen que es para el pitillo: funciona, pero no es su función principal
export const Pitillo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pitillo, T.palanca], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Tapa x={540} y={1100} s={1.2} />
      <rect x={526} y={interpolate(t, [T.pitillo, T.pitillo + 0.6], [600, 760], clamp)} width={30} height={460} rx={8} fill={C.red} opacity={aparece(t, T.pitillo)} />
      <Cruz x={820} y={820} s={60} op={aparece(t, T.principal)} />
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.pitillo)}>
        {t < T.principal ? "¿para sujetar el pitillo?" : "no es su función principal"}
      </Texto>
    </Lienzo>
  );
};

// D. La anilla es una palanca: remache = punto de apoyo; al levantar atrás, la punta rompe la tapa por la línea marcada
export const Palanca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = interpolate(t, [T.levantar, T.rompe], [0, 24], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.palanca, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.hueco ? (
          <g>
            <rect x={100} y={1120} width={880} height={30} fill="#9AA0B0" />
            <path d={`M 560 1120 L 640 ${1120 + Math.min(g, 18) * 3} L 720 1120`} stroke={t > T.rompe ? C.red : "#9AA0B0"} strokeWidth={30} fill={FONDO} />
            <g transform={`rotate(${-g} 540 1100)`}>
              <rect x={300} y={1080} width={400} height={26} rx={13} fill="#E0E4EC" />
            </g>
            <circle cx={540} cy={1100} r={20} fill={C.yellow} opacity={aparece(t, T.remache)} />
            <Texto x={540} y={1220} size={34} color={C.yellow} op={aparece(t, T.remache)}>
              punto de apoyo
            </Texto>
            <Flecha x1={320} y1={1300} x2={320} y2={interpolate(t, [T.levantar, T.levantar + 0.6], [1300, 960], clamp)} color={"#3AE87A"} op={aparece(t, T.levantar)} />
            <Flecha x1={680} y1={900} x2={680} y2={interpolate(t, [T.empuja, T.empuja + 0.6], [900, 1040], clamp)} color={C.red} op={aparece(t, T.empuja)} />
          </g>
        ) : (
          <g>
            <Tapa x={540} y={1100} s={1.2} />
            <path d="M 524 1180 q -30 -60 10 -90 q 50 -10 60 60 l 10 130 l -60 0 Z" fill="#E8B898" opacity={aparece(t, T.hueco)} />
            <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.metal - 0.3)}>
              <Texto x={540} y={1466} size={42} color={C.cyan}>
                cabe el dedo y ahorra metal
              </Texto>
            </Tarjeta>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.palanca)}>
          {t < T.hueco ? "es una palanca" : "¿y el hueco?"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.rompe} x={640} y={1150} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y antes? Las anillas se arrancaban y acababan en playas y parques; en 1975 inventaron la que se queda pegada
export const Antes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t < T.setenta ? "#E8D8A8" : FONDO} />
        {t < T.setenta ? (
          <g opacity={aparece(t, T.arrancaban)}>
            {Array.from({ length: 9 }, (_, i) => (
              <g key={i} transform={`translate(${120 + ((i * 263) % 860)} ${900 + ((i * 131) % 460)}) rotate(${i * 40})`}>
                <path d="M -30 0 L 30 0 L 40 -60 Q 0 -90 -40 -60 Z" fill={ALU} stroke="#8A90A0" strokeWidth={3} opacity={aparece(t, T.arrancaban + i * 0.2)} />
                <circle cx={0} cy={20} r={22} fill="none" stroke={ALU} strokeWidth={8} opacity={aparece(t, T.arrancaban + i * 0.2)} />
              </g>
            ))}
            <Tarjeta x={290} y={1400} w={500} h={100} op={aparece(t, T.playas)}>
              <Texto x={540} y={1466} size={42} color={C.red}>
                basura en playas
              </Texto>
            </Tarjeta>
          </g>
        ) : (
          <g>
            <Tapa x={540} y={1100} s={1.1} />
            <Tarjeta x={340} y={1420} w={400} h={90} op={aparece(t, T.setenta)}>
              <Texto x={540} y={1480} size={46} color={C.yellow}>
                1975
              </Texto>
            </Tarjeta>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={t < T.setenta ? "#3A2A1A" : C.white} op={aparece(t, T.yp)}>
          {t < T.pegada - 0.4 ? "¿y antes?" : "la anilla se queda pegada"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.setenta} x={540} y={1100} r={320} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso existe este agujero (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
