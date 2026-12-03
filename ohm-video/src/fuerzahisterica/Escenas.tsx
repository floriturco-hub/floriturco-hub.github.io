import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Emoji, Medidor, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/fuerzahisterica/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Angela Cavallo (Lawrenceville, Georgia, 1982) levantó un Chevrolet Impala unos cm mientras
// los vecinos reponían el gato. «Fuerza histérica»: anecdótica; se atribuye a la adrenalina y a la inhibición central de la fuerza.
export const T = {
  ochenta: 3.13, // ochenta
  final: 8.95, // final
  histerica: 12.73, // histérica
  cerebro: 16.33, // cerebro
  emergencia: 19.64, // emergencia
  adrenalina: 21.31, // adrenalina
  freno: 24.80, // freno
  lado: 26.51, // lado
  ruedas: 30.95, // ruedas
  yp: 31.78, // ¿Y
  tendones: 35.34, // tendones
  protegerte: 38.04, // protegerte
  eso: 38.98, // eso
  fin: 41.24, // FIN
};

const FONDO = "#2A2230";

// Auto de perfil; `alza` inclina la parte delantera (grados)
const Auto: React.FC<{ readonly x: number; readonly y: number; readonly alza?: number; readonly s?: number }> = ({ x, y, alza = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-alza} 200 60)`}>
    <rect x={-220} y={-40} width={440} height={100} rx={30} fill="#3A6AB0" />
    <path d="M -130 -40 L -80 -120 L 100 -120 L 150 -40 Z" fill="#3A6AB0" />
    <path d="M -110 -46 L -72 -108 L 0 -108 L 0 -46 Z M 14 -46 L 14 -108 L 92 -108 L 130 -46 Z" fill="#AAD8F0" />
    <circle cx={-130} cy={60} r={46} fill="#1A1A1A" />
    <circle cx={130} cy={60} r={46} fill="#1A1A1A" />
    <circle cx={-130} cy={60} r={18} fill="#888" />
    <circle cx={130} cy={60} r={18} fill="#888" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1260} width={1200} height={260} fill="#3A3440" />
    <Auto x={600} y={1150} alza={8 + 2 * Math.sin(t * 3)} s={1.4} />
    <Persona x={220} y={1260} s={1.8} color="#B04A6A" />
    <Texto x={540} y={800} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿una madre puede levantar un auto?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ochenta], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1982: Angela Cavallo levantó el auto que aplastaba a su hijo + bucle abierto (por qué no siempre)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const alza = interpolate(t, [T.ochenta + 2.6, T.ochenta + 3.4], [0, 9], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.ochenta, T.histerica], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={-60} y={1260} width={1200} height={260} fill="#3A3440" />
      <Auto x={620} y={1150} alza={alza} s={1.3} />
      <Persona x={250} y={1260} s={1.8} color="#B04A6A" />
      <Tarjeta x={290} y={640} w={500} h={110} op={aparece(t, T.ochenta)}>
        <Texto x={540} y={714} size={50} color={C.yellow}>
          Georgia, 1982
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.histerica} texto="por qué no siempre: al final" />
    </Lienzo>
  );
};

// C. Fuerza histérica. Tu cerebro frena a tus músculos; en una emergencia, adrenalina, se apaga el dolor y suelta parte del freno
export const Freno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const nivel = t < T.freno ? 0.6 : interpolate(t, [T.freno, T.freno + 0.8], [0.6, 0.9], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.histerica, T.lado], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={300} y={1000} s={220} op={aparece(t, T.cerebro)}>
          🧠
        </Emoji>
        <Emoji x={760} y={1000} s={220} op={aparece(t, T.histerica)}>
          💪
        </Emoji>
        <Emoji x={540} y={1000} s={110} op={aparece(t, T.cerebro + 0.6) * (t < T.freno ? 1 : 0.2)}>
          🛑
        </Emoji>
        <Medidor x={240} y={1260} w={600} valor={nivel} color={t < T.adrenalina ? C.cyan : C.orange} etiqueta="fuerza usada" op={aparece(t, T.cerebro)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.histerica)}>
          {t < T.cerebro ? "se llama fuerza histérica" : t < T.emergencia ? "el cerebro frena tus músculos" : t < T.adrenalina ? "en una emergencia..." : t < T.freno ? "adrenalina y nada de dolor" : "se suelta parte del freno"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.adrenalina} x={760} y={1000} tam={140} color={C.orange} />
    </>
  );
};

// D. Levantar un lado no es levantar el auto entero: gran parte del peso sigue en las otras ruedas
export const Lado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lado, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1260} width={1200} height={260} fill="#3A3440" />
        <Auto x={540} y={1150} alza={interpolate(t, [T.lado + 0.3, T.lado + 1.2], [0, 8], clamp)} s={1.5} />
        <g opacity={aparece(t, T.ruedas - 1.5)}>
          <path d="M 300 1060 L 340 1200" stroke={C.yellow} strokeWidth={10} />
          <path d="M 320 1210 l -26 -40 l 40 -4 Z" fill={C.yellow} />
          <Texto x={300} y={1020} size={40} color={C.yellow}>
            peso
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.lado)}>
          {t < T.ruedas - 1.5 ? "levantar un lado no es todo" : "el peso sigue en otras ruedas"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.ruedas - 1.2} x={340} y={1210} r={180} color={C.yellow} />
    </>
  );
};

// E. ¿Y por qué no usarla siempre? Puede romperte tendones y músculos: el freno está para protegerte
export const Proteger: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dx = sacudida(t, T.tendones, 14, 0.5).dx;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform={`translate(${dx} 0)`}>
          <path d="M 200 1060 C 360 1000 720 1120 880 1060" stroke="#E0A0A0" strokeWidth={60} fill="none" strokeLinecap="round" />
          <path d="M 200 1060 C 360 1000 720 1120 880 1060" stroke="#F0D0C0" strokeWidth={18} fill="none" strokeDasharray={t > T.tendones ? "60 30" : "0"} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.tendones ? "¿y por qué no siempre?" : "puede romperte tendones"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.protegerte - 0.6)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            🛑 el freno te protege
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.tendones} x={540} y={1070} tam={140} color={C.red} />
    </>
  );
};

// F. Cierre: por eso una madre puede levantar un auto (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
