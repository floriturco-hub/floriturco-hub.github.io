import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/melazaboston/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Gran inundación de melaza (North End, Boston, 15-1-1919): tanque de ~8,7 millones de litros,
// pintado de marrón para ocultar las fugas; ola de hasta ~7,6 m a ~56 km/h; 21 muertos. El frío aumentó la viscosidad.
export const T = {
  diecinueve: 2.84, // diecinueve
  final: 6.25, // final
  ocho: 10.04, // ocho
  goteaba: 13.42, // goteaba
  marron: 15.05, // marrón
  partio: 17.71, // partió
  ola: 18.66, // ola
  cincuenta: 22.11, // cincuenta
  espesa: 26.18, // espesa
  frio: 27.20, // frío
  atrapada: 30.84, // atrapada
  yp: 32.80, // ¿Y
  calor: 35.13, // calor
  huele: 36.51, // huele
  eso: 37.82, // eso
  fin: 39.42, // FIN
};

const MELAZA = "#3A1E0A";
const CIELO = "#B8C8D8";

const Tanque: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string; readonly roto?: number }> = ({ x, y, s = 1, color = "#8A8A90", roto = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -200 0 L -200 -360 Q 0 -420 200 -360 L 200 0 Z`} fill={color} stroke="#4A4A50" strokeWidth={6} />
    {[-300, -200, -100].map((yy) => (
      <line key={yy} x1={-200} y1={yy} x2={200} y2={yy} stroke="#4A4A50" strokeWidth={4} />
    ))}
    {roto > 0 && <path d="M -20 -360 L 30 -240 L -30 -140 L 20 0" stroke="#1A1A1A" strokeWidth={14 * roto} fill="none" />}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <Tanque x={540} y={1300} s={1.2} color="#6A4A2A" />
    <path d={`M -60 ${1400 + 10 * Math.sin(t * 2)} Q 540 ${1340 + 20 * Math.sin(t * 2)} 1140 ${1400 + 10 * Math.sin(t * 2)} L 1140 1520 L -60 1520 Z`} fill={MELAZA} />
    <Texto x={880} y={760} size={120} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo pudo matar la melaza?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.diecinueve], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1919: un tanque gigante reventó en Boston + bucle abierto (qué se nota hoy)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.diecinueve, T.ocho], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={190} y={620} w={700} h={110} op={aparece(t, T.diecinueve)}>
        <Texto x={540} y={694} size={48} color={C.yellow}>
          Boston, 1919
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.ocho} texto="qué se nota allí hoy: al final" />
    </Lienzo>
  );
};

// C. 8 millones de litros; mal construido y goteaba tanto que lo pintaron de marrón para disimularlo
export const Tanqueta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const marron = aparece(t, T.marron);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ocho, T.partio], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1300} width={1200} height={220} fill="#8A8A8A" />
        <Tanque x={540} y={1300} s={1.3} color={marron > 0.5 ? "#6A4A2A" : "#8A8A90"} />
        {Array.from({ length: 5 }, (_, i) => (
          <path key={i} d={`M ${340 + i * 100} ${900 + (i % 2) * 120} q -6 ${40 + 60 * ((t * 0.7 + i * 0.3) % 1)} 0 ${60 + 100 * ((t * 0.7 + i * 0.3) % 1)}`} stroke={MELAZA} strokeWidth={14} strokeLinecap="round" fill="none" opacity={aparece(t, T.goteaba) * (1 - marron * 0.7)} />
        ))}
        <Tarjeta x={190} y={620} w={700} h={110} op={aparece(t, T.ocho)}>
          <Texto x={540} y={694} size={48} color={C.yellow}>
            8 millones de litros
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1440} size={40} color="#1A1A1A" op={aparece(t, T.goteaba)}>
          {t < T.marron ? "mal construido: goteaba" : "lo pintaron de marrón"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.marron} x={540} y={1100} tam={120} color={C.orange} />
    </>
  );
};

// D. Se partió: una ola de varios metros a 50 km/h; con el frío de enero, aún más pegajosa: atrapados como moscas en miel
export const Ola: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sk = sacudida(t, T.partio, 14, 0.8).dx;
  const avance = interpolate(t, [T.ola - 0.3, T.cincuenta + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.partio, T.yp], [1, 1.05])}>
        <g transform={`translate(${sk} 0)`}>
          <rect x={-60} y={560} width={1200} height={960} fill={t < T.espesa ? CIELO : "#C8D8E8"} />
          {t < T.espesa ? (
            <g>
              {[700, 860, 1000].map((x) => (
                <rect key={x} x={x} y={900} width={130} height={500} fill="#A86A4A" stroke="#5A3A2A" strokeWidth={6} />
              ))}
              <Tanque x={180} y={1400} s={0.8} color="#6A4A2A" roto={aparece(t, T.partio)} />
              <path d={`M -60 1520 L -60 ${1400 - 400 * avance} Q ${200 + 800 * avance} ${1200 - 300 * avance} ${300 + 900 * avance} 1520 Z`} fill={MELAZA} opacity={aparece(t, T.ola - 0.3)} />
              <Tarjeta x={560} y={680} w={420} h={110} op={aparece(t, T.cincuenta)}>
                <Texto x={770} y={754} size={52} color={C.orange}>
                  50 km/h
                </Texto>
              </Tarjeta>
            </g>
          ) : (
            <g>
              <rect x={-60} y={1100} width={1200} height={420} fill={MELAZA} />
              {[300, 540, 780].map((x, i) => (
                <g key={x} opacity={aparece(t, T.atrapada - 0.2)}>
                  <Persona x={x} y={1240 + 10 * Math.sin(t * 2 + i)} s={1.1} color="#5A6A8A" />
                </g>
              ))}
              <rect x={-60} y={1260} width={1200} height={260} fill={MELAZA} />
              {Array.from({ length: 6 }, (_, i) => (
                <path key={i} d={`M ${100 + i * 180} 900 l 20 30 l -40 0 Z`} fill="#E8F0F8" opacity={aparece(t, T.frio)} transform={`translate(0 ${(t * 60 + i * 50) % 200})`} />
              ))}
            </g>
          )}
          <Texto x={540} y={650} size={44} color="#1A1A1A" op={aparece(t, T.partio)}>
            {t < T.ola ? "se partió en enero" : t < T.espesa ? "una ola de melaza" : t < T.frio ? "la melaza es espesa" : t < T.atrapada ? "con frío, más pegajosa" : "atrapados como moscas"}
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.partio} x={180} y={1200} tam={140} color={C.orange} />
    </>
  );
};

// E. ¿Y hoy? Los vecinos dicen que en días de calor el barrio aún huele a melaza
export const Hoy: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#F0D8A0" />
        <circle cx={880} cy={760} r={80} fill={C.yellow} opacity={aparece(t, T.calor)} />
        {[100, 360, 620].map((x, i) => (
          <rect key={x} x={x} y={900} width={220} height={500} fill={i % 2 ? "#A86A4A" : "#B87A5A"} stroke="#5A3A2A" strokeWidth={6} />
        ))}
        <rect x={-60} y={1400} width={1200} height={120} fill="#8A8A8A" />
        {Array.from({ length: 4 }, (_, i) => (
          <path key={i} d={`M ${200 + i * 200} ${1380 - ((t * 80 + i * 60) % 300)} q 30 -40 0 -80 q -30 -40 0 -80`} stroke="#7A4A1A" strokeWidth={10} fill="none" opacity={aparece(t, T.huele) * 0.8} />
        ))}
        <Texto x={540} y={650} size={44} color="#2A1A0A" op={aparece(t, T.yp)}>
          {t < T.calor ? "¿y hoy?" : t < T.huele ? "en los días de calor..." : "¡aún huele a melaza!"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.huele} x={540} y={1200} r={300} color={C.orange} />
    </>
  );
};

// F. Cierre: por eso pudo matar la melaza (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
