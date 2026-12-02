import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, Rayos, sacudida } from "../components/Efectos";
import { BucleAbierto, Flecha, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cocamc/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Vaso genérico: sin logos de marcas.
export const T = {
  coca: 0.58, // coca
  mcdonalds: 2.20, // McDonald
  mejor: 3.52, // mejor
  final: 4.28, // final
  primero: 7.22, // Primero
  jarabe: 7.94, // jarabe
  bolsas: 10.56, // bolsas
  tanques: 13.14, // tanques
  protegen: 14.86, // protegen
  luz: 15.50, // luz
  aire: 16.16, // aire
  calor: 16.78, // calor
  segundo: 17.50, // Segundo
  enfrian: 19.22, // Enfrían
  filtrada: 20.38, // filtrada
  gas: 22.76, // gas
  disuelve: 23.24, // disuelve
  tercero: 25.22, // Tercero
  ajustan: 26.74, // Ajustan
  hielo: 28.20, // hielo
  aguada: 29.98, // aguada
  detalle: 31.00, // detalle
  popote: 31.88, // popote
  ancho: 33.08, // ancho
  burbujas: 34.68, // burbujas
  lengua: 36.10, // lengua
  fin: 36.44, // FIN
};

const ROJO = "#D62828";
const COLA = "#3A1408";
const BURBUJAS = new Array(36).fill(0).map((_, i) => ({ x: random(`bx${i}`), f: random(`bf${i}`), r: 3 + random(`br${i}`) * 6 }));

// Vaso de refresco genérico con hielo, popote y burbujas que suben
const Vaso: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly s?: number; readonly color?: string; readonly ancho?: number; readonly gas?: number }> = ({
  t, x, y, s = 1, color = ROJO, ancho = 26, gas = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 -260 L 150 -260 L 115 260 Q 110 290 80 290 L -80 290 Q -110 290 -115 260 Z" fill={color} />
    <path d="M -150 -260 L -60 -260 L -80 290 Q -110 290 -115 260 Z" fill="#FFFFFF" opacity={0.12} />
    <path d="M -110 -120 Q 0 -60 110 -120" fill="none" stroke="#FFFFFF" strokeWidth={14} opacity={0.85} />
    <rect x={-165} y={-300} width={330} height={46} rx={18} fill="#EDEBF5" />
    <rect x={-ancho / 2 + 20} y={-560} width={ancho} height={300} rx={ancho / 2} fill="#F2EEFF" stroke="#C8C4DA" strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((k) => (
      <rect key={k} x={-ancho / 2 + 20} y={-540 + k * 56} width={ancho} height={18} fill={ROJO} opacity={0.8} />
    ))}
    <g opacity={gas} filter="url(#brillo)">
      {BURBUJAS.map((b, i) => {
        const p = (t * 0.5 + b.f) % 1;
        return <circle key={i} cx={-20 + 20 + (b.x - 0.5) * ancho * 0.6} cy={-280 - p * 300} r={b.r * 0.6} fill="#FFFFFF" opacity={0.7 * (1 - p)} />;
      })}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Rayos id="rvaso" x={540} y={950} t={t} n={14} largo={900} color="#FFB45A" op={0.22} />
    <circle cx={540} cy={980} r={380} fill={ROJO} opacity={0.12} filter="url(#neblina)" />
    <Vaso t={t} x={540} y={1060} />
    <Texto x={860} y={640} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta Coca sabe distinto?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mcdonalds], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. La de McDonald's tiene fama de ser la mejor + bucle abierto
export const Fama: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const estrellas = (x: number, n: number, d: number) =>
    new Array(5).fill(0).map((_, k) => (
      <path key={k} transform={`translate(${x - 120 + k * 60} 1500) scale(${aparece(t, d + k * 0.1)})`}
        d="M 0 -24 L 7 -8 L 24 -7 L 11 4 L 15 22 L 0 12 L -15 22 L -11 4 L -24 -7 L -7 -8 Z" fill={k < n ? C.yellow : "#3A3466"} />
    ));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mcdonalds, T.primero], [1, 1.05])}>
        <g opacity={0.6}>
          <Vaso t={t} x={300} y={1080} s={0.62} color="#7A6E9A" gas={0.3} />
        </g>
        <Rayos id="rfama" x={760} y={950} t={t} n={12} largo={600} color="#FFC870" op={0.25 * aparece(t, T.mejor)} />
        <Vaso t={t} x={760} y={1060} s={0.75} />
        {estrellas(300, 3, T.mcdonalds)}
        {estrellas(760, 5, T.mejor)}
        <Destello t={t} d={T.mejor} x={900} y={720} tam={110} />
        <BucleAbierto t={t} d={T.final} hasta={T.primero} texto="el detalle que nadie nota: al final" />
      </Lienzo>
    </>
  );
};

