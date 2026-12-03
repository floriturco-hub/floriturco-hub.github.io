import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/amsterdamcasas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Casas de Ámsterdam: inclinadas hacia la calle a propósito (polea en lo alto), estrechas por impuestos según la fachada,
// torcidas por pilotes hundidos; Singel 7, ~1 m de fachada.
export const T = {
  amsterdam: 2.62, // Ámsterdam
  inclinan: 4.07, // inclinan
  final: 5.82, // final
  proposito: 10.36, // propósito
  escaleras: 11.49, // escaleras
  polea: 15.20, // polea
  delante: 18.62, // delante
  choca: 20.14, // choca
  impuestos: 24.00, // impuestos
  otras: 26.47, // Otras
  hundiendo: 30.40, // hundiendo
  yp: 31.42, // ¿Y
  singel: 33.31, // Singel
  metro: 35.71, // metro
  eso: 37.16, // eso
  fin: 38.98, // FIN
};

const CIELO = "#9AC0E0";
const CANAL = "#2A5A6A";
const COLS = ["#7A3A2A", "#3A4A3A", "#8A5A3A", "#2A3A5A", "#6A2A2A"];

// Casa de canal con frontón; `incl` grados hacia delante (rotación con base fija), `rot` hacia el lado
const Casa: React.FC<{ readonly x: number; readonly base: number; readonly w: number; readonly h: number; readonly c: string; readonly rot?: number; readonly gancho?: number }> = ({ x, base, w, h, c, rot = 0, gancho = 0 }) => (
  <g transform={`rotate(${rot} ${x + w / 2} ${base})`}>
    <rect x={x} y={base - h} width={w} height={h} fill={c} />
    <path d={`M ${x} ${base - h} L ${x + w / 2} ${base - h - w * 0.45} L ${x + w} ${base - h} Z`} fill={c} />
    {Array.from({ length: Math.floor(h / 90) }, (_, k) => (
      <rect key={k} x={x + w * 0.2} y={base - h + 30 + k * 90} width={w * 0.6} height={50} fill="#E8E0C8" />
    ))}
    <g opacity={gancho}>
      <line x1={x + w / 2} y1={base - h - w * 0.3} x2={x + w / 2 + 50} y2={base - h - w * 0.3} stroke="#2A2A2A" strokeWidth={10} />
      <circle cx={x + w / 2 + 50} cy={base - h - w * 0.3 + 12} r={10} fill="none" stroke="#2A2A2A" strokeWidth={5} />
    </g>
  </g>
);

const Fila: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Casa key={i} x={40 + i * 200} base={1260} w={190} h={460 + (i % 2) * 80} c={COLS[i]} rot={[-3, 2, -1.5, 3, -2][i] + 0.2 * Math.sin(t + i)} />
    ))}
    <rect x={-60} y={1260} width={1200} height={260} fill={CANAL} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Fila t={t} />
    <Texto x={540} y={690} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué estas casas están torcidas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.amsterdam], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En Ámsterdam muchas casas se inclinan hacia la calle + bucle abierto (una de las más estrechas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.amsterdam, T.escaleras], [1, 1.05])}>
      <Fila t={t} />
      <Texto x={540} y={1400} size={40} color={C.white} op={aparece(t, T.amsterdam)}>
        Ámsterdam
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.escaleras} texto="una de las casas más estrechas: al final" />
    </Lienzo>
  );
};

