import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/saharaverde/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Periodo húmedo africano (~11.000-5.000 años); precesión orbital (~20.000 años) y monzón.
export const T = {
  sahara: 0.22, // Sahara
  desierto: 2.36, // desierto
  ocho: 5.38, // ocho
  lagos: 6.47, // lagos
  pastizales: 7.71, // pastizales
  final: 9.02, // final
  pruebas: 11.24, // pruebas
  huesos: 12.87, // huesos
  cocodrilos: 14.04, // cocodrilos
  pinturas: 14.91, // pinturas
  jirafas: 16.51, // jirafas
  nadando: 18.69, // nadando
  orbita: 20.66, // órbita
  trompo: 23.64, // trompo
  sol: 27.93, // sol
  africa: 28.98, // África
  lluvia: 31.89, // lluvia
  lejos: 34.84, // lejos
  volvera2: 36.04, // volverá
  veinte: 38.29, // veinte
  sahara2: 39.64, // Sahara
  fin: 41.24, // FIN
};

const ARENA = "#E8B868";
const VERDE = "#5AA84A";

// Paisaje: verde 0 (desierto) .. 1 (sabana con lago)
const Paisaje: React.FC<{ readonly verde: number; readonly t: number }> = ({ verde, t }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={600} fill="#8AC8F0" opacity={0.6} />
    <path d="M -60 1100 Q 200 1020 420 1080 Q 700 1150 1140 1060 L 1140 1520 L -60 1520 Z" fill={ARENA} />
    <path d="M -60 1100 Q 200 1020 420 1080 Q 700 1150 1140 1060 L 1140 1520 L -60 1520 Z" fill={VERDE} opacity={verde} />
    <ellipse cx={600} cy={1280} rx={260 * verde} ry={60 * verde} fill="#3A8AE8" />
    {[0, 1, 2].map((i) => (
      <g key={i} opacity={verde} transform={`translate(${200 + i * 340} ${1150 + (i % 2) * 40})`}>
        <rect x={-8} y={-80} width={16} height={80} fill="#6A4A2A" />
        <ellipse cx={0} cy={-90} rx={70} ry={30} fill="#3A7A3A" />
      </g>
    ))}
    <circle cx={880} cy={700} r={60} fill={C.yellow} opacity={0.8 + 0.2 * Math.sin(t)} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Paisaje verde={0.5 + 0.5 * Math.sin(t * 0.8)} t={t} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el Sahara era verde?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.desierto], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VERDE} />
    </>
  );
};

// B. Hoy el mayor desierto caliente; hace ~8.000 años, lagos, ríos y pastizales + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.desierto, T.pruebas], [1, 1.05])}>
      <Paisaje verde={interpolate(t, [T.ocho, T.pastizales], [0, 1], clamp)} t={t} />
      <Cifra x={300} y={820} texto="8.000" sub="años atrás" op={aparece(t, T.ocho - 0.2)} w={340} />
      <BucleAbierto t={t} d={T.final} hasta={T.pruebas} texto="cuándo volverá a ser verde: al final" />
    </Lienzo>
  );
};

