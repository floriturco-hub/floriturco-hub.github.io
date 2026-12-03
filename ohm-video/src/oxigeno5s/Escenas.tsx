import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Persona, Reloj, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/oxigeno5s/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Experimento mental: el O₂ es ~21 % del aire (la presión caería a ~0,79 atm), sin él no hay
// combustión ni ozono (O₃). En la corteza terrestre el oxígeno es ~46 % en masa; el agua (H₂O) se disociaría.
export const T = {
  esfuma: 3.64, // esfuma
  final: 5.89, // final
  oidos: 10.76, // oídos
  quinta: 12.58, // quinta
  golpe: 14.98, // golpe
  fuegos: 16.07, // fuegos
  apagarian: 17.89, // apagarían
  ozono: 19.78, // ozono
  ultravioleta: 22.04, // ultravioleta
  bien: 25.31, // bien
  respirar: 27.49, // respirar
  yp: 28.36, // ¿Y
  corteza: 31.93, // corteza
  agua: 34.04, // agua
  existir: 35.05, // existir
  eso: 35.85, // eso
  fin: 38.26, // FIN
};

const CIELO = "#5AA8E8";
const O2 = "#E85A5A";

// Cielo con moléculas de aire: `o2` 0..1 cuánto oxígeno queda
const Aire: React.FC<{ readonly t: number; readonly o2: number; readonly cielo?: string }> = ({ t, o2, cielo = CIELO }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={cielo} />
    {Array.from({ length: 30 }, (_, i) => {
      const esO = i % 5 === 0;
      const x = (i * 157 + t * 30 * (i % 3 ? 1 : -1)) % 1160;
      const y = 600 + ((i * 89) % 860);
      return (
        <g key={i} opacity={esO ? o2 : 0.85}>
          <circle cx={x} cy={y} r={14} fill={esO ? O2 : "#3A6AD8"} />
          <circle cx={x + 22} cy={y} r={14} fill={esO ? O2 : "#3A6AD8"} />
        </g>
      );
    })}
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Aire t={t} o2={0.5 + 0.5 * Math.cos(t * 2)} />
    <circle cx={540} cy={1080} r={200} fill="#2A6AD8" />
    <path d="M 440 980 q 60 -40 100 10 q 40 50 -20 90 q -60 20 -80 -40 Z M 600 1120 q 40 -20 60 20 q 10 40 -40 50 Z" fill="#3AA84A" />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿y si el oxígeno desapareciera?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.esfuma], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. El oxígeno del aire se esfuma cinco segundos + bucle abierto (si se fuera todo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.esfuma, T.oidos], [1, 1.05])}>
      <Aire t={t} o2={1 - aparece(t, T.esfuma)} />
      <Reloj x={540} y={1080} r={130} frac={interpolate(t, [T.esfuma, T.esfuma + 2], [0, 1], clamp)} color={C.yellow} op={aparece(t, T.esfuma)} />
      <Texto x={540} y={1290} size={60} color={C.white} op={aparece(t, T.esfuma)}>
        5 s
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.oidos} texto="si se fuera TODO: al final" />
    </Lienzo>
  );
};