const Icono: React.FC<{ readonly tipo: "luz" | "aire" | "calor"; readonly x: number; readonly y: number; readonly op: number }> = ({ tipo, x, y, op }) => (
  <g opacity={op} transform={`translate(${x} ${y})`} filter="url(#brillo)">
    {tipo === "luz" ? (
      <g>
        <circle r={30} fill={C.yellow} />
        {new Array(8).fill(0).map((_, k) => (
          <line key={k} x1={Math.cos(k * 0.785) * 40} y1={Math.sin(k * 0.785) * 40} x2={Math.cos(k * 0.785) * 56} y2={Math.sin(k * 0.785) * 56} stroke={C.yellow} strokeWidth={7} strokeLinecap="round" />
        ))}
      </g>
    ) : tipo === "aire" ? (
      <g fill="none" stroke="#BFE8FF" strokeWidth={8} strokeLinecap="round">
        <path d="M -50 -18 L 30 -18 Q 50 -18 50 -36" />
        <path d="M -50 4 L 46 4" />
        <path d="M -50 26 L 20 26 Q 40 26 40 44" />
      </g>
    ) : (
      <path d="M 0 -50 Q 34 -10 24 20 Q 18 46 0 50 Q -18 46 -24 20 Q -34 -10 0 -50 Z" fill={C.orange} />
    )}
  </g>
);

// C. Primero, el jarabe: bolsas de plástico frente a tanques de acero inoxidable
export const Jarabe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpes: [number, "luz" | "aire" | "calor", number][] = [[T.luz, "luz", 760], [T.aire, "aire", 920], [T.calor, "calor", 1080]];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.primero, T.segundo], [1, 1.06])}>
        <Texto x={540} y={470} size={40} color={C.orange} op={aparece(t, T.jarabe)}>
          el jarabe
        </Texto>
        {/* 1: camión que trae el jarabe */}
        <g opacity={aparece(t, T.primero) * (1 - aparece(t, T.bolsas - 0.4))}>
          <Texto x={540} y={740} size={200} color={C.yellow}>
            1
          </Texto>
          <g transform={`translate(${interpolate(t, [T.primero, T.jarabe + 1], [-700, 0], clamp)} 0)`}>
            <rect x={180} y={900} width={520} height={250} rx={18} fill="#E9EEF5" />
            <Texto x={440} y={1045} size={52} color={COLA}>
              JARABE
            </Texto>
            <path d="M 710 980 L 830 980 L 900 1060 L 900 1150 L 710 1150 Z" fill={C.red} />
            <path d="M 740 1000 L 820 1000 L 870 1060 L 740 1060 Z" fill="#BFE8FF" />
            {[280, 600, 820].map((x) => (
              <g key={x}>
                <circle cx={x} cy={1160} r={44} fill="#22202E" />
                <circle cx={x} cy={1160} r={18} fill="#8890A0" />
              </g>
            ))}
          </g>
        </g>
        {/* bolsa en caja de cartón */}
        <g opacity={aparece(t, T.bolsas) * (1 - 0.6 * aparece(t, T.tanques))}>
          <rect x={110} y={760} width={320} height={380} rx={16} fill="#8A5A34" />
          <path d="M 150 800 Q 270 720 390 800 L 380 1100 Q 270 1150 160 1100 Z" fill="#5A2A10" opacity={0.85} />
          <Texto x={270} y={1210} size={32} color={C.white}>
            bolsa de plástico
          </Texto>
        </g>
        {/* tanque de acero */}
        <g opacity={aparece(t, T.tanques)}>
          <defs>
            <linearGradient id="acero" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#6E7488" />
              <stop offset="0.35" stopColor="#E8ECF5" />
              <stop offset="0.6" stopColor="#9AA0B4" />
              <stop offset="1" stopColor="#5A6074" />
            </linearGradient>
          </defs>
          <Rayos id="racero" x={790} y={900} t={t} n={10} largo={420} color="#CFE6FF" op={0.25} />
          <rect x={650} y={700} width={280} height={460} rx={60} fill="url(#acero)" />
          <rect x={650} y={760} width={280} height={14} fill="#5A6074" opacity={0.5} />
          <rect x={650} y={1080} width={280} height={14} fill="#5A6074" opacity={0.5} />
          <Texto x={790} y={1210} size={32} color={C.cyan}>
            acero inoxidable
          </Texto>
          <Destello t={t} d={T.tanques + 0.1} x={730} y={760} tam={120} />
        </g>
        {/* luz, aire y calor rebotan en el tanque */}
        {golpes.map(([d, tipo, y]) => {
          const p = interpolate(t, [d - 0.1, d + 0.4], [0, 1], clamp);
          const vuelve = interpolate(t, [d + 0.4, d + 0.9], [0, 1], clamp);
          const x = 1000 - 40 * p + 120 * vuelve;
          return (
            <g key={tipo}>
              <Icono tipo={tipo} x={x} y={y} op={aparece(t, d) * (1 - vuelve)} />
              <Onda t={t} d={d + 0.4} x={940} y={y} r={120} color={C.cyan} />
            </g>
          );
        })}
      </Lienzo>
      <Flash t={t} d={T.tanques} color="#CFE6FF" />
    </>
  );
};