// C. Inclinadas a propósito: escaleras estrechas, muebles por fuera con una polea; inclinada, no choca con las ventanas
export const Polea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.polea, T.choca + 0.8], [0, 1], clamp);
  const incl = aparece(t, T.delante);
  // vista de perfil: la fachada se inclina hacia la calle (derecha)
  const top = 640 + 60;
  const xFach = (y: number) => 560 + incl * 0.12 * (1240 - y);
  const yS = 1220 - 480 * sube;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.proposito, T.impuestos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <path d={`M 260 1240 L 260 ${top} L ${xFach(top)} ${top} L 560 1240 Z`} fill={COLS[0]} />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={xFach(800 + k * 110) - 14} y={780 + k * 110} width={14} height={60} fill="#E8E0C8" />
        ))}
        <line x1={xFach(top)} y1={top + 20} x2={xFach(top) + 140} y2={top + 20} stroke="#2A2A2A" strokeWidth={12} opacity={aparece(t, T.polea)} />
        <line x1={xFach(top) + 130} y1={top + 20} x2={xFach(top) + 130} y2={yS - 60} stroke="#2A2A2A" strokeWidth={3} opacity={aparece(t, T.polea)} />
        <rect x={xFach(top) + 80} y={yS - 60} width={100} height={70} fill="#A8743A" opacity={aparece(t, T.polea)} />
        <rect x={-60} y={1240} width={1200} height={280} fill="#8A8A8A" />
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.escaleras) * (1 - aparece(t, T.delante))}>
          escaleras demasiado estrechas
        </Texto>
        <g opacity={aparece(t, T.choca)}>
          <Visto x={860} y={1000} s={60} />
          <Texto x={860} y={1110} size={32} color={C.white}>
            no choca
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.proposito} x={540} y={900} tam={60} color={C.yellow} />
    </>
  );
};

// D. Estrechas porque se pagaban impuestos según el ancho de la fachada
export const Impuestos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.impuestos, T.otras], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <Casa x={140} base={1300} w={480} h={420} c={COLS[3]} />
      <Casa x={700} base={1300} w={200} h={520} c={COLS[2]} />
      <rect x={-60} y={1300} width={1200} height={220} fill="#8A8A8A" />
      <g opacity={aparece(t, T.impuestos)}>
        <line x1={140} y1={1360} x2={620} y2={1360} stroke={C.yellow} strokeWidth={6} />
        <Texto x={380} y={1430} size={44} color={C.yellow}>
          $$$
        </Texto>
        <line x1={700} y1={1360} x2={900} y2={1360} stroke={C.cyan} strokeWidth={6} />
        <Texto x={800} y={1430} size={44} color={C.cyan}>
          $
        </Texto>
      </g>
      <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.impuestos)}>
        <Texto x={540} y={666} size={38} color={C.white}>
          impuestos según el ancho
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// E. Otras se tuercen hacia los lados porque los troncos del barro se han hundido
export const Pilotes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const h = interpolate(t, [T.otras + 0.5, T.hundiendo + 0.5], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.otras, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <rect x={-60} y={1100} width={1200} height={420} fill="#4A3A2A" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={360 + i * 80} y={1100 + (i > 2 ? 60 * h * (i - 2) : 0)} width={30} height={380} fill="#A0743A" />
      ))}
      <Casa x={340} base={1100} w={400} h={420} c={COLS[4]} rot={5 * h} />
      <Texto x={540} y={1450} size={36} color={C.white} op={aparece(t, T.hundiendo)}>
        troncos que se hunden
      </Texto>
    </Lienzo>
  );
};

// F. ¿Y la más estrecha? En el canal Singel, una fachada de apenas un metro
export const Estrecha: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Casa x={180} base={1260} w={300} h={480} c={COLS[0]} />
        <Casa x={480} base={1260} w={110} h={520} c={COLS[1]} gancho={1} />
        <Casa x={590} base={1260} w={300} h={460} c={COLS[2]} />
        <rect x={-60} y={1260} width={1200} height={260} fill={CANAL} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y la más estrecha?
        </Texto>
        <g opacity={aparece(t, T.metro)}>
          <line x1={480} y1={1300} x2={590} y2={1300} stroke={C.yellow} strokeWidth={8} />
          <Cifra x={540} y={1400} texto="1 m" color={C.yellow} />
        </g>
        <Texto x={540} y={720} size={34} color={C.white} op={aparece(t, T.singel)}>
          canal Singel
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.metro} x={535} y={1000} r={200} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso estas casas están torcidas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
