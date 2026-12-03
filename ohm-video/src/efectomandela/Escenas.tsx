import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/efectomandela/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Término acuñado por Fiona Broome (2009). La memoria es reconstructiva (Bartlett, Loftus):
// rellena huecos con esquemas, por eso aparecen detalles «esperables» que nunca existieron (Prasad y Bainbridge, 2022).
export const T = {
  darth: 1.82, // Darth
  final: 7.64, // final
  muchisima: 10.26, // Muchísima
  pelicula: 13.82, // película
  dice: 14.76, // dice
  memoria: 18.11, // memoria
  reconstruye: 20.07, // reconstruye
  monoculo: 26.55, // monóculo
  anade: 28.95, // añade
  yp: 29.67, // ¿Y
  nelson: 32.73, // Nelson
  carcel: 34.40, // cárcel
  libre: 36.33, // libre
  eso: 38.00, // eso
  fin: 39.20, // FIN
};

const FONDO = "#24203A";

// Millonario elegante genérico con chistera; `mono` 0..1 dibuja un monóculo
const Millonario: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly mono?: number }> = ({ x, y, s = 1, mono = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={110} fill="#F0C8A0" />
    <rect x={-90} y={-220} width={180} height={150} fill="#1A1A1A" />
    <rect x={-130} y={-80} width={260} height={24} fill="#1A1A1A" />
    <circle cx={-40} cy={0} r={10} fill="#1A1A1A" />
    <circle cx={40} cy={0} r={10} fill="#1A1A1A" />
    <path d="M -70 50 Q -35 30 0 50 Q 35 30 70 50 Q 35 70 0 56 Q -35 70 -70 50 Z" fill="#F0F0F0" />
    <g opacity={mono}>
      <circle cx={40} cy={0} r={36} fill="none" stroke={C.yellow} strokeWidth={6} />
      <path d="M 70 20 Q 90 100 60 160" stroke={C.yellow} strokeWidth={3} fill="none" />
    </g>
  </g>
);

// Recuerdo como pieza de rompecabezas que se rellena
const Pieza: React.FC<{ readonly x: number; readonly y: number; readonly col: string; readonly op?: number }> = ({ x, y, col, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <path d="M 0 0 L 60 0 Q 60 -30 90 -30 Q 120 -30 120 0 L 180 0 L 180 60 Q 210 60 210 90 Q 210 120 180 120 L 180 180 L 0 180 Z" fill={col} stroke="#1A1A2A" strokeWidth={4} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Millonario x={540} y={1120} s={1.4} mono={0.5 + 0.5 * Math.sin(t * 2)} />
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿seguro que lo recuerdas así?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.darth], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. La frase famosa nunca se dijo y el millonario del juego no lleva monóculo + bucle abierto (de dónde sale el nombre)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.darth, T.muchisima], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Tarjeta x={140} y={680} w={800} h={110} op={aparece(t, T.darth)}>
        <Texto x={540} y={754} size={44} color={C.white}>
          «Luke, yo soy tu padre»
        </Texto>
      </Tarjeta>
      <Cruz x={900} y={740} s={44} op={aparece(t, T.darth + 1.6)} />
      <Millonario x={540} y={1180} s={1} mono={1} />
      <Cruz x={720} y={1060} s={44} op={aparece(t, T.darth + 4.4)} />
      <BucleAbierto t={t} d={T.final} hasta={T.muchisima} texto="de dónde sale el nombre: al final" />
    </Lienzo>
  );
};

// C. Muchísima gente comparte los mismos recuerdos falsos; en la película dice «No, yo soy tu padre»
export const Falsos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.muchisima, T.memoria], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.pelicula ? (
          <g>
            {Array.from({ length: 10 }, (_, i) => (
              <Persona key={i} x={140 + (i % 5) * 200} y={i < 5 ? 1000 : 1320} s={0.9} color={["#5A6A9A", "#9A5A6A", "#6A9A5A"][i % 3]} op={aparece(t, T.muchisima + i * 0.08)} />
            ))}
          </g>
        ) : (
          <g>
            <rect x={120} y={820} width={840} height={480} rx={10} fill="#0A0A0A" stroke="#4A4A5A" strokeWidth={10} />
            <Texto x={540} y={1080} size={56} color={C.yellow} op={aparece(t, T.dice)}>
              «No, yo soy tu padre»
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.muchisima)}>
          {t < T.pelicula ? "los mismos recuerdos falsos" : "lo que dice de verdad"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.dice} x={540} y={1060} tam={120} color={C.yellow} />
    </>
  );
};

// D. La memoria no graba: reconstruye y rellena huecos; si un detalle encaja (monóculo en un millonario), lo añade
export const Memoria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.memoria, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.monoculo - 0.4 ? (
          <g>
            <Pieza x={240} y={880} col={C.cyan} op={aparece(t, T.memoria)} />
            <Pieza x={600} y={880} col={C.cyan} op={aparece(t, T.memoria + 0.3)} />
            <Pieza x={240} y={1160} col={C.cyan} op={aparece(t, T.memoria + 0.6)} />
            <Pieza x={600} y={1160} col={C.orange} op={aparece(t, T.reconstruye + 1.4)} />
          </g>
        ) : (
          <Millonario x={540} y={1140} s={1.3} mono={aparece(t, T.anade - 0.3)} />
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.memoria)}>
          {t < T.reconstruye ? "tu memoria no es una grabación" : t < T.monoculo - 0.4 ? "reconstruye y rellena huecos" : "si encaja, el cerebro lo añade"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.anade} x={600} y={1140} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y el nombre? Gente que juraba que Mandela había muerto en la cárcel en los 80; salió libre y fue presidente
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const libre = t >= T.libre;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Persona x={libre ? 540 : 540} y={1260} s={1.6} color="#6A5A4A" op={aparece(t, T.nelson - 0.4)} />
        {!libre && (
          <g opacity={aparece(t, T.carcel - 0.3)}>
            {Array.from({ length: 6 }, (_, i) => (
              <rect key={i} x={340 + i * 80} y={800} width={16} height={500} fill="#8A8A9A" />
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.nelson - 0.4 ? "¿y el nombre?" : !libre ? "«murió en la cárcel»" : "salió libre y fue presidente"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.nelson)}>
          <Texto x={540} y={1446} size={44} color={C.yellow}>
            efecto Mandela
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.libre} x={540} y={1100} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso lo recuerdas así (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
