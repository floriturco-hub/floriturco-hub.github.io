import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ochovasos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Food and Nutrition Board (EE. UU., 1945): ~2,5 L/día, «la mayor parte de esta cantidad está
// contenida en los alimentos preparados». No hay evidencia para «8 vasos» (Valtin, 2002). La sed regula bien en personas sanas.
export const T = {
  dicho: 2.64, // dicho
  final: 6.18, // final
  estudio: 8.91, // estudio
  comida: 13.53, // comida
  cafe: 17.02, // café
  ademas: 18.47, // Además
  sed: 22.11, // sed
  orina: 23.02, // orina
  yp: 25.62, // ¿Y
  informe: 28.44, // informe
  litros: 30.91, // litros
  venia: 33.89, // venía
  olvido: 35.78, // olvidó
  eso: 36.58, // eso
  fin: 38.69, // FIN
};

const FONDO = "#1E2A3A";

// Vaso de agua; `nivel` 0..1
const Vaso: React.FC<{ readonly x: number; readonly y: number; readonly nivel?: number; readonly s?: number; readonly op?: number }> = ({ x, y, nivel = 0.8, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d={`M -40 ${-100 + 200 * (1 - nivel)} L 40 ${-100 + 200 * (1 - nivel)} L 32 100 L -32 100 Z`} fill={C.cyan} opacity={0.6} />
    <path d="M -50 -110 L 50 -110 L 38 100 L -38 100 Z" fill="none" stroke={C.white} strokeWidth={6} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    {Array.from({ length: 8 }, (_, i) => (
      <Vaso key={i} x={180 + (i % 4) * 240} y={i < 4 ? 900 : 1220} nivel={0.6 + 0.3 * Math.sin(t * 2 + i)} s={1.1} />
    ))}
    <Texto x={540} y={1450} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿de verdad necesitas ocho vasos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dicho], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Te lo han dicho mil veces + bucle abierto (de dónde salió la cifra)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dicho, T.estudio], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      {Array.from({ length: 8 }, (_, i) => (
        <Vaso key={i} x={180 + (i % 4) * 240} y={i < 4 ? 900 : 1220} s={1.1} op={aparece(t, T.dicho + i * 0.25)} />
      ))}
      <Tarjeta x={290} y={1360} w={500} h={100} op={aparece(t, T.dicho + 2)}>
        <Texto x={540} y={1426} size={46} color={C.yellow}>
          8 vasos al día
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.estudio} texto="de dónde salió la cifra: al final" />
    </Lienzo>
  );
};

// C. Ningún estudio la respalda; gran parte del agua sale de la comida: fruta, verdura, sopa, y el café y el té cuentan
export const Comida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const items: readonly [string, number][] = [
    ["🍉", T.comida + 0.6],
    ["🥦", T.comida + 1.4],
    ["🍲", T.comida + 2.2],
    ["☕", T.cafe],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estudio, T.sed], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.comida ? (
          <g>
            <rect x={300} y={820} width={480} height={520} rx={20} fill="#E8E0C8" opacity={aparece(t, T.estudio)} />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={360} y1={900 + i * 80} x2={720} y2={900 + i * 80} stroke="#A89A7A" strokeWidth={10} opacity={aparece(t, T.estudio)} />
            ))}
            <Cruz x={540} y={1080} s={180} op={aparece(t, T.estudio + 0.5)} />
          </g>
        ) : (
          <g>
            {items.map(([e, d], i) => (
              <Emoji key={e} x={i % 2 ? 760 : 320} y={i < 2 ? 920 : 1220} s={190} op={aparece(t, d)}>
                {e}
              </Emoji>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.estudio)}>
          {t < T.comida ? "ningún estudio la respalda" : t < T.cafe ? "mucha agua viene de la comida" : "el café y el té también cuentan"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.comida} x={540} y={1060} tam={130} color={C.cyan} />
    </>
  );
};

// D. Tienes un sistema muy preciso: la sed. Orina amarillo claro = vas bien
export const Sed: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ademas, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.orina ? (
          <Emoji x={540} y={1060} s={280} op={aparece(t, T.ademas + 0.5)}>
            🥵
          </Emoji>
        ) : (
          <g>
            {["#F8F0B0", "#F0D860", "#D8A030"].map((c, i) => (
              <g key={c}>
                <rect x={220 + i * 240} y={900} width={160} height={320} rx={30} fill={c} opacity={aparece(t, T.orina + i * 0.2)} />
                {i === 0 && <circle cx={300} cy={1300} r={40} fill="none" stroke={C.yellow} strokeWidth={8} opacity={aparece(t, T.orina + 1)} />}
              </g>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.ademas)}>
          {t < T.sed ? "un sistema muy preciso..." : t < T.orina ? "la sed" : "amarillo claro: vas bien"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.sed} x={540} y={1060} r={300} color={C.orange} />
    </>
  );
};

// E. ¿Y la cifra? Informe de EE. UU. (1945): ~2,5 L/día, pero la mayor parte ya venía en la comida. Esa parte se olvidó
export const Cifra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.informe)}>
          <rect x={260} y={800} width={560} height={560} rx={16} fill="#E8E0C8" />
          <Texto x={540} y={880} size={40} color="#3A2A1A">
            1945
          </Texto>
          <Texto x={540} y={1000} size={64} color="#1A3A6A" op={aparece(t, T.litros)}>
            2,5 litros
          </Texto>
          <rect x={320} y={1090} width={440} height={110} fill="#C8B890" opacity={aparece(t, T.venia)} />
          <Texto x={540} y={1150} size={30} color="#3A2A1A" op={aparece(t, T.venia)}>
            ...la mayor parte, en la comida
          </Texto>
          <rect x={300} y={1080} width={480} height={130} fill="#E8E0C8" opacity={interpolate(t, [T.olvido, T.olvido + 0.4], [0, 1], clamp)} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.informe ? "¿y la cifra?" : t < T.olvido ? "un informe de Estados Unidos" : "esa parte se olvidó"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.venia} x={540} y={1150} tam={120} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso no necesitas ocho vasos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
