import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Medidor, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lagorosa/narracion.wav (voz x1,1), transcrito con Whisper (prueba de costes).
// Calidad alta (estilo.md §11). Lago Hillier (Australia): Dunaliella salina (betacaroteno) + bacterias halófilas; lago Retba (Senegal).
export const T = {
  hillier: 2.18, // Hillier
  australia: 2.96, // Australia
  filtro: 5.00, // filtro
  final: 5.80, // final
  agua: 7.86, // agua
  mar: 9.82, // mar
  muerto: 10.98, // Muerto
  sobrevive: 12.56, // sobrevive
  salvo: 13.28, // salvo
  dunaliella: 14.36, // Dunaliella
  sol: 16.62, // sol
  betacaroteno: 18.72, // betacaroteno
  zanahoria: 20.92, // zanahoria
  bacterias: 21.70, // Bacterias
  rojizos: 23.92, // rojizos
  juntas: 24.70, // Juntas
  chicle: 26.72, // chicle
  yte: 27.06, // ¿Y
  hillier2: 28.98, // Hillier
  isla: 30.48, // isla
  aire: 32.66, // aire
  retba: 33.66, // Retba
  flotas: 35.56, // flotas
  eso: 37.06, // eso
  fin: 38.38, // FIN
};

const ROSA = "#FF7EB6";
const ROSA_OSC = "#E0559A";
const ARENA = "#E8D9A8";
const BOSQUE = "#2F6B3A";

// Lago visto desde el aire: bosque, orilla de arena y el lago (rosa según `k`)
const Lago: React.FC<{ readonly k: number; readonly t: number; readonly y?: number; readonly s?: number }> = ({ k, t, y = 1030, s = 1 }) => {
  return (
    <g transform={`translate(540 ${y}) scale(${s})`}>
      <rect x={-600} y={-470} width={1200} height={940} fill={BOSQUE} />
      <ellipse cx={0} cy={0} rx={420} ry={300} fill={ARENA} />
      <ellipse cx={0} cy={0} rx={390} ry={270} fill="#3A8AC8" />
      <ellipse cx={0} cy={0} rx={390} ry={270} fill={ROSA} opacity={k} />
      <ellipse cx={-90 + 20 * Math.sin(t)} cy={-80} rx={160} ry={50} fill="#FFFFFF" opacity={0.18} />
      <path d="M 300 300 Q 500 330 620 290 L 620 470 L 300 470 Z" fill="#1E5A9A" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Lago k={1} t={t} />
    <Texto x={540} y={1060} size={170} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este lago es rosa?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.hillier], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROSA} />
    </>
  );
};

// B. Es el lago Hillier, en Australia, y no es un filtro + bucle abierto
export const Hillier: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.hillier, T.agua], [1, 1.05])}>
      <Lago k={1} t={t} s={0.8} y={1060} />
      <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.hillier)}>
        <Texto x={540} y={672} size={46} color={C.yellow}>
          Lago Hillier
        </Texto>
      </Tarjeta>
      <Texto x={540} y={780} size={36} color={C.white} op={aparece(t, T.australia)}>
        en Australia
      </Texto>
      <g opacity={aparece(t, T.filtro)}>
        <rect x={380} y={1290} width={320} height={110} rx={24} fill={C.card} stroke={C.white} strokeWidth={3} />
        <Texto x={540} y={1360} size={34} color={C.white}>
          filtro
        </Texto>
        <Cruz x={540} y={1345} s={70} />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.agua} texto="¿te puedes bañar? Al final" />
    </Lienzo>
  );
};