// C. Oídos: el oxígeno es una quinta parte del aire, la presión cae de golpe; fuegos y motores se apagan
export const Presion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sk = sacudida(t, T.golpe, 16, 0.5);
  const sinFuego = t > T.apagarian;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.oidos, T.ozono], [1, 1.05])}>
        <Aire t={t} o2={0} />
        {t < T.fuegos ? (
          <g transform={`translate(${sk.dx} ${sk.dy})`}>
            <Persona x={540} y={1180} s={1.6} color="#F0D8B8" />
            {[-1, 1].map((d) => (
              <path key={d} d={`M ${540 + d * 90} 960 q ${d * 40} 20 0 40`} stroke={C.yellow} strokeWidth={8} fill="none" opacity={aparece(t, T.golpe)} />
            ))}
            <g opacity={aparece(t, T.quinta)}>
              <circle cx={880} cy={820} r={90} fill="#3A6AD8" />
              <path d="M 880 820 L 880 730 A 90 90 0 0 1 965 790 Z" fill={O2} />
              <Texto x={880} y={960} size={36} color={C.white}>
                1/5 del aire
              </Texto>
            </g>
          </g>
        ) : (
          <g>
            <rect x={300} y={1180} width={120} height={160} fill="#6A4A2A" />
            <path d="M 360 1180 q -50 -80 0 -170 q 50 90 0 170 Z" fill={C.orange} opacity={sinFuego ? 0 : 1} />
            <path d={`M 360 ${sinFuego ? 1150 - ((t * 60) % 100) : 1180} q 20 -40 0 -80`} stroke="#8A8A9A" strokeWidth={8} fill="none" opacity={sinFuego ? 0.7 : 0} />
            <rect x={600} y={1200} width={300} height={120} rx={30} fill="#D84A3A" />
            <circle cx={660} cy={1330} r={30} fill="#2A2A32" />
            <circle cx={840} cy={1330} r={30} fill="#2A2A32" />
            <path d={`M 600 1260 q -60 ${sinFuego ? 0 : -20} -100 0`} stroke="#8A8A9A" strokeWidth={14} fill="none" opacity={sinFuego ? 0 : 0.6} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.oidos)}>
          {t < T.fuegos ? "la presión cae de golpe" : sinFuego ? "todo se apaga" : "fuegos y motores..."}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.apagarian} x={360} y={1100} tam={110} color={C.white} />
    </>
  );
};

// D. Sin ozono, la luz ultravioleta llega sin filtro; pero tú estarías bien: aguantas cinco segundos sin respirar
export const Ozono: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const capa = 1 - aparece(t, T.ozono + 0.6);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ozono, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0E1428" />
        <circle cx={900} cy={700} r={80} fill={C.yellow} />
        <path d="M -60 900 Q 540 820 1140 900" stroke="#7AC8FF" strokeWidth={30} fill="none" opacity={capa} />
        {t > T.ultravioleta &&
          Array.from({ length: 5 }, (_, i) => {
            const p = ((t - T.ultravioleta) * 0.8 + i / 5) % 1;
            return <path key={i} d={`M ${860 - i * 60 - p * 300} ${760 + p * 600} l -20 30 l 16 4 l -20 30`} stroke={C.purple} strokeWidth={6} fill="none" opacity={1 - p * 0.6} />;
          })}
        <rect x={-60} y={1360} width={1200} height={160} fill="#3A6A3A" />
        <g opacity={aparece(t, T.bien - 0.4)}>
          <Persona x={300} y={1300} s={1.3} color="#F0D8B8" />
          <Visto x={460} y={1100} s={60} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.ozono)}>
          {t < T.bien - 0.4 ? "el ozono también es oxígeno" : "pero tú estarías bien"}
        </Texto>
        <Tarjeta x={540} y={1180} w={500} h={90} op={aparece(t, T.respirar - 0.6)}>
          <Texto x={790} y={1240} size={36} color={C.cyan}>
            5 s sin respirar: fácil
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.ultravioleta} x={700} y={900} tam={110} color={C.purple} />
    </>
  );
};

// E. ¿Y si desapareciera todo? Casi la mitad del peso de la corteza es oxígeno, y el agua dejaría de existir
export const Todo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sk = sacudida(t, T.corteza, 18, 0.6);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0E1428" />
        <g transform={`translate(${sk.dx} ${sk.dy})`}>
          <circle cx={540} cy={1100} r={260} fill="#8A6A4A" />
          <path d="M 540 840 A 260 260 0 0 1 760 1240 L 540 1100 Z" fill={O2} opacity={aparece(t, T.corteza)} />
          <circle cx={540} cy={1100} r={260} fill="none" stroke={t < T.agua ? "#2A6AD8" : "#4A4A52"} strokeWidth={20} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y si se fuera todo?
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.corteza + 0.4)}>
          <Texto x={540} y={1466} size={40} color={t < T.agua ? O2 : C.cyan}>
            {t < T.agua ? "~46 % del peso de la corteza" : "sin agua: H₂O sin O"}
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.existir} x={540} y={1100} r={320} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso nadie quiere que el oxígeno desaparezca (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
