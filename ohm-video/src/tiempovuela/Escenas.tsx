import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Persona, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tiempovuela/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Duración retrospectiva estimada por la cantidad de recuerdos nuevos.
export const T = {
  tiempo: 0.51, // tiempo
  nino: 1.85, // niño
  eternas: 3.56, // eternas
  volando: 5.60, // volando
  final: 6.80, // final
  reloj: 9.96, // reloj
  recuerdas: 11.78, // recuerdas
  cantidad: 13.89, // cantidad
  nino2: 16.14, // niño
  clases: 18.55, // clases
  viaje: 19.60, // viaje
  muchisimos: 21.24, // muchísimos
  adulto: 22.91, // adulto
  rutina: 24.66, // rutina
  menos: 26.25, // menos
  atras: 27.31, // atrás
  poco: 28.00, // poco
  cinco: 31.49, // cinco
  quinta: 33.20, // quinta
  alargarlo: 35.02, // alargarlo
  viaja: 37.16, // viaja
  aprende: 37.71, // aprende
  cambia: 38.36, // cambia
  eso: 39.64, // eso
  fin: 40.80, // FIN
};

const Alas: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => {
  const a = 15 * Math.sin(t * 8);
  return (
    <g>
      <path d={`M ${x - 150} ${y} Q ${x - 330} ${y - 120 - a} ${x - 380} ${y - 20 - a} Q ${x - 280} ${y + 10} ${x - 150} ${y + 40} Z`} fill="#F4F0F8" />
      <path d={`M ${x + 150} ${y} Q ${x + 330} ${y - 120 - a} ${x + 380} ${y - 20 - a} Q ${x + 280} ${y + 10} ${x + 150} ${y + 40} Z`} fill="#F4F0F8" />
    </g>
  );
};

// Foto de recuerdo
const Foto: React.FC<{ readonly x: number; readonly y: number; readonly c: string; readonly op?: number; readonly r?: number }> = ({ x, y, c, op = 1, r = 0 }) => (
  <g opacity={op} transform={`rotate(${r} ${x} ${y})`}>
    <rect x={x - 60} y={y - 50} width={120} height={100} rx={6} fill="#F4F0E8" />
    <rect x={x - 50} y={y - 40} width={100} height={70} fill={c} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <g transform={`translate(0 ${-20 * Math.sin(t * 2)})`}>
      <Alas x={540} y={1000} t={t} />
      <Reloj x={540} y={1000} r={160} frac={(t * 0.8) % 1} />
    </g>
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el tiempo vuela?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.nino], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. De niño las vacaciones eran eternas; ahora un año se pasa volando + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nino, T.reloj], [1, 1.05])}>
      <g opacity={aparece(t, T.nino)}>
        <Persona x={200} y={960} s={0.6} color="#5A8AC8" />
        <rect x={290} y={880} width={600 * interpolate(t, [T.nino, T.eternas + 0.5], [0, 1], clamp)} height={40} rx={20} fill={C.cyan} />
        <Texto x={590} y={990} size={32} color={C.cyan} op={aparece(t, T.eternas)}>
          vacaciones eternas
        </Texto>
      </g>
      <g opacity={aparece(t, T.volando - 0.3)}>
        <Persona x={200} y={1280} s={0.8} />
        <rect x={290} y={1200} width={160} height={40} rx={20} fill={C.yellow} />
        <Texto x={590} y={1310} size={32} color={C.yellow}>
          un año, volando
        </Texto>
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.reloj} texto="cómo hacer que dure más: al final" />
    </Lienzo>
  );
};

// C. El cerebro no tiene reloj para el pasado: lo calcula por la cantidad de recuerdos nuevos
export const SinReloj: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.reloj, T.nino2], [1, 1.05])}>
      <Reloj x={540} y={820} r={130} frac={0.3} op={aparece(t, T.reloj)} />
      <Cruz x={540} y={820} s={110} op={aparece(t, T.reloj + 0.4)} />
      <Texto x={540} y={1040} size={36} color={C.white} op={aparece(t, T.recuerdas)}>
        mide el pasado contando…
      </Texto>
      {new Array(6).fill(0).map((_, i) => (
        <Foto key={i} x={240 + i * 120} y={1220} c={["#6AC8FF", "#3DD68C", C.yellow, C.orange, "#FF8AD8", "#8A5CC8"][i]} r={(i % 2 ? 1 : -1) * 6} op={aparece(t, T.cantidad + i * 0.12)} />
      ))}
      <Texto x={540} y={1380} size={40} color={C.yellow} op={aparece(t, T.cantidad)}>
        recuerdos nuevos
      </Texto>
    </Lienzo>
  );
};