// C. Su agua es muchísimo más salada que el mar, casi como el mar Muerto; casi nada sobrevive
export const Sal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agua, T.salvo], [1, 1.05])}>
        <Texto x={540} y={660} size={44} color={C.white} op={aparece(t, T.agua)}>
          Sal en el agua
        </Texto>
        <Medidor x={200} y={800} w={680} valor={0.12 * aparece(t, T.mar)} color="#3A8AC8" etiqueta="mar" />
        <Medidor x={200} y={950} w={680} valor={0.95 * aparece(t, T.agua + 0.4)} color={ROSA} etiqueta="lago Hillier" />
        <Medidor x={200} y={1100} w={680} valor={1 * aparece(t, T.muerto)} color={C.yellow} etiqueta="mar Muerto" />
        <Texto x={540} y={1330} size={38} color={C.yellow} op={aparece(t, T.sobrevive)}>
          casi nada sobrevive…
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.agua + 0.6} x={860} y={963} tam={60} color={ROSA} />
    </>
  );
};

// Célula de alga: verde que se vuelve naranja con betacaroteno (k)
const Alga: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly k: number; readonly op?: number }> = ({ x, y, r, k, op = 1 }) => (
  <g opacity={op}>
    <ellipse cx={x} cy={y} rx={r} ry={r * 0.8} fill={k > 0.5 ? "#FF8A3D" : "#4CC06A"} opacity={0.9} />
    <ellipse cx={x} cy={y} rx={r * 0.5} ry={r * 0.4} fill={k > 0.5 ? "#FF5A2A" : "#2F9A4A"} />
    <path d={`M ${x - r} ${y - r * 0.4} q ${-r * 0.6} ${-r * 0.6} ${-r * 0.2} ${-r * 1.2}`} stroke="#CFE8D0" strokeWidth={4} fill="none" />
    <path d={`M ${x - r} ${y - r * 0.2} q ${-r * 0.8} ${-r * 0.2} ${-r * 0.7} ${-r * 0.9}`} stroke="#CFE8D0" strokeWidth={4} fill="none" />
  </g>
);

// D. Salvo el alga Dunaliella salina, que fabrica betacaroteno (el pigmento de la zanahoria)
export const Dunaliella: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = t >= T.betacaroteno ? 1 : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.salvo, T.bacterias], [1, 1.05])}>
        <g opacity={aparece(t, T.sol)}>
          <circle cx={880} cy={680} r={70} fill={C.yellow} filter="url(#brillo)" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={i} x1={880 + 90 * Math.cos(i * 0.785 + t)} y1={680 + 90 * Math.sin(i * 0.785 + t)} x2={880 + 120 * Math.cos(i * 0.785 + t)} y2={680 + 120 * Math.sin(i * 0.785 + t)} stroke={C.yellow} strokeWidth={8} strokeLinecap="round" />
          ))}
        </g>
        <Alga x={480} y={960} r={150} k={k} op={aparece(t, T.salvo)} />
        <Texto x={480} y={1180} size={40} color={C.white} op={aparece(t, T.dunaliella)}>
          Dunaliella salina
        </Texto>
        <Texto x={540} y={1290} size={40} color="#FF8A3D" op={aparece(t, T.betacaroteno)}>
          fabrica betacaroteno
        </Texto>
        <g opacity={aparece(t, T.zanahoria)} transform="translate(540 1420) rotate(-90)">
          <path d="M -30 -110 L 30 -110 L 0 110 Z" fill="#FF8A3D" />
          <path d="M -10 -110 l -25 -50 M 0 -110 l 0 -60 M 10 -110 l 25 -50" stroke="#4CC06A" strokeWidth={10} strokeLinecap="round" />
        </g>
      </Lienzo>
      <Destello t={t} d={T.betacaroteno} x={480} y={960} tam={90} color="#FF8A3D" />
    </>
  );
};

