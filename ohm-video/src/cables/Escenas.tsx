import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cables/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Raymer y Smith, PNAS 2007 (UC San Diego): nudos espontáneos en una caja giratoria.
export const T = {
  cables: 1.02, // cables
  audifonos: 2.47, // audífonos
  nudo: 5.16, // nudo
  final: 5.96, // final
  y2007: 9.09, // 2007
  fisicos: 10.11, // físicos
  caja: 12.29, // caja
  vueltas: 13.96, // vueltas
  rapidisimo: 16.87, // rapidísimo
  punta: 18.69, // punta
  cruza: 20.44, // cruza
  tejiera: 23.27, // tejiera
  formas: 25.20, // formas
  ordenado: 26.80, // ordenado
  azar: 28.07, // azar
  largo2: 30.58, // largo
  medio: 31.78, // medio
  mitad: 35.05, // mitad
  eso: 36.47, // eso
  fin: 37.89, // FIN
};

const CABLE = "#F4F4F8";

// Cable enredado: curva de Lissajous; k = enredo (0 recto .. 1 nudo)
const Enredo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly k: number; readonly t: number; readonly color?: string; readonly op?: number }> = ({ x, y, s = 1, k, t, color = CABLE, op = 1 }) => {
  const pts = new Array(120).fill(0).map((_, i) => {
    const u = i / 119;
    const rx = (u - 0.5) * 600 * (1 - k) + k * 160 * Math.sin(u * 17 + 0.3 * Math.sin(t)) ;
    const ry = k * 140 * Math.sin(u * 23 + 1) + (1 - k) * 10 * Math.sin(u * 8);
    return `${x + rx * s},${y + ry * s}`;
  });
  return <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" opacity={op} />;
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Enredo x={540} y={1030} s={1.4} k={1} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se enredan los cables?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.audifonos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={CABLE} />
    </>
  );
};

// B. Los guardas estirados y salen hechos un nudo + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.nudo - 0.4, T.nudo + 0.4], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.audifonos, T.y2007], [1, 1.05])}>
      <Enredo x={540} y={1030} s={1} k={k} t={t} />
      <circle cx={540 - 300 * (1 - k)} cy={1030} r={30} fill={CABLE} />
      <circle cx={540 + 300 * (1 - k)} cy={1030} r={30} fill={CABLE} />
      <Texto x={540} y={1360} size={40} color={C.white} op={aparece(t, T.nudo)}>
        ¡un nudo!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.y2007} texto="a partir de qué largo pasa casi siempre: al final" />
    </Lienzo>
  );
};

// C. 2007: dos físicos metieron cuerdas en una caja giratoria; los nudos aparecían rapidísimo
export const Experimento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const giro = t > T.vueltas ? (t - T.vueltas) * 200 : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y2007, T.punta], [1, 1.05])}>
        <Cifra x={540} y={720} texto="2007" sub="dos físicos, California" op={aparece(t, T.y2007 - 0.2)} w={520} />
        <g transform={`translate(540 1130) rotate(${giro})`} opacity={aparece(t, T.caja - 0.1)}>
          <rect x={-200} y={-200} width={400} height={400} rx={20} fill="#2A2448" stroke={C.cyan} strokeWidth={8} />
          <Enredo x={0} y={0} s={0.5} k={interpolate(t, [T.vueltas, T.rapidisimo + 0.5], [0.2, 1], clamp)} t={t} color={C.yellow} />
        </g>
        <Texto x={540} y={1430} size={34} color={C.yellow} op={aparece(t, T.rapidisimo)}>
          nudos en segundos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.rapidisimo} x={540} y={1130} tam={80} color={C.yellow} />
    </>
  );
};

// D. La punta se enrolla y cruza por encima y por debajo de otras partes, como si tejiera
export const Tejer: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.punta, T.tejiera + 0.8], [0, 1], clamp);
  const n = Math.max(2, Math.floor(k * 80));
  const pts = new Array(n).fill(0).map((_, i) => {
    const u = i / 79;
    return `${220 + 640 * u + 90 * Math.sin(u * 22)},${1000 + 160 * Math.cos(u * 22)}`;
  });
  return (
    <Lienzo zoom={interpolate(t, [T.punta, T.formas], [1, 1.05])}>
      <line x1={180} y1={1000} x2={900} y2={1000} stroke={CABLE} strokeWidth={10} opacity={0.5} />
      <polyline points={pts.join(" ")} fill="none" stroke={C.yellow} strokeWidth={10} strokeLinecap="round" />
      <circle cx={Number(pts[pts.length - 1].split(",")[0])} cy={Number(pts[pts.length - 1].split(",")[1])} r={18} fill={C.orange} />
      <Texto x={540} y={720} size={36} color={C.white} op={aparece(t, T.cruza)}>
        cruza por encima y por debajo
      </Texto>
      <Texto x={540} y={1340} size={38} color={C.yellow} op={aparece(t, T.tejiera)}>
        como si tejiera
      </Texto>
    </Lienzo>
  );
};

// E. Hay muchísimas más formas de estar enredado que ordenado: el azar termina en nudo
export const Azar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.formas, T.largo2], [1, 1.05])}>
        {new Array(9).fill(0).map((_, i) => (
          <g key={i} opacity={aparece(t, T.formas + i * 0.08)}>
            <rect x={150 + (i % 3) * 270} y={640 + Math.floor(i / 3) * 210} width={240} height={180} rx={16} fill={C.card} stroke={C.cardBorder} strokeWidth={2} />
            <Enredo x={270 + (i % 3) * 270} y={730 + Math.floor(i / 3) * 210} s={0.3} k={0.7 + 0.3 * random(`e${i}`)} t={t + i} color={C.red} />
          </g>
        ))}
        <g opacity={aparece(t, T.ordenado)}>
          <rect x={420} y={1290} width={240} height={110} rx={16} fill={C.card} stroke="#3DFFA6" strokeWidth={4} />
          <line x1={450} y1={1345} x2={630} y2={1345} stroke="#3DFFA6" strokeWidth={10} strokeLinecap="round" />
        </g>
        <Texto x={540} y={1450} size={32} color={C.white} op={aparece(t, T.azar)}>
          el azar casi siempre gana
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.azar} x={540} y={940} r={320} color={C.red} />
    </>
  );
};

// F. Con menos de medio metro casi no se enredaban; con metro y medio, casi la mitad de las veces
export const Largo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const barras: [string, number, number][] = [
    ["< 0,5 m", 0.03, T.medio],
    ["1 m", 0.3, T.medio + 0.6],
    ["1,5 m", 0.5, T.mitad],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.largo2, T.eso], [1, 1.06])}>
        <Texto x={540} y={660} size={36} color={C.white} op={aparece(t, T.largo2)}>
          probabilidad de nudo
        </Texto>
        <line x1={160} y1={1300} x2={920} y2={1300} stroke={C.grey} strokeWidth={4} />
        {barras.map(([txt, v, d], i) => (
          <g key={txt} opacity={aparece(t, d)}>
            <rect x={220 + i * 240} y={1300 - 900 * v * aparece(t, d)} width={160} height={900 * v * aparece(t, d)} rx={10} fill={i === 2 ? C.yellow : C.cyan} />
            <Texto x={300 + i * 240} y={1360} size={30} color={C.white}>
              {txt}
            </Texto>
          </g>
        ))}
        <Texto x={780} y={800} size={40} color={C.yellow} op={aparece(t, T.mitad)}>
          ¡casi 50 %!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.mitad} x={780} y={850} tam={70} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso se enredan los cables (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