// D. De niño todo era nuevo: primer día de clases, primer viaje… muchísimos recuerdos
export const Nino: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.floor(interpolate(t, [T.nino2, T.muchisimos + 0.6], [0, 20], clamp));
  const cols = ["#6AC8FF", "#3DD68C", C.yellow, C.orange, "#FF8AD8", "#8A5CC8"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nino2, T.adulto], [1, 1.05])}>
        <Texto x={540} y={650} size={38} color={C.cyan} op={aparece(t, T.nino2)}>
          de niño: todo es nuevo
        </Texto>
        {new Array(20).fill(0).map((_, i) => (
          <Foto key={i} x={180 + (i % 5) * 180} y={800 + Math.floor(i / 5) * 140} c={cols[i % 6]} r={((i * 7) % 11) - 5} op={i < n ? 1 : 0} />
        ))}
        <Texto x={300} y={1440} size={30} color={C.white} op={aparece(t, T.clases)}>
          primer día de clases
        </Texto>
        <Texto x={780} y={1440} size={30} color={C.white} op={aparece(t, T.viaje)}>
          primer viaje
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.muchisimos} x={540} y={1000} tam={90} color={C.yellow} />
    </>
  );
};

// E. De adulto los días se parecen: guardas menos; al mirar atrás parece que pasó poco tiempo
export const Adulto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.adulto, T.cinco], [1, 1.05])}>
      <Texto x={540} y={650} size={38} color={C.grey} op={aparece(t, T.adulto)}>
        de adulto: rutina
      </Texto>
      {new Array(7).fill(0).map((_, i) => (
        <g key={i} opacity={aparece(t, T.rutina + i * 0.08)}>
          <rect x={150 + i * 112} y={760} width={92} height={110} rx={12} fill="#2A2448" stroke="#5A5288" strokeWidth={3} />
          <rect x={170 + i * 112} y={790} width={52} height={14} fill={C.grey} />
          <rect x={170 + i * 112} y={820} width={40} height={14} fill={C.grey} />
        </g>
      ))}
      {[0, 1].map((i) => (
        <Foto key={i} x={420 + i * 240} y={1060} c={i ? C.orange : "#6AC8FF"} r={i ? 5 : -5} op={aparece(t, T.menos)} />
      ))}
      <Texto x={540} y={1200} size={34} color={C.white} op={aparece(t, T.menos)}>
        guardas menos recuerdos
      </Texto>
      <Texto x={540} y={1380} size={38} color={C.yellow} op={aparece(t, T.poco)}>
        parece que pasó poco tiempo
      </Texto>
    </Lienzo>
  );
};

// F. A los cinco años, un año era una quinta parte de tu vida
export const Quinta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.quinta - 0.2, T.quinta + 0.6], [0, 1], clamp);
  const arco = (frac: number, r: number, cx: number, cy: number) => {
    const a = frac * Math.PI * 2 - Math.PI / 2;
    return `M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r} Z`;
  };
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cinco, T.alargarlo], [1, 1.05])}>
        <g opacity={aparece(t, T.cinco)}>
          <circle cx={300} cy={1000} r={170} fill="#2A2448" />
          <path d={arco(0.2 * k + 0.0001, 170, 300, 1000)} fill={C.yellow} />
          <Texto x={300} y={1250} size={34} color={C.yellow}>
            a los 5: 1/5
          </Texto>
        </g>
        <g opacity={aparece(t, T.quinta + 0.6)}>
          <circle cx={780} cy={1000} r={170} fill="#2A2448" />
          <path d={arco(0.025, 170, 780, 1000)} fill={C.cyan} />
          <Texto x={780} y={1250} size={34} color={C.cyan}>
            a los 40: 1/40
          </Texto>
        </g>
        <Texto x={540} y={720} size={36} color={C.white} op={aparece(t, T.cinco)}>
          un año, en proporción a tu vida
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.quinta} x={300} y={1000} r={220} color={C.yellow} />
    </>
  );
};

// G. Para alargarlo: haz cosas nuevas; viaja, aprende, cambia la rutina
export const Alargar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tips: [string, number, string][] = [
    ["viaja", T.viaja, "#6AC8FF"],
    ["aprende", T.aprende, "#3DD68C"],
    ["cambia la rutina", T.cambia, C.yellow],
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.alargarlo, T.eso], [1, 1.05])}>
      <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.alargarlo)}>
        haz cosas nuevas
      </Texto>
      {tips.map(([txt, d, col], i) => (
        <g key={i} opacity={aparece(t, d)}>
          <rect x={220} y={780 + i * 180} width={640} height={130} rx={30} fill={C.card} stroke={col} strokeWidth={5} />
          <Texto x={540} y={860 + i * 180} size={44} color={col}>
            {txt}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// H. Cierre: por eso el tiempo vuela (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
