import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/jeanbolsillo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). «Watch pocket» de los jeans (finales s. XIX) para relojes de bolsillo; remaches de cobre
// del sastre Jacob Davis, patentados con Levi Strauss en 1873 (patente US 139.121).
export const T = {
  jeans: 2.76, // jeans
  final: 6.54, // final
  relojes: 11.13, // relojes
  siglo: 13.24, // siglo
  vaqueros: 14.40, // vaqueros
  cadena: 16.87, // cadena
  pulsera: 19.49, // pulsera
  quedo: 21.86, // quedó
  monedas: 23.13, // monedas
  yp: 25.75, // ¿Y
  remaches: 27.71, // remaches
  rompian: 29.60, // rompían
  sastre: 32.55, // sastre
  esquinas: 34.47, // esquinas
  patentaron: 35.49, // patentaron
  eso: 38.26, // eso
  fin: 39.85, // FIN
};

const DENIM = "#2A4A7A";
const COSTURA = "#E8A83A";
const COBRE = "#C87A3A";

// Bolsillo delantero de jean con el bolsillito; `remaches` muestra los botoncitos
const Bolsillo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly remaches?: number; readonly brillo?: number }> = ({ x, y, s = 1, remaches = 1, brillo = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-260} width={600} height={560} fill={DENIM} />
    <path d="M -300 -120 Q -60 -100 20 -260" stroke={COSTURA} strokeWidth={5} fill="none" strokeDasharray="14 8" />
    <path d="M -300 -150 Q -80 -130 -10 -260" stroke="#1A2A4A" strokeWidth={8} fill="none" />
    <path d="M -230 -160 L -60 -190 L -50 -40 L -220 -20 Z" fill="#3A5A8A" stroke={brillo > 0 ? C.yellow : COSTURA} strokeWidth={brillo > 0 ? 8 : 4} strokeDasharray={brillo > 0 ? "0" : "10 6"} />
    {[[-300, -130], [6, -250]].map(([cx, cy]) => (
      <g key={cx} opacity={remaches}>
        <circle cx={cx + 14} cy={cy} r={14} fill={COBRE} />
        <circle cx={cx + 14} cy={cy} r={6} fill="#E8B87A" />
      </g>
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={DENIM} />
    <Bolsillo x={540} y={1080} s={1.4} brillo={q} />
    <rect x={-60} y={560} width={1200} height={960} fill="#FFFFFF" opacity={0.03 + 0.02 * Math.sin(t * 2)} />
    <Texto x={820} y={720} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿para qué sirve este bolsillito?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.jeans], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Casi todos los jeans tienen un bolsillo diminuto dentro del derecho + bucle abierto (los botoncitos de metal)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.jeans, T.relojes], [1, 1.05])}>
      <Inicio t={t} q={aparece(t, T.jeans + 0.8)} />
      <BucleAbierto t={t} d={T.final} hasta={T.relojes} texto="los botoncitos de metal: al final" />
    </Lienzo>
  );
};

// C. Nació para relojes de bolsillo: vaqueros y mineros del siglo XIX los llevaban con cadena; luego llegó el de pulsera
export const Reloj1: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.relojes, T.relojes + 0.8], [700, 980], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.relojes, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t < T.pulsera ? "#D8C8A0" : DENIM} />
        {t < T.pulsera ? (
          <g>
            <Bolsillo x={540} y={1160} s={1.1} remaches={0} />
            <path d={`M 860 760 Q 760 ${baja - 120} 400 ${baja - 20}`} stroke="#E8C85A" strokeWidth={6} fill="none" strokeDasharray="12 6" opacity={aparece(t, T.cadena)} />
            <Reloj x={400} y={baja} r={70} frac={(t * 0.5) % 1} color={C.yellow} op={aparece(t, T.relojes)} />
            <Tarjeta x={290} y={1400} w={500} h={100} op={aparece(t, T.siglo)}>
              <Texto x={540} y={1466} size={44} color={C.yellow}>
                siglo XIX
              </Texto>
            </Tarjeta>
          </g>
        ) : (
          <g>
            <Bolsillo x={540} y={1160} s={1.1} remaches={0} brillo={1} />
            {["monedas", "llaves", "pastillas"].map((w, i) => (
              <Texto key={w} x={260 + i * 280} y={1460} size={38} color={C.cyan} op={aparece(t, T.monedas + i * 0.6)}>
                {w}
              </Texto>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={t < T.pulsera ? "#3A2A1A" : C.white} op={aparece(t, T.relojes)}>
          {t < T.vaqueros ? "para el reloj de bolsillo" : t < T.pulsera ? "vaqueros y mineros" : t < T.quedo ? "llegó el reloj de pulsera..." : "...pero el bolsillo se quedó"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.quedo} x={460} y={1050} tam={100} color={C.yellow} />
    </>
  );
};

// E. ¿Y los botoncitos? Remaches de cobre: los mineros rompían los bolsillos y un sastre los reforzó; patente de 1873
export const Remaches: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const roto = t > T.rompian && t < T.sastre;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={DENIM} />
        <Bolsillo x={540} y={1100} s={1.2} remaches={aparece(t, T.remaches) * (roto ? 0 : 1)} />
        {roto && <path d="M 172 940 l 30 20 l -20 30 l 30 20" stroke="#E8E0D0" strokeWidth={8} fill="none" />}
        {t > T.esquinas && <circle cx={540 + 6 * 1.2 + 14 * 1.2} cy={1100 - 250 * 1.2} r={34} fill="none" stroke={C.yellow} strokeWidth={6} />}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.remaches ? "¿y los botoncitos?" : t < T.rompian ? "remaches de cobre" : t < T.sastre ? "los bolsillos se rompían" : "un sastre los reforzó"}
        </Texto>
        <Tarjeta x={340} y={1420} w={400} h={90} op={aparece(t, T.patentaron)}>
          <Texto x={540} y={1480} size={46} color={COBRE}>
            1873
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.sastre} x={540} y={1000} r={320} color={COBRE} />
    </>
  );
};

// F. Cierre: por eso existe este bolsillito (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
