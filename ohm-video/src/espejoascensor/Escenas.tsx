import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Persona, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/espejoascensor/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Los espejos en ascensores se popularizaron para reducir la percepción de espera (distracción),
// ampliar visualmente la cabina (claustrofobia) y, por normas de accesibilidad, permitir a usuarios en silla de ruedas ver detrás.
export const T = {
  casi: 2.54, // Casi
  coqueteria: 5.67, // coquetería
  final: 6.87, // final
  comunes: 10.98, // comunes
  lentos: 13.02, // lentos
  fabricantes: 14.18, // fabricantes
  corta: 17.96, // corta
  miras: 18.95, // miras
  volando: 21.38, // volando
  ademas: 22.18, // Además
  grande: 25.96, // grande
  miedo: 27.93, // miedo
  yp: 29.75, // ¿Y
  silla: 32.07, // silla
  atras: 35.71, // atrás
  eso: 37.02, // eso
  fin: 39.13, // FIN
};

const FONDO = "#2A2A30";

// Cabina de ascensor en perspectiva frontal; `espejo` muestra el espejo del fondo; `ancho` escala la sensación de espacio
const Cabina: React.FC<{ readonly t: number; readonly espejo?: number; readonly profundo?: number }> = ({ t, espejo = 1, profundo = 0 }) => (
  <g>
    <rect x={200} y={760} width={680} height={680} fill="#8A8A90" />
    <path d="M 200 760 L 320 860 L 320 1340 L 200 1440 Z" fill="#7A7A80" />
    <path d="M 880 760 L 760 860 L 760 1340 L 880 1440 Z" fill="#7A7A80" />
    <rect x={320} y={860} width={440} height={480} fill="#9A9AA0" />
    <rect x={340} y={880} width={400} height={440} fill="#C8E0F0" opacity={espejo * 0.8} />
    {espejo > 0 && profundo > 0 && (
      <g opacity={profundo}>
        <rect x={400} y={940} width={280} height={320} fill="none" stroke="#A8C0D0" strokeWidth={4} />
        <rect x={450} y={990} width={180} height={220} fill="none" stroke="#A8C0D0" strokeWidth={3} />
      </g>
    )}
    <line x1={340} y1={880 + ((t * 40) % 440)} x2={740} y2={880 + ((t * 40 + 60) % 440)} stroke="#FFFFFF" strokeWidth={3} opacity={espejo * 0.3} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Cabina t={t} />
    <Persona x={540} y={1260} s={1.3} color="#3A4A6A" op={0.85} />
    <Texto x={940} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué los ascensores tienen espejos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.casi], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Casi todos tienen un espejo, y no es por coquetería + bucle abierto (para quién son realmente útiles)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.casi, T.comunes], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Cabina t={t} />
      <Emoji x={540} y={1100} s={150} op={aparece(t, T.coqueteria - 1)}>
        💄
      </Emoji>
      {t >= T.coqueteria - 0.4 && (
        <line x1={440} y1={1000} x2={640} y2={1200} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
      )}
      <BucleAbierto t={t} d={T.final} hasta={T.comunes} texto="para quién son realmente útiles: al final" />
    </Lienzo>
  );
};

// C. Cuando se hicieron comunes, la gente se quejaba de que eran lentos; con un espejo la espera parece más corta
export const Espera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const espejo = t >= T.fabricantes ? 1 : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.comunes, T.ademas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cabina t={t} espejo={espejo} />
        <Persona x={540} y={1260} s={1.3} color="#3A4A6A" />
        {t < T.miras && (
          <Reloj x={900} y={820} r={90} frac={((t - T.comunes) * (espejo ? 0.05 : 0.25)) % 1} color={espejo ? C.yellow : C.red} />
        )}
        {t >= T.lentos && t < T.fabricantes && (
          <Emoji x={220} y={860} s={100}>
            😤
          </Emoji>
        )}
        {t >= T.miras && (
          <Emoji x={900} y={860} s={100}>
            {t < T.volando ? "💇" : "⏩"}
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.comunes)}>
          {t < T.lentos ? "los ascensores se hicieron comunes" : t < T.fabricantes ? "y la gente se quejaba: «¡lentos!»" : t < T.miras ? "con un espejo la espera parece corta" : t < T.volando ? "te miras, te arreglas..." : "...y el tiempo vuela"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.fabricantes + 1.6} x={540} y={1100} tam={140} color={C.cyan} />
    </>
  );
};

// D. Además, la cabina parece más grande y eso calma a quien tiene miedo a los espacios cerrados
export const Grande: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ademas, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cabina t={t} profundo={aparece(t, T.grande - 1)} />
        <Persona x={540} y={1260} s={1.3} color="#3A4A6A" />
        <Emoji x={900} y={860} s={100} op={aparece(t, T.miedo)}>
          {t < T.miedo + 0.8 ? "😰" : "😌"}
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.ademas)}>
          {t < T.grande - 1 ? "además, una caja pequeña y cerrada..." : t < T.miedo ? "...parece más grande" : "y calma a los claustrofóbicos"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.grande - 0.6} x={540} y={1100} r={320} color={C.cyan} />
    </>
  );
};

// E. ¿Y para quién son útiles? Quien va en silla de ruedas: si no puede girarse, el espejo le deja ver detrás al salir
export const Silla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cabina t={t} />
        <Emoji x={540} y={1250} s={200} op={aparece(t, T.silla - 0.4)}>
          🧑‍🦽
        </Emoji>
        {t >= T.atras - 1.4 && (
          <g>
            <path d="M 540 1150 L 540 960 L 420 1000" stroke={C.yellow} strokeWidth={8} fill="none" strokeDasharray="14 10" />
            <Emoji x={360} y={1010} s={80}>
              👀
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.silla ? "¿y para quién son útiles?" : t < T.atras - 1.4 ? "para quien va en silla de ruedas" : "ve hacia atrás al salir"}
        </Texto>
        <Tarjeta x={240} y={1410} w={600} h={90} op={aparece(t, T.atras)}>
          <Texto x={540} y={1468} size={40} color={C.yellow}>
            ♿ un retrovisor
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.atras - 1.2} x={540} y={960} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso los ascensores tienen espejos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
