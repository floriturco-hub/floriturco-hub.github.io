import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/eclipse2027/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Eclipse total del 2-8-2027: hasta 6 min 23 s en Luxor; cruza el sur de España y el norte de África.
export const T = {
  agosto: 2.62, // agosto
  luna: 4.36, // Luna
  noche: 8.00, // noche
  seis: 9.20, // seis
  final: 10.54, // final
  total: 12.95, // total
  este: 15.38, // Este
  tierra: 18.11, // Tierra
  pequeno: 21.09, // pequeño
  nosotros: 23.20, // nosotros
  grande: 24.80, // grande
  sombra: 25.67, // sombra
  ecuador: 26.91, // ecuador
  persigue: 29.82, // persigue
  yd: 30.69, // ¿Y
  espana: 33.16, // España
  africa: 34.33, // África
  luxor: 35.24, // Luxor
  veintitres: 37.56, // veintitrés
  eso: 39.20, // eso
  fin: 41.60, // FIN
};

const CIELO = "#3A6AA8";
const NOCHE = "#0A1028";

// Sol con la Luna delante; `tapa` 0-1, `sol` y `luna` radios
const Eclipse: React.FC<{ readonly t: number; readonly tapa: number; readonly rs?: number; readonly rl?: number; readonly y?: number }> = ({ t, tapa, rs = 150, rl = 155, y = 1000 }) => (
  <g>
    <circle cx={540} cy={y} r={rs + 60 * tapa} fill="#F4F0FF" opacity={tapa * (0.35 + 0.05 * Math.sin(t * 3))} filter="url(#brillo)" />
    <circle cx={540} cy={y} r={rs} fill={C.yellow} filter="url(#brillo)" />
    <circle cx={540 + (1 - tapa) * 340} cy={y} r={rl} fill="#14182A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    <Eclipse t={t} tapa={1} />
    <Texto x={540} y={1340} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el eclipse más largo de tu vida?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.agosto], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color={C.white} />
    </>
  );
};

// B. 2 de agosto de 2027: la Luna tapa al Sol y el día se hace noche más de seis minutos + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tapa = interpolate(t, [T.luna, T.noche], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.agosto, T.total], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={tapa > 0.95 ? NOCHE : CIELO} />
      <Eclipse t={t} tapa={tapa} />
      <Tarjeta x={190} y={600} w={700} h={110} op={aparece(t, T.agosto)}>
        <Texto x={540} y={672} size={44} color={C.yellow}>
          2 de agosto de 2027
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.seis)}>
        <Cifra x={540} y={1340} texto="+6 minutos" sub="de noche en pleno día" color={C.white} />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.total} texto="desde dónde verlo: al final" />
    </Lienzo>
  );
};

// C. Un eclipse total suele durar dos o tres minutos
export const Normal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.total, T.este], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
      <Reloj x={540} y={1000} r={200} frac={interpolate(t, [T.total, T.este], [0, 0.4], clamp)} color={C.cyan} />
      <Texto x={540} y={1330} size={44} color={C.white} op={aparece(t, T.total)}>
        normal: 2 o 3 minutos
      </Texto>
    </Lienzo>
  );
};

// D. Tres razones: la Tierra lejos del Sol (Sol más pequeño); la Luna cerca (más grande)
export const Razones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rs = interpolate(t, [T.tierra, T.pequeno + 0.4], [170, 140], clamp);
  const rl = interpolate(t, [T.nosotros, T.grande + 0.4], [150, 185], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.este, T.sombra], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <circle cx={330} cy={1000} r={rs} fill={C.yellow} filter="url(#brillo)" />
        <circle cx={790} cy={1000} r={rl} fill="#C8C8D0" opacity={aparece(t, T.nosotros)} />
        <Texto x={540} y={650} size={42} color={C.yellow} op={aparece(t, T.este)}>
          3 razones
        </Texto>
        <Texto x={330} y={1260} size={34} color={C.white} op={aparece(t, T.tierra)}>
          Sol: más pequeño
        </Texto>
        <Texto x={330} y={1310} size={28} color={C.cyan} op={aparece(t, T.tierra)}>
          Tierra lejos del Sol
        </Texto>
        <Texto x={790} y={1260} size={34} color={C.white} op={aparece(t, T.nosotros)}>
          Luna: más grande
        </Texto>
        <Texto x={790} y={1310} size={28} color={C.cyan} op={aparece(t, T.nosotros)}>
          Luna cerca de nosotros
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.grande} x={790} y={1000} tam={90} color={C.white} />
    </>
  );
};

// E. La sombra pasa cerca del ecuador, donde la Tierra gira más rápido y casi la persigue
export const Ecuador: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sombra, T.yd], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <circle cx={540} cy={1040} r={330} fill="#2A5AA8" />
        <ellipse cx={540} cy={1040} rx={330} ry={40} fill="none" stroke={C.yellow} strokeWidth={4} strokeDasharray="14 10" opacity={aparece(t, T.ecuador)} />
        <ellipse cx={540 + 200 * Math.sin(t * 0.8)} cy={980} rx={60} ry={30} fill="#0A0A14" opacity={aparece(t, T.sombra) * 0.8} />
        <g opacity={aparece(t, T.persigue)}>
          <path d="M 300 1200 Q 540 1260 780 1200" stroke={C.cyan} strokeWidth={8} fill="none" />
          <path d="M 780 1200 l -30 -16 l 6 30 Z" fill={C.cyan} />
        </g>
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.ecuador)}>
          cerca del ecuador
        </Texto>
        <Texto x={540} y={1450} size={36} color={C.cyan} op={aparece(t, T.persigue)}>
          la Tierra casi persigue la sombra
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.ecuador} x={540} y={1040} r={340} color={C.yellow} />
    </>
  );
};

// F. ¿Y desde dónde? La franja cruza el sur de España y el norte de África; en Luxor, 6 min 23 s
export const Donde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yd, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1E4A7A" />
        <path d="M 60 760 L 380 720 L 420 860 L 200 900 L 80 860 Z" fill="#C8A060" />
        <path d="M 60 1000 L 1100 960 L 1140 1400 L 60 1420 Z" fill="#D8B070" />
        <path d="M 160 820 L 1040 1160" stroke="#0A0A14" strokeWidth={70} opacity={0.6 * aparece(t, T.espana)} strokeLinecap="round" />
        <Texto x={240} y={700} size={32} color={C.white} op={aparece(t, T.espana)}>
          España
        </Texto>
        <Texto x={540} y={1300} size={32} color={C.white} op={aparece(t, T.africa)}>
          norte de África
        </Texto>
        <g opacity={aparece(t, T.luxor)}>
          <circle cx={960} cy={1130} r={16} fill={C.yellow} />
          <Texto x={960} y={1210} size={32} color={C.yellow}>
            Luxor
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yd)}>
          ¿desde dónde?
        </Texto>
        <g opacity={aparece(t, T.veintitres)}>
          <Cifra x={540} y={1460} texto="6 min 23 s" color={C.yellow} />
        </g>
      </Lienzo>
      <Particulas t={t} d={T.veintitres} x={960} y={1130} n={20} color={C.yellow} semilla="luxor" />
    </>
  );
};

// G. Cierre: por eso será el eclipse más largo de tu vida (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
