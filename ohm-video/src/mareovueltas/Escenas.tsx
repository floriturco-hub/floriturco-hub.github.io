import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Emoji, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mareovueltas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Canales semicirculares: la endolinfa desvía la cúpula; al girar sostenido se iguala con el canal
// y al frenar sigue por inercia (sensación de giro opuesto). Bailarines: «spotting» y adaptación cortical (Imperial College, 2013).
export const T = {
  vueltas: 2.18, // vueltas
  final: 5.89, // final
  oido: 9.49, // oído
  tubitos: 10.54, // tubitos
  cabeza: 13.24, // cabeza
  pelitos: 15.64, // pelitos
  rato: 18.25, // rato
  pararte: 20.95, // pararte
  inercia: 22.40, // inercia
  ojos: 27.42, // ojos
  choque: 29.45, // choque
  yp: 30.91, // ¿Y
  vista: 32.55, // vista
  practica: 36.44, // práctica
  eso: 39.27, // eso
  fin: 40.73, // FIN
};

const FONDO = "#22203A";

// Canal semicircular con líquido; `fase` = ángulo del líquido (rad), `pelos` = inclinación de la cúpula
const Canal: React.FC<{ readonly x: number; readonly y: number; readonly fase: number; readonly pelos: number; readonly s?: number }> = ({ x, y, fase, pelos, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={230} fill="none" stroke="#E8C8B0" strokeWidth={70} />
    <circle cx={0} cy={0} r={230} fill="none" stroke={C.cyan} strokeWidth={46} opacity={0.5} />
    {Array.from({ length: 8 }, (_, i) => {
      const a = fase + (i / 8) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * 230} cy={Math.sin(a) * 230} r={10} fill={C.white} opacity={0.9} />;
    })}
    <g transform={`translate(230 0) rotate(${pelos * 30})`}>
      {[-16, 0, 16].map((d) => (
        <line key={d} x1={-36} y1={d} x2={36} y2={d} stroke={C.yellow} strokeWidth={6} />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform={`rotate(${t * 40} 540 1040)`}>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M 540 1040 m ${Math.cos((i * Math.PI) / 2) * 300} ${Math.sin((i * Math.PI) / 2) * 300} a 300 300 0 0 1 ${-Math.sin((i * Math.PI) / 2) * 120} ${Math.cos((i * Math.PI) / 2) * 120}`} stroke={C.purple} strokeWidth={14} fill="none" opacity={0.6} />
      ))}
    </g>
    <Emoji x={540} y={1040} s={260}>
      😵‍💫
    </Emoji>
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué te mareas al girar?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.vueltas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Das vueltas, te detienes y el mundo sigue girando + bucle abierto (truco de las bailarinas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const giroPersona = t < T.vueltas + 0.8 ? Math.sin(t * 8) : 0;
  const giroMundo = t > T.vueltas + 0.8 ? (t - T.vueltas - 0.8) * 25 : 0;
  return (
    <Lienzo zoom={interpolate(t, [T.vueltas, T.oido], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <g transform={`rotate(${giroMundo} 540 1040)`}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={540 + Math.cos(i) * 360 - 40} y={1040 + Math.sin(i) * 360 - 60} width={80} height={120} rx={10} fill="#4A4A6A" />
        ))}
      </g>
      <g transform={`translate(${30 * giroPersona} 0)`}>
        <Persona x={540} y={1240} s={2} color="#6A5AB0" />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.oido} texto="el truco de las bailarinas: al final" />
    </Lienzo>
  );
};

// C. En el oído, tres tubitos curvos con líquido: al girar la cabeza el líquido empuja pelitos que avisan al cerebro
export const Oido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mov = t > T.cabeza ? Math.sin((t - T.cabeza) * 2) * 0.6 : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.oido, T.rato], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.tubitos ? (
          <Emoji x={540} y={1060} s={300} op={aparece(t, T.oido)}>
            👂
          </Emoji>
        ) : (
          <g>
            <Canal x={540} y={1060} fase={mov} pelos={t > T.pelitos ? mov * 1.5 : 0} s={1.1} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.oido)}>
          {t < T.tubitos ? "dentro de tu oído..." : t < T.cabeza ? "tres tubitos con líquido" : t < T.pelitos ? "al girar, el líquido se mueve" : "empuja pelitos que avisan"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.pelitos} x={793} y={1060} r={200} color={C.yellow} />
    </>
  );
};

// D. Giras mucho: el líquido gira contigo. Al pararte sigue por inercia; oído dice gira, ojos dicen quieto -> mareo
export const Inercia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vel = t < T.pararte ? 3 : interpolate(t, [T.pararte, T.ojos], [3, 0.8], clamp);
  const fase = (t - T.rato) * vel;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rato, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.ojos ? (
          <g>
            <g transform={`rotate(${t < T.pararte ? (t - T.rato) * 170 : (T.pararte - T.rato) * 170} 540 1060)`}>
              <Canal x={540} y={1060} fase={t < T.pararte ? 0 : fase} pelos={t < T.pararte ? 0 : 1} s={1.1} />
            </g>
            <Texto x={540} y={1440} size={40} color={C.cyan} op={aparece(t, T.inercia)}>
              como el agua de un vaso
            </Texto>
          </g>
        ) : (
          <g>
            <Emoji x={320} y={1040} s={220}>
              👂
            </Emoji>
            <Emoji x={760} y={1040} s={220}>
              👀
            </Emoji>
            <Texto x={320} y={1250} size={38} color={C.orange}>
              «¡giras!»
            </Texto>
            <Texto x={760} y={1250} size={38} color={C.cyan} op={aparece(t, T.ojos)}>
              «quieto»
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.rato)}>
          {t < T.pararte ? "el líquido gira contigo" : t < T.ojos ? "al pararte, sigue por inercia" : t < T.choque ? "oído contra ojos" : "ese choque es el mareo"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.choque} x={540} y={1040} tam={140} color={C.red} />
    </>
  );
};

// E. ¿Y las bailarinas? Fijan la vista en un punto y giran la cabeza de golpe; con práctica el cerebro ignora la señal
export const Bailarinas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <circle cx={900} cy={860} r={30} fill={C.yellow} opacity={aparece(t, T.vista)} />
        <line x1={420} y1={900} x2={880} y2={862} stroke={C.yellow} strokeWidth={4} strokeDasharray="14 10" opacity={aparece(t, T.vista)} />
        <Emoji x={420} y={1080} s={300}>
          🩰
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.vista ? "¿y las bailarinas?" : t < T.practica ? "fijan la vista en un punto" : "su cerebro aprende a ignorarlo"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.practica)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            años de práctica
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.vista} x={900} y={860} r={180} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso te mareas al girar (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
