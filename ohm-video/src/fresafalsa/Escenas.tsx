import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/fresafalsa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). La fresa es un «fruto agregado accesorio»: el receptáculo floral engrosado lleva ~200
// aquenios (los frutos verdaderos, cada uno con una semilla). Botánicamente, plátano, tomate y uva son bayas.
export const T = {
  botanicos: 4.14, // botánicos
  final: 6.14, // final
  puntitos: 8.91, // puntitos
  semillas: 10.33, // semillas
  frutos: 11.42, // frutos
  doscientos: 16.58, // doscientos
  roja: 18.11, // roja
  flor: 19.78, // flor
  animales: 22.36, // animales
  monton: 27.56, // montón
  yp: 30.11, // ¿Y
  platano: 32.44, // plátano
  tomate: 33.82, // tomate
  eso: 35.31, // eso
  fin: 37.53, // FIN
};

const FONDO = "#2A1A22";
const ROJO = "#E83A4A";

// Fresa con aquenios; `zoomA` resalta los puntitos
const Fresa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly brillo?: number; readonly base?: string }> = ({ x, y, s = 1, brillo = 0, base = ROJO }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 220 C -140 160 -180 -20 -150 -100 C -120 -170 120 -170 150 -100 C 180 -20 140 160 0 220 Z" fill={base} />
    {Array.from({ length: 30 }, (_, i) => {
      const r = i % 6;
      const k = Math.floor(i / 6);
      const px = (r - 2.5) * (44 - k * 5);
      const py = -90 + k * 58;
      return <ellipse key={i} cx={px} cy={py} rx={6 + brillo * 4} ry={9 + brillo * 5} fill={brillo > 0 ? C.yellow : "#F8E080"} stroke={brillo > 0 ? "#FFFFFF" : "none"} strokeWidth={2} />;
    })}
    <path d="M -100 -140 L -30 -110 L 0 -170 L 30 -110 L 100 -140 L 60 -100 L -60 -100 Z" fill="#3A9A3A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform={`rotate(${4 * Math.sin(t * 1.5)} 540 1080)`}>
      <Fresa x={540} y={1060} s={1.5} />
    </g>
    <Texto x={840} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la fresa es una fruta?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.botanicos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Parece la fruta más obvia, pero los botánicos no están de acuerdo + bucle abierto (qué fruta sí es una baya)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.botanicos, T.puntitos], [1, 1.05])}>
      <Inicio t={t} q={aparece(t, T.botanicos)} />
      <BucleAbierto t={t} d={T.final} hasta={T.puntitos} texto="qué fruta sí es una baya: al final" />
    </Lienzo>
  );
};

// C. Los puntitos que parecen semillas son los frutos de verdad: cada uno con su semilla, unos 200 por fresa
export const Puntitos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const z = interpolate(t, [T.frutos + 0.4, T.frutos + 1.4], [1, 2.6], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.puntitos, T.roja], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform={`translate(540 1080) scale(${z}) translate(-540 -1080)`}>
          <Fresa x={540} y={1080} s={1.4} brillo={aparece(t, T.puntitos)} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.puntitos)}>
          {t < T.semillas ? "esos puntitos..." : t < T.frutos ? "¿semillas?" : "¡son los frutos de verdad!"}
        </Texto>
        <Tarjeta x={290} y={1400} w={500} h={100} op={aparece(t, T.doscientos)}>
          <Texto x={540} y={1466} size={46} color={C.yellow}>
            ~200 por fresa
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.frutos} x={540} y={1000} tam={130} color={C.yellow} />
    </>
  );
};

// D. Lo rojo es la base de la flor hinchada y dulce para que los animales esparzan los frutitos: un montón de frutos
export const Base: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const crece = interpolate(t, [T.flor, T.flor + 1.5], [0.5, 1.2], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.roja, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.flor ? (
          <Fresa x={540} y={1080} s={1.3} base="#FF5A6A" />
        ) : (
          <g>
            {Array.from({ length: 5 }, (_, i) => (
              <ellipse key={i} cx={540 + Math.cos((i / 5) * Math.PI * 2) * 130} cy={1000 + Math.sin((i / 5) * Math.PI * 2) * 130} rx={90} ry={60} fill="#FFFFFF" opacity={1 - aparece(t, T.flor + 1)} transform={`rotate(${i * 72} ${540 + Math.cos((i / 5) * Math.PI * 2) * 130} ${1000 + Math.sin((i / 5) * Math.PI * 2) * 130})`} />
            ))}
            <Fresa x={540} y={1060} s={crece} />
          </g>
        )}
        {t > T.animales && (
          <g transform={`translate(${900 - 30 * Math.sin(t)} 1300)`}>
            <ellipse cx={0} cy={0} rx={70} ry={40} fill="#6A5A4A" />
            <circle cx={-60} cy={-30} r={30} fill="#6A5A4A" />
            <path d="M -86 -36 l -26 -6 l 20 18 Z" fill={C.orange} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.roja)}>
          {t < T.flor ? "lo rojo y jugoso..." : t < T.animales ? "es la base de la flor" : t < T.monton ? "dulce para los animales" : "un montón de frutos"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.flor + 1} x={540} y={1060} tam={130} color={ROJO} />
    </>
  );
};

// E. ¿Y qué fruta sí es una baya? El plátano, el tomate y la uva
export const Bayas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.platano)}>
          <path d="M 160 980 Q 220 1180 360 1100" stroke="#F0D040" strokeWidth={50} fill="none" strokeLinecap="round" />
          <Visto x={260} y={1260} s={50} />
        </g>
        <g opacity={aparece(t, T.tomate)}>
          <circle cx={560} cy={1060} r={100} fill="#E83A2A" />
          <path d="M 520 970 L 560 990 L 600 970 L 580 1000 L 540 1000 Z" fill="#3A9A3A" />
          <Visto x={560} y={1260} s={50} />
        </g>
        <g opacity={aparece(t, T.tomate + 0.7)}>
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={820 + (i % 3) * 50 - (Math.floor(i / 3) % 2) * 25} cy={1000 + Math.floor(i / 3) * 50} r={30} fill="#7A3A9A" />
          ))}
          <Visto x={860} y={1260} s={50} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y qué fruta sí es una baya?
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.platano} x={260} y={1060} r={200} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso la fresa no es una fruta normal (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