const NIEVE = new Array(30).fill(0).map((_, i) => ({ x: random(`nx${i}`) * 1080, f: random(`nf${i}`) }));

// D. Segundo, el frío: enfrían jarabe y agua filtrada antes de mezclar; el gas se disuelve mejor
export const Frio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const temp = interpolate(t, [T.enfrian, T.filtrada + 0.6], [0.8, 0.12], clamp);
  const mezcla = aparece(t, T.gas - 0.4);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.segundo, T.tercero], [1, 1.06])}>
        <g opacity={aparece(t, T.segundo)}>
          {NIEVE.map((n, i) => {
            const p = (t * 0.18 + n.f) % 1;
            return <circle key={i} cx={n.x + 20 * Math.sin(t + i)} cy={420 + p * 1100} r={4} fill="#DFF4FF" opacity={0.5} />;
          })}
        </g>
        {/* termómetro */}
        <g opacity={aparece(t, T.segundo)}>
          <rect x={120} y={600} width={60} height={520} rx={30} fill="#1C1838" stroke="#4A4290" strokeWidth={5} />
          <rect x={132} y={610 + 500 * (1 - temp)} width={36} height={500 * temp} rx={18} fill={temp > 0.4 ? C.red : C.cyan} filter="url(#brillo)" />
          <circle cx={150} cy={1140} r={48} fill={temp > 0.4 ? C.red : C.cyan} filter="url(#brillo)" />
        </g>
        {/* tubos de jarabe y agua filtrada que se juntan */}
        <path d="M 300 640 L 520 640 Q 560 640 560 690 L 560 860" fill="none" stroke={COLA} strokeWidth={34} opacity={aparece(t, T.enfrian)} />
        <path d="M 900 640 L 640 640 Q 600 640 600 690 L 600 860" fill="none" stroke="#5FC8FF" strokeWidth={34} opacity={aparece(t, T.filtrada)} />
        <Texto x={330} y={610} size={30} color={C.orange} op={aparece(t, T.enfrian)}>
          jarabe
        </Texto>
        <Texto x={830} y={610} size={30} color={C.cyan} op={aparece(t, T.filtrada)}>
          agua filtrada
        </Texto>
        <rect x={520} y={850} width={120} height={60} rx={14} fill="#4A4290" />
        {/* vaso que se llena; el gas entra en el líquido */}
        <g opacity={mezcla}>
          <path d="M 420 980 L 740 980 L 710 1420 L 450 1420 Z" fill={COLA} opacity={0.9} />
          <path d="M 420 980 L 740 980 L 710 1420 L 450 1420 Z" fill="none" stroke="#DCD6FF" strokeWidth={6} opacity={0.6} />
          {new Array(40).fill(0).map((_, i) => {
            const p = (t * 0.4 + i / 40) % 1;
            const dentro = aparece(t, T.disuelve);
            return <circle key={i} cx={460 + random(`gx${i}`) * 240} cy={1400 - p * 400 * (1 - 0.6 * dentro)} r={5} fill="#FFFFFF" opacity={0.6 * (1 - p)} />;
          })}
        </g>
        <Texto x={580} y={1490} size={36} color={C.yellow} op={aparece(t, T.disuelve)}>
          el gas se disuelve mejor
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Tercero, la mezcla: más jarabe para que el hielo, al derretirse, no la deje aguada
export const Mezcla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const derrite = interpolate(t, [T.hielo, T.aguada + 0.5], [1, 0.45], clamp);
  const ajuste = interpolate(t, [T.ajustan, T.ajustan + 0.8], [0.5, 0.68], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tercero, T.detalle], [1, 1.06])}>
        <path d="M 330 700 L 750 700 L 710 1330 L 370 1330 Z" fill={COLA} opacity={0.92} />
        <path d="M 330 700 L 750 700 L 710 1330 L 370 1330 Z" fill="none" stroke="#DCD6FF" strokeWidth={6} opacity={0.6} />
        {[[420, 780], [560, 760], [480, 900], [620, 880]].map(([x, y], i) => (
          <rect key={i} x={x - 45 * derrite} y={y - 45 * derrite} width={90 * derrite} height={90 * derrite} rx={14} fill="#DFF4FF" opacity={0.75}
            transform={`rotate(${12 * (i % 2 ? 1 : -1)} ${x} ${y})`} />
        ))}
        <Medidor x={330} y={1430} w={420} valor={ajuste} color={C.orange} etiqueta="jarabe" op={aparece(t, T.ajustan)} />
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.tercero)}>
          la mezcla
        </Texto>
        <Texto x={880} y={1000} size={34} color={C.cyan} op={aparece(t, T.hielo)}>
          se derrite
        </Texto>
      </Lienzo>
    </>
  );
};

