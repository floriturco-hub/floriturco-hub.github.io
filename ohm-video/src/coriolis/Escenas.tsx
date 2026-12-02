import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Medidor, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/coriolis/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  reves: 0.50, // revés
  dicen: 1.66, // dicen
  norte: 4.32, // norte
  sur: 5.74, // sur
  final: 6.46, // final
  truco: 7.32, // truco
  ecuador: 8.92, // Ecuador
  efecto: 10.00, // efecto
  rotacion: 11.84, // rotación
  huracanes: 13.30, // huracanes
  hemisferio: 15.20, // hemisferio
  debil: 17.12, // débil
  enormes: 18.66, // enormes
  dias: 19.60, // días
  lavamanos: 20.62, // lavamanos
  forma: 22.44, // forma
  cae: 23.80, // cae
  truco2: 25.10, // truco
  guia: 27.06, // guía
  disimulo: 28.10, // disimulo
  linea: 30.54, // línea
  no: 31.38, // No
  fin: 33.62, // FIN
};

const AGUA = "#4FA8FF";

// Remolino en espiral (sentido: 1 antihorario, -1 horario)
const Remolino: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly t: number; readonly sentido: number; readonly color?: string; readonly op?: number }> = ({
  x, y, r, t, sentido, color = "#FFFFFF", op = 1,
}) => {
  const pts = new Array(60).fill(0).map((_, i) => {
    const u = i / 59;
    const a = -sentido * (u * 4 * Math.PI) - sentido * t * 3;
    return `${x + Math.cos(a) * r * (1 - u)},${y + Math.sin(a) * r * 0.55 * (1 - u)}`;
  });
  return <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" opacity={op} filter="url(#brillo)" />;
};

const Lavabo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly sentido: number; readonly op?: number }> = ({
  x, y, s = 1, t, sentido, op = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={240} ry={130} fill="#E8E6F0" />
    <ellipse cx={0} cy={6} rx={200} ry={100} fill="#BFD4F0" />
    <ellipse cx={0} cy={10} rx={180} ry={86} fill={AGUA} opacity={0.75} />
    <Remolino x={0} y={10} r={160} t={t} sentido={sentido} />
    <circle cx={0} cy={10} r={14} fill="#1A1636" />
  </g>
);

// Globo terráqueo con ecuador (giro: rotación de los meridianos)
const Globo: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly t: number }> = ({ x, y, r, t }) => (
  <g>
    <defs>
      <clipPath id={`gc${x}${y}`}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
    </defs>
    <circle cx={x} cy={y} r={r * 1.1} fill={C.cyan} opacity={0.2} filter="url(#neblina)" />
    <circle cx={x} cy={y} r={r} fill="#1E5BB8" />
    <g clipPath={`url(#gc${x}${y})`}>
      {new Array(8).fill(0).map((_, i) => {
        const fase = ((i / 8 + t * 0.05) % 1) * Math.PI;
        return <ellipse key={i} cx={x} cy={y} rx={Math.abs(Math.cos(fase)) * r} ry={r} fill="none" stroke="#7FB8FF" strokeWidth={2} opacity={0.35} />;
      })}
      <path d={`M ${x - r * 0.7} ${y - r * 0.5} q ${r * 0.3} ${-r * 0.2} ${r * 0.6} 0 q ${r * 0.1} ${r * 0.3} ${-r * 0.2} ${r * 0.4} Z`} fill="#3FA36B" opacity={0.85} />
      <path d={`M ${x + r * 0.1} ${y + r * 0.2} q ${r * 0.3} 0 ${r * 0.4} ${r * 0.3} q ${-r * 0.1} ${r * 0.3} ${-r * 0.4} ${r * 0.2} Z`} fill="#3FA36B" opacity={0.85} />
    </g>
    <line x1={x - r} y1={y} x2={x + r} y2={y} stroke={C.yellow} strokeWidth={5} filter="url(#brillo)" />
    <circle cx={x} cy={y} r={r} fill="none" stroke={C.cyan} strokeWidth={4} opacity={0.6} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <circle cx={540} cy={1000} r={420} fill={AGUA} opacity={0.12} filter="url(#neblina)" />
    <Lavabo x={540} y={1060} s={1.5} t={t} sentido={1} />
    <Texto x={860} y={640} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿gira al revés en el sur?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dicen], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Dicen que en el norte gira hacia un lado y en el sur hacia el otro + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dicen, T.efecto], [1, 1.05])}>
        <Globo x={540} y={1060} r={250} t={t} />
        <Lavabo x={540} y={700} s={0.55} t={t} sentido={1} op={aparece(t, T.norte)} />
        <Texto x={820} y={720} size={34} color={C.white} op={aparece(t, T.norte)}>
          norte
        </Texto>
        <Lavabo x={540} y={1420} s={0.55} t={t} sentido={-1} op={aparece(t, T.sur)} />
        <Texto x={820} y={1440} size={34} color={C.white} op={aparece(t, T.sur)}>
          sur
        </Texto>
        <Texto x={540} y={1100} size={30} color={C.yellow} op={aparece(t, T.ecuador)}>
          ECUADOR
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.efecto} texto="el truco de la Mitad del Mundo: al final" />
      </Lienzo>
    </>
  );
};

