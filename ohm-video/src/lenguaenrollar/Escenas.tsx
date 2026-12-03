import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lenguaenrollar/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Alfred Sturtevant (1940) propuso herencia mendeliana simple; Matlock (1952) halló gemelos
// monocigóticos discordantes, y Sturtevant se retractó en 1965 («A History of Genetics»).
export const T = {
  colegio: 1.89, // colegio
  final: 5.05, // final
  genetista: 8.58, // genetista
  cuarenta: 10.47, // cuarenta
  mendel: 14.91, // Mendel
  gemelos: 19.31, // gemelos
  otro: 24.22, // otro
  practica: 26.98, // práctica
  yp: 29.96, // ¿Y
  mismo: 31.64, // mismo
  equivocado: 34.66, // equivocado
  eso: 35.60, // eso
  fin: 38.26, // FIN
};

const FONDO = "#2A2238";
const PIEL = "#F0C8A0";

// Boca con lengua: `enrollada` 0..1
const Boca: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly enrollada?: number }> = ({ x, y, s = 1, enrollada = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={170} fill={PIEL} />
    <circle cx={-60} cy={-50} r={16} fill="#1A1A1A" />
    <circle cx={60} cy={-50} r={16} fill="#1A1A1A" />
    <ellipse cx={0} cy={70} rx={70} ry={44} fill="#5A1A2A" />
    <path d={`M -40 70 Q ${-40 - 20 * enrollada} ${140} 0 ${150} Q ${40 + 20 * enrollada} 140 40 70`} fill="#E85A7A" />
    <path d={`M -20 ${100} Q 0 ${100 + 30 * enrollada} 20 100`} stroke="#B83A5A" strokeWidth={6 * enrollada} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Boca x={540} y={1060} s={1.4} enrollada={0.5 + 0.5 * Math.sin(t * 2)} />
    <Texto x={840} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿puedes enrollar la lengua?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.colegio], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En el colegio: depende de un solo gen + bucle abierto (quién desmintió el experimento)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.colegio, T.genetista], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1E3A2A" />
      <rect x={100} y={700} width={880} height={500} rx={10} fill="#2A4A3A" stroke="#8A6A4A" strokeWidth={20} />
      <Texto x={540} y={900} size={56} color="#F0F0E8" op={aparece(t, T.colegio)}>
        1 gen = enrollar
      </Texto>
      <path d="M 300 1020 Q 540 980 780 1020" stroke="#F0F0E8" strokeWidth={4} fill="none" opacity={aparece(t, T.colegio + 0.8)} />
      <BucleAbierto t={t} d={T.final} hasta={T.genetista} texto="quién lo desmintió: al final" />
    </Lienzo>
  );
};

// C. Un genetista en 1940 propuso que se heredaba como los guisantes de Mendel; por eso salía en los libros
export const Mendel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.genetista, T.gemelos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Persona x={260} y={1180} s={1.4} color="#5A6A9A" op={aparece(t, T.genetista)} />
        <Tarjeta x={160} y={1380} w={200} h={80} op={aparece(t, T.cuarenta)}>
          <Texto x={260} y={1434} size={40} color={C.yellow}>
            1940
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.mendel - 0.8)}>
          <path d="M 520 1000 Q 720 880 960 1000 Q 720 1100 520 1000 Z" fill="#6AA84A" />
          {[580, 680, 780, 880].map((x, i) => (
            <circle key={x} cx={x} cy={1000} r={34} fill={i === 2 ? "#C8C83A" : "#8AC84A"} />
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.genetista)}>
          {t < T.mendel - 0.8 ? "un genetista propuso..." : "como los guisantes de Mendel"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.mendel} x={740} y={1000} tam={110} color={"#8AC84A"} />
    </>
  );
};

// D. Gemelos idénticos, mismos genes: uno podía y el otro no; y mucha gente aprende con práctica: no es un solo gen
export const Gemelos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gemelos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.practica ? (
          <g>
            <Boca x={300} y={1060} s={0.9} enrollada={1} />
            <Boca x={780} y={1060} s={0.9} enrollada={aparece(t, T.otro) > 0.5 ? 0 : 1} />
            <Visto x={300} y={1300} s={50} op={aparece(t, T.otro - 0.8)} />
            <Cruz x={780} y={1300} s={50} op={aparece(t, T.otro)} />
          </g>
        ) : (
          <Boca x={540} y={1060} s={1.1} enrollada={interpolate(t, [T.practica, T.practica + 1.5], [0, 1], clamp)} />
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.gemelos)}>
          {t < T.otro ? "gemelos idénticos, mismos genes" : t < T.practica ? "uno sí, el otro no" : "se aprende con práctica"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.yp - 2.4)}>
          <Texto x={540} y={1466} size={44} color={C.red}>
            no es un solo gen
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.otro} x={780} y={1060} tam={110} color={C.red} />
    </>
  );
};

// E. ¿Y quién lo desmintió? El mismo genetista: años después publicó que se había equivocado
export const Retracto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Persona x={300} y={1180} s={1.4} color="#5A6A9A" op={aparece(t, T.mismo)} />
        <g opacity={aparece(t, T.mismo + 0.8)} transform="translate(560 860)">
          <rect x={0} y={0} width={360} height={460} rx={10} fill="#F0ECE0" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={30} y={60 + i * 44} width={300 - (i % 3) * 40} height={12} fill="#B8B0A0" />
          ))}
          <Texto x={180} y={40} size={30} color="#3A2A1A">
            1965
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.mismo ? "¿y quién lo desmintió?" : "¡el mismo genetista!"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.equivocado - 0.6)}>
          <Texto x={540} y={1466} size={44} color={C.yellow}>
            «me equivoqué»
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.equivocado - 0.6} x={740} y={1090} r={280} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso puedes, o no, enrollar la lengua (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