// F. El detalle: el popote es más ancho y llegan más burbujas de golpe
export const Popote: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.ancho, 10);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.detalle, T.burbujas], [1, 1.08])} dx={s.dx} dy={s.dy}>
        {[[360, 26, "normal", C.grey], [720, 52, "más ancho", C.yellow]].map(([x, w, txt, col], k) => (
          <g key={k} opacity={k === 0 ? aparece(t, T.popote) : aparece(t, T.ancho)}>
            <rect x={(x as number) - (w as number) / 2} y={620} width={w as number} height={700} rx={(w as number) / 2} fill="#F2EEFF" opacity={0.9} />
            {new Array(k === 0 ? 8 : 18).fill(0).map((_, i) => {
              const p = (t * 0.7 + i / (k === 0 ? 8 : 18)) % 1;
              return <circle key={i} cx={(x as number) + (random(`pp${k}${i}`) - 0.5) * (w as number) * 0.6} cy={1300 - p * 660} r={k === 0 ? 4 : 6} fill={ROJO} opacity={0.9} />;
            })}
            <Texto x={x as number} y={1400} size={34} color={col as string}>
              {txt as string}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={1040} size={240} color={C.yellow} op={aparece(t, T.detalle) * (1 - aparece(t, T.popote - 0.2))}>
          ?
        </Texto>
        <Flecha x1={460} y1={1470} x2={620} y2={1470} op={aparece(t, T.ancho)} />
        <Destello t={t} d={T.ancho} x={720} y={620} tam={130} />
      </Lienzo>
    </>
  );
};

// G. Cierre: más burbujas de golpe en tu lengua y vuelta al vaso del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.burbujas, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
        <Particulas t={t} d={T.burbujas + 0.2} x={560} y={500} n={50} semilla="fizz" velocidad={500} gravedad={-200} vida={1.1} duracion={1.2}
          angulo={-90} apertura={120} tam={6} colores={["#FFFFFF", "#FFD0D0"]} />
        <Destello t={t} d={T.lengua} x={560} y={500} tam={140} />
      </Lienzo>
    </>
  );
};