// E. Bacterias que aman la sal suman tonos rojizos; juntas tiñen el lago de rosa chicle
export const Bacterias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.juntas, T.chicle], [0.25, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bacterias, T.yte], [1, 1.06])}>
        <g opacity={interpolate(t, [T.juntas, T.juntas + 0.4], [1, 0], clamp)}>
          {Array.from({ length: 9 }, (_, i) => (
            <rect
              key={i}
              x={180 + (i % 3) * 260 + 20 * Math.sin(t * 2 + i)}
              y={720 + Math.floor(i / 3) * 220}
              width={170}
              height={56}
              rx={28}
              fill={i % 2 ? ROSA_OSC : "#D8404A"}
              opacity={aparece(t, T.bacterias + i * 0.08)}
              transform={`rotate(${(i * 37) % 60 - 30} ${265 + (i % 3) * 260} ${748 + Math.floor(i / 3) * 220})`}
            />
          ))}
          <Texto x={540} y={1420} size={38} color="#FF6A6A" op={aparece(t, T.rojizos)}>
            bacterias que aman la sal
          </Texto>
        </g>
        <g opacity={aparece(t, T.juntas)}>
          <Lago k={k} t={t} s={0.85} y={1030} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.chicle} x={540} y={1030} r={380} color={ROSA} />
      <Particulas t={t} d={T.chicle} x={540} y={1030} n={26} color={ROSA} semilla="chicle" />
    </>
  );
};

// F. ¿Te puedes bañar? En el Hillier no (isla protegida, se ve desde el aire); en el Retba, sí, y flotas
export const Banarse: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const avion = interpolate(t, [T.aire - 0.4, T.aire + 1.5], [-120, 620], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yte, T.eso], [1, 1.05])}>
        <g opacity={interpolate(t, [T.yte, T.yte + 0.3, T.hillier2 - 0.2, T.hillier2], [0, 1, 1, 0], clamp)}>
          <Persona x={540} y={1180} s={1.4} color={C.yellow} />
          <Texto x={540} y={760} size={64} color={C.white}>
            ¿Te puedes bañar?
          </Texto>
        </g>
        <g opacity={aparece(t, T.hillier2)}>
          <rect x={60} y={620} width={450} height={620} rx={30} fill={C.card} stroke={ROSA} strokeWidth={4} />
          <Texto x={285} y={690} size={36} color={C.white}>
            Hillier · Australia
          </Texto>
          <ellipse cx={285} cy={900} rx={150} ry={100} fill={ROSA} />
          <Cruz x={285} y={900} s={60} />
          <Texto x={285} y={1080} size={28} color={C.white} op={aparece(t, T.isla)}>
            isla protegida
          </Texto>
          <g transform={`translate(${avion} 790)`} opacity={aparece(t, T.aire - 0.4)}>
            <path d="M -40 0 L 40 0 L 55 -8 L 40 8 L -40 8 Z M -5 0 L 15 -30 L 25 -30 L 15 0 Z M -5 8 L 15 38 L 25 38 L 15 8 Z" fill={C.white} />
          </g>
          <Texto x={285} y={1150} size={28} color={C.yellow} op={aparece(t, T.aire)}>
            se ve desde el aire
          </Texto>
        </g>
        <g opacity={aparece(t, T.retba)}>
          <rect x={570} y={620} width={450} height={620} rx={30} fill={C.card} stroke="#3DFFA6" strokeWidth={4} />
          <Texto x={795} y={690} size={36} color={C.white}>
            Retba · Senegal
          </Texto>
          <ellipse cx={795} cy={940} rx={170} ry={110} fill={ROSA} />
          <g transform={`translate(795 ${930 + 6 * Math.sin(t * 2)}) rotate(90)`}>
            <Persona x={0} y={0} s={0.55} color={C.yellow} />
          </g>
          <Visto x={795} y={1100} s={40} op={aparece(t, T.flotas)} />
          <Texto x={795} y={1180} size={28} color="#3DFFA6" op={aparece(t, T.flotas)}>
            ¡flotas sin esfuerzo!
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.flotas} x={795} y={1100} tam={60} color="#3DFFA6" />
    </>
  );
};

// G. Cierre: por eso este lago es rosa (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
