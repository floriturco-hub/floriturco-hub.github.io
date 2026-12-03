import { interpolate } from "remotion";
import { Destello, Onda, Rayos } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lunasangre/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Luna roja en eclipse total: dispersión de Rayleigh + refracción atmosférica
// (la Luna la ilumina la luz de todos los amaneceres y atardeceres).
export const T = {
  eclipse: 2.47, // eclipse
  rojiza: 5.60, // rojiza
  final: 7.56, // final
  luz: 8.84, // luz
  tierra: 10.84, // Tierra
  tapa: 13.74, // tapa
  atmosfera: 16.00, // atmósfera
  bordes: 18.69, // bordes
  azul: 20.58, // azul
  cielo: 22.33, // cielo
  roja: 24.87, // roja
  ademas: 25.60, // Además
  lente: 28.47, // lente
  sombra: 30.04, // sombra
  yp: 31.71, // ¿Y
  amaneceres: 35.96, // amaneceres
  eso: 38.69, // eso
  fin: 40.36, // FIN
};

const NOCHE = "#070A1A";
const ROJA = "#C2452A";

const Luna: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly rojo: number }> = ({ x, y, r, rojo }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#D8D8E0" />
    <circle cx={x} cy={y} r={r} fill={ROJA} opacity={rojo} />
    <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#000" opacity={0.12} />
    <circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.12} fill="#000" opacity={0.12} />
  </g>
);

const Tierra: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly aire?: number }> = ({ x, y, r, aire = 0 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.12} fill="#5AB0FF" opacity={aire * 0.5} />
    <circle cx={x} cy={y} r={r} fill="#2A5AA8" />
    <path d={`M ${x - r * 0.5} ${y - r * 0.4} q ${r * 0.5} ${-r * 0.2} ${r * 0.7} ${r * 0.2} q 0 ${r * 0.5} ${-r * 0.5} ${r * 0.6} Z`} fill="#4A8A4A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    <Luna x={540} y={1020} r={260 + 6 * Math.sin(t * 2)} rojo={1} />
    <Texto x={540} y={1060} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la Luna se pone roja?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.eclipse], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROJA} />
    </>
  );
};

// B. En un eclipse total no desaparece: se vuelve rojiza como el cobre + bucle abierto (de dónde sale esa luz)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eclipse, T.tierra], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
      <Luna x={540} y={1020} r={240} rojo={interpolate(t, [T.eclipse, T.rojiza + 0.5], [0, 1], clamp)} />
      <Texto x={540} y={1400} size={40} color={C.white} op={aparece(t, T.rojiza)}>
        rojiza, como el cobre
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.tierra} texto="de dónde sale esa luz: al final" />
    </Lienzo>
  );
};

// C. La Tierra se pone entre el Sol y la Luna y le tapa la luz directa
export const Sombra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tierra, T.atmosfera], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <circle cx={60} cy={1020} r={130} fill="#FFD84A" />
        <Rayos x={60} y={1020} t={t} n={10} largo={60} color="#FFD84A" id="sol" />
        <Tierra x={540} y={1020} r={110} />
        <path d="M 540 910 L 1100 960 L 1100 1080 L 540 1130 Z" fill="#000" opacity={aparece(t, T.tapa) * 0.7} />
        <Luna x={940} y={1020} r={50} rojo={0} />
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.tierra)}>
          Sol · Tierra · Luna
        </Texto>
        <Texto x={760} y={1300} size={38} color={C.yellow} op={aparece(t, T.tapa)}>
          sin luz directa
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La atmósfera: el aire desvía el azul (por eso el cielo es azul) y deja pasar el rojo
export const Filtro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.atmosfera, T.ademas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <Tierra x={540} y={1100} r={250} aire={aparece(t, T.atmosfera)} />
        <g opacity={aparece(t, T.bordes)}>
          <line x1={-60} y1={820} x2={360} y2={820} stroke={C.white} strokeWidth={10} />
          <line x1={360} y1={820} x2={1140} y2={820} stroke={ROJA} strokeWidth={10} opacity={aparece(t, T.roja)} />
        </g>
        <g opacity={aparece(t, T.azul)}>
          {[0, 1, 2, 3].map((i) => (
            <Flecha key={i} x1={360} y1={820} x2={360 + 160 * Math.cos(-2.4 + i * 0.5)} y2={820 + 160 * Math.sin(-2.4 + i * 0.5)} color="#5AA0FF" grosor={5} />
          ))}
        </g>
        <Texto x={540} y={650} size={40} color="#5AA0FF" op={aparece(t, T.cielo)}>
          por eso el cielo es azul
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.roja)}>
          <Texto x={540} y={1446} size={42} color={ROJA}>
            pasa sobre todo la roja
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.bordes} x={360} y={820} tam={60} color={C.white} />
    </>
  );
};

// E. La atmósfera dobla esa luz roja como una lente y la mete en la sombra, hasta la Luna
export const Lente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.lente, T.sombra + 0.6], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.ademas, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
      <Tierra x={380} y={1020} r={150} aire={1} />
      <path d="M 380 870 L 1100 960 L 1100 1080 L 380 1170 Z" fill="#000" opacity={0.6} />
      <path d={`M -60 862 L 380 862 Q 600 ${862 + 90 * k} ${380 + 520 * k} ${862 + 158 * k}`} fill="none" stroke={ROJA} strokeWidth={8} />
      <path d={`M -60 1178 L 380 1178 Q 600 ${1178 - 90 * k} ${380 + 520 * k} ${1178 - 158 * k}`} fill="none" stroke={ROJA} strokeWidth={8} />
      <Luna x={900} y={1020} r={60} rojo={k} />
      <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.lente)}>
        el aire la dobla como una lente
      </Texto>
    </Lienzo>
  );
};

// F. ¿Y de dónde sale? De todos los amaneceres y atardeceres de la Tierra a la vez
export const Amaneceres: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <circle cx={540} cy={1050} r={250} fill="none" stroke="#FF8A3A" strokeWidth={28} opacity={aparece(t, T.amaneceres) * (0.8 + 0.2 * Math.sin(t * 4))} />
        <Tierra x={540} y={1050} r={230} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿de dónde sale?
        </Texto>
        <Tarjeta x={140} y={1360} w={800} h={110} op={aparece(t, T.amaneceres)}>
          <Texto x={540} y={1430} size={40} color="#FF8A3A">
            todos los amaneceres a la vez
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.amaneceres} x={540} y={1050} r={330} color="#FF8A3A" />
    </>
  );
};

// G. Cierre: por eso la Luna se pone roja (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