// C. Pruebas: huesos de hipopótamos y cocodrilos; pinturas con jirafas, ganado y personas nadando
export const Pruebas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pruebas, T.orbita], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ARENA} opacity={0.35} />
        <g opacity={aparece(t, T.huesos)}>
          <path d="M 160 780 Q 260 700 360 760 Q 400 820 340 860 L 200 860 Q 140 830 160 780 Z" fill="#F0E8D8" />
          <circle cx={230} cy={790} r={14} fill="#5A4A3A" />
          <Texto x={270} y={920} size={28} color={C.white}>
            hipopótamo
          </Texto>
        </g>
        <g opacity={aparece(t, T.cocodrilos)}>
          <path d="M 600 800 L 900 790 L 940 810 L 600 830 Z" fill="#F0E8D8" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${640 + i * 50} 800 l 10 -14 l 10 14`} stroke="#F0E8D8" strokeWidth={4} fill="none" />
          ))}
          <Texto x={770} y={920} size={28} color={C.white}>
            cocodrilo
          </Texto>
        </g>
        <rect x={140} y={1000} width={800} height={400} rx={20} fill="#B8784A" opacity={aparece(t, T.pinturas)} />
        <g opacity={aparece(t, T.jirafas)} stroke="#5A2A1A" strokeWidth={8} fill="none">
          <path d="M 260 1320 L 260 1220 L 320 1220 L 320 1320 M 320 1220 L 360 1100 L 390 1100" />
          <path d="M 440 1320 L 440 1260 L 540 1260 L 540 1320" />
        </g>
        <g opacity={aparece(t, T.nadando)} stroke="#5A2A1A" strokeWidth={8} fill="none">
          <path d="M 640 1220 L 760 1200 M 680 1180 L 640 1230 M 720 1180 L 760 1230" />
          <circle cx={780} cy={1195} r={14} fill="#5A2A1A" />
          <path d="M 640 1320 L 760 1300 M 680 1280 L 640 1330 M 720 1280 L 760 1330" />
          <circle cx={780} cy={1295} r={14} fill="#5A2A1A" />
        </g>
        <Texto x={540} y={1460} size={30} color={C.white} op={aparece(t, T.nadando)}>
          ¡personas nadando!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.nadando} x={710} y={1250} tam={60} color={C.yellow} />
    </>
  );
};

// D. La órbita: la Tierra se bambolea como un trompo y cambia cuánta luz llega al norte de África en verano
export const Trompo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const inc = 23 + 6 * Math.sin(t * 1.4);
  return (
    <Lienzo zoom={interpolate(t, [T.orbita, T.lluvia], [1, 1.05])}>
      <circle cx={180} cy={980} r={90} fill={C.yellow} opacity={aparece(t, T.sol - 0.3)} />
      <g transform={`translate(640 980) rotate(${aparece(t, T.trompo) * inc})`} opacity={aparece(t, T.orbita)}>
        <circle cx={0} cy={0} r={200} fill="#2A6AC8" />
        <path d="M -120 -60 Q -40 -110 60 -80 Q 100 -20 40 30 Q -40 40 -100 0 Z" fill={VERDE} />
        <line x1={0} y1={-260} x2={0} y2={260} stroke={C.white} strokeWidth={6} />
      </g>
      <path d={`M 640 ${980 - 260} m -60 -10 a 60 20 0 1 0 120 0`} stroke={C.cyan} strokeWidth={5} fill="none" opacity={aparece(t, T.trompo)} />
      {[-1, 0, 1].map((k) => (
        <Flecha key={k} x1={290} y1={960 + k * 50} x2={440} y2={960 + k * 50} color={C.yellow} grosor={6} op={aparece(t, T.sol)} />
      ))}
      <Texto x={540} y={1300} size={34} color={C.white} op={aparece(t, T.africa)}>
        más o menos sol en el norte de África
      </Texto>
    </Lienzo>
  );
};

// E. Con más sol, los vientos que traen lluvia del océano se hacen más fuertes y llegan más lejos
export const Monzon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.lluvia, T.lejos + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lluvia, T.volvera2], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ARENA} />
        <rect x={-60} y={1320} width={1200} height={200} fill="#2A6AC8" />
        <rect x={-60} y={1320 - 700 * k} width={1200} height={700 * k} fill={VERDE} opacity={0.6} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${260 + i * 280} ${1260 - 600 * k})`}>
            <ellipse cx={0} cy={0} rx={90} ry={34} fill="#E8EEF4" />
            {[0, 1, 2].map((j) => (
              <line key={j} x1={-30 + j * 30} y1={40} x2={-40 + j * 30} y2={80} stroke="#6AC8FF" strokeWidth={5} />
            ))}
          </g>
        ))}
        <Flecha x1={540} y1={1400} x2={540} y2={1300 - 500 * k} color={C.cyan} op={aparece(t, T.lluvia)} />
        <Texto x={540} y={1450} size={30} color="#BFE8FF" op={aparece(t, T.lluvia)}>
          océano
        </Texto>
        <Texto x={540} y={660} size={34} color={C.white} op={aparece(t, T.lejos)}>
          la lluvia llega más lejos
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.lejos + 0.6} x={540} y={760} r={260} color={VERDE} />
    </>
  );
};

// F. ¿Cuándo volverá? El ciclo se repite cada unos 20.000 años
export const Ciclo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pts = new Array(70).fill(0).map((_, i) => `${180 + i * 10},${1100 - 150 * Math.sin(i * 0.2)}`);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.volvera2, T.sahara2], [1, 1.06])}>
        <polyline points={pts.join(" ")} fill="none" stroke={VERDE} strokeWidth={10} opacity={aparece(t, T.volvera2)} />
        <Texto x={160} y={920} size={28} color={VERDE} anchor="start" op={aparece(t, T.volvera2)}>
          verde
        </Texto>
        <Texto x={160} y={1300} size={28} color={ARENA} anchor="start" op={aparece(t, T.volvera2)}>
          desierto
        </Texto>
        <Cifra x={540} y={760} texto="~20.000 años" sub="por ciclo" op={aparece(t, T.veinte - 0.2)} w={560} />
      </Lienzo>
      <Destello t={t} d={T.veinte} x={540} y={740} tam={80} color={VERDE} />
    </>
  );
};

// G. Cierre: el Sahara sí era verde (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.sahara2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Persona x={-300} y={0} op={0} />
    </Lienzo>
  );
};