// C. El efecto Coriolis existe: desvía los huracanes, que giran al revés en cada hemisferio
export const Huracanes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.efecto, T.debil], [1, 1.06])}>
        <Globo x={540} y={980} r={400} t={t * 3} />
        <g opacity={aparece(t, T.huracanes)}>
          <Remolino x={430} y={760} r={150} t={t} sentido={1} color="#FFFFFF" />
          <Remolino x={650} y={1220} r={150} t={t} sentido={-1} color="#FFFFFF" />
        </g>
        <Flecha x1={250} y1={520} x2={830} y2={520} color={C.cyan} op={aparece(t, T.rotacion)} />
        <Texto x={540} y={490} size={32} color={C.cyan} op={aparece(t, T.rotacion)}>
          rotación de la Tierra
        </Texto>
        <Texto x={240} y={600} size={30} color={C.white} op={aparece(t, T.hemisferio)}>
          norte: antihorario
        </Texto>
        <Texto x={840} y={1460} size={30} color={C.white} op={aparece(t, T.hemisferio)}>
          sur: horario
        </Texto>
        <Onda t={t} d={T.huracanes} x={430} y={760} r={220} color="#FFFFFF" />
      </Lienzo>
      <Flash t={t} d={T.huracanes} color="#BFE8FF" />
    </>
  );
};

// D. Es una fuerza tan débil que solo se nota en cosas enormes que duran días
export const Debil: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.debil, T.lavamanos], [1, 1.05])}>
        <g opacity={aparece(t, T.enormes)}>
          <circle cx={360} cy={900} r={260} fill="#1E5BB8" opacity={0.5} />
          <Remolino x={360} y={900} r={240} t={t} sentido={1} />
          <Texto x={360} y={1220} size={34} color={C.white}>
            huracán: cientos de km
          </Texto>
        </g>
        <g opacity={aparece(t, T.debil)}>
          <Lavabo x={840} y={950} s={0.4} t={t} sentido={1} />
          <Texto x={840} y={1080} size={30} color={C.white}>
            lavamanos
          </Texto>
        </g>
        <Medidor x={250} y={1350} w={580} valor={0.04} color={C.cyan} etiqueta="fuerza de Coriolis en un lavabo" op={aparece(t, T.debil)} />
        <Texto x={540} y={600} size={36} color={C.yellow} op={aparece(t, T.dias)}>
          solo en lo enorme que dura días
        </Texto>
      </Lienzo>
    </>
  );
};

// E. En un lavamanos, el remolino depende de la forma del lavabo y de cómo cae el agua
export const Forma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lavamanos, T.truco2], [1, 1.05])}>
        {[[300, 1, -1], [780, -1, 1]].map(([x, sentido, lado], k) => (
          <g key={k} opacity={aparece(t, k === 0 ? T.lavamanos : T.cae)}>
            {/* grifo que echa el agua de un lado */}
            <path d={`M ${(x as number) + (lado as number) * 160} 640 L ${(x as number) + (lado as number) * 160} 720 Q ${(x as number) + (lado as number) * 160} 760 ${(x as number) + (lado as number) * 120} 760`} fill="none" stroke="#C8C4DA" strokeWidth={22} />
            <path d={`M ${(x as number) + (lado as number) * 115} 770 Q ${(x as number) + (lado as number) * 100} 860 ${(x as number) + (lado as number) * 70} 940`} fill="none" stroke={AGUA} strokeWidth={14} opacity={0.8} />
            <Lavabo x={x as number} y={1020} s={0.85} t={t} sentido={sentido as number} />
            <Texto x={x as number} y={1230} size={30} color={C.white}>
              {k === 0 ? "gira así" : "o al revés"}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={540} size={36} color={C.yellow} op={aparece(t, T.forma)}>
          manda la forma y cómo cae el agua
        </Texto>
      </Lienzo>
    </>
  );
};

// F. El truco de la Mitad del Mundo: el guía mueve la tina con disimulo
export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lado = Math.floor((t - T.linea) / 1.2) % 2 === 0 ? 1 : -1;
  const empuje = 12 * Math.sin(t * 9) * aparece(t, T.disimulo);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco2, T.no], [1, 1.06])}>
        <rect x={-100} y={1250} width={1280} height={400} fill="#3A2F2A" />
        <rect x={510} y={1250} width={60} height={400} fill="#E8414F" />
        <rect x={522} y={1250} width={36} height={400} fill={C.yellow} />
        <Texto x={540} y={540} size={40} color={C.yellow} op={aparece(t, T.truco2)}>
          Mitad del Mundo
        </Texto>
        <Persona x={250} y={1260} s={1.6} op={aparece(t, T.guia)} />
        <g transform={`translate(${540 + empuje} 1130)`}>
          <ellipse cx={0} cy={0} rx={220} ry={90} fill="#C8B89A" />
          <ellipse cx={0} cy={-6} rx={190} ry={72} fill={AGUA} opacity={0.8} />
          <Remolino x={0} y={-6} r={170} t={t} sentido={lado} op={aparece(t, T.linea)} />
        </g>
        <g opacity={aparece(t, T.disimulo)}>
          <Flecha x1={300} y1={1000} x2={420} y2={1060} color={C.orange} />
          <Texto x={790} y={900} size={44} color={C.orange}>
            ¡con disimulo!
          </Texto>
        </g>
        <Destello t={t} d={T.disimulo} x={760} y={1080} tam={110} color={C.orange} />
      </Lienzo>
    </>
  );
};

// G. Cierre: no, el agua no gira al revés en el sur (vuelve al lavabo del inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.no, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
        <Cruz x={540} y={1060} s={110} op={aparece(t, T.no) * interpolate(t, [T.fin - 0.4, T.fin], [1, 0], clamp)} />
      </Lienzo>
      <Flash t={t} d={T.no} color={C.red} />
    </>
  );
};
