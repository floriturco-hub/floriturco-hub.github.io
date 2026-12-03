import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/riotinto/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Río Tinto (Huelva): agua ácida con hierro, microbios extremos, análogo de Marte para la NASA.
export const T = {
  huelva: 2.33, // Huelva
  rojo: 3.49, // rojo
  final: 5.16, // final
  tinto: 8.00, // Tinto
  acidas: 9.89, // ácidas
  limon: 10.91, // limón
  hierro: 12.33, // hierro
  color: 13.82, // color
  mina: 15.78, // mina
  natural: 19.64, // natural
  disuelve: 20.69, // disuelve
  azufre: 22.40, // azufre
  vida: 24.95, // vida
  microbios: 25.53, // microbios
  comen: 26.62, // comen
  yn: 27.27, // ¿Y
  marte2: 30.98, // Marte
  minerales: 31.56, // minerales
  buscar: 34.04, // buscar
  planetas: 34.98, // planetas
  eso: 35.85, // eso
  fin: 37.89, // FIN
};

const ROJO = "#B8301E";
const OCRE = "#C8742A";

// Paisaje: tierra ocre con un río rojo serpenteante
const Rio: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op}>
    <rect x={-60} y={560} width={1200} height={960} fill={OCRE} />
    <path d="M 300 560 C 100 760 800 860 560 1040 C 320 1220 900 1300 700 1520" stroke="#7A3A1A" strokeWidth={190} fill="none" />
    <path d="M 300 560 C 100 760 800 860 560 1040 C 320 1220 900 1300 700 1520" stroke={ROJO} strokeWidth={150} fill="none" />
    <path d="M 300 560 C 100 760 800 860 560 1040 C 320 1220 900 1300 700 1520" stroke="#E25A3A" strokeWidth={8} strokeDasharray="30 60" strokeDashoffset={-t * 80} fill="none" opacity={0.7} />
  </g>
);

const Marte: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly op?: number }> = ({ x, y, r, op = 1 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill="#C1502E" filter="url(#brillo)" />
    <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#9A3A20" />
    <circle cx={x + r * 0.35} cy={y + r * 0.25} r={r * 0.12} fill="#9A3A20" />
    <ellipse cx={x} cy={y - r * 0.85} rx={r * 0.35} ry={r * 0.1} fill="#F4E8E0" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Rio t={t} />
    <Marte x={820} y={720} r={110} />
    <Texto x={540} y={1150} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un río de Marte en España?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.huelva], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.7} color={ROJO} />
    </>
  );
};

// B. En Huelva corre un río rojo como la sangre + bucle abierto (la NASA)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.huelva, T.tinto], [1, 1.05])}>
      <Rio t={t} />
      <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.huelva)}>
        <Texto x={540} y={672} size={44} color={C.yellow}>
          Huelva, España
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.tinto} texto="por qué lo estudia la NASA: al final" />
    </Lienzo>
  );
};

// C. Río Tinto: aguas ácidas como el limón y cargadas de hierro disuelto (el color)
export const Acido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ph = interpolate(t, [T.acidas, T.limon + 0.5], [7, 2], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tinto, T.mina], [1, 1.05])}>
        <Rio t={t} op={0.45} />
        <Tarjeta x={240} y={600} w={600} h={120} op={aparece(t, T.tinto)}>
          <Texto x={540} y={678} size={56} color={C.yellow}>
            río Tinto
          </Texto>
        </Tarjeta>
        <Medidor x={240} y={800} w={600} valor={1 - (ph - 1) / 7} color="#FF5A3A" etiqueta={`pH ${ph.toFixed(1)}`} op={aparece(t, T.acidas)} />
        <g opacity={aparece(t, T.limon)} transform="translate(540 1050)">
          <ellipse cx={0} cy={0} rx={120} ry={90} fill="#F4E040" />
          <ellipse cx={0} cy={0} rx={95} ry={68} fill="#FAF0A0" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={0} y1={0} x2={95 * Math.cos((i * Math.PI) / 3)} y2={68 * Math.sin((i * Math.PI) / 3)} stroke="#E8D030" strokeWidth={5} />
          ))}
        </g>
        <g opacity={aparece(t, T.hierro)}>
          <Cifra x={540} y={1330} texto="Fe" sub="hierro disuelto" color="#FF8A5A" />
        </g>
      </Lienzo>
      <Destello t={t} d={T.hierro} x={540} y={1300} tam={80} color="#FF8A5A" />
    </>
  );
};

// D. Mina 5.000 años, pero la química es natural: el agua disuelve rocas con hierro y azufre
export const Natural: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mina, T.vida], [1, 1.05])}>
      <g opacity={aparece(t, T.mina) * (1 - aparece(t, T.natural))}>
        <Cifra x={540} y={900} texto="5.000 años" sub="de minería" color={C.yellow} />
        <path d="M 400 1150 L 540 1050 L 680 1150 Z" fill="#6A4A3A" />
        <rect x={470} y={1100} width={140} height={120} fill="#2A1A10" />
      </g>
      <g opacity={aparece(t, T.natural)}>
        <Texto x={540} y={640} size={46} color="#3DFFA6">
          ¡química natural!
        </Texto>
        {[0, 1, 2].map((i) => (
          <polygon key={i} points="0,-70 70,-20 50,60 -50,60 -70,-20" fill={i === 1 ? "#C8A020" : "#7A5A3A"} transform={`translate(${300 + i * 240} 1250)`} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx={240 + i * 85} cy={1000 + 120 * ((t * 0.8 + i * 0.2) % 1)} r={14} fill="#4AA0F0" opacity={aparece(t, T.disuelve)} />
        ))}
        <Texto x={300} y={1380} size={34} color={C.white} op={aparece(t, T.disuelve)}>
          hierro
        </Texto>
        <Texto x={540} y={1380} size={34} color="#F4D040" op={aparece(t, T.azufre)}>
          azufre
        </Texto>
        <Texto x={780} y={1380} size={34} color={C.white} op={aparece(t, T.disuelve)}>
          rocas
        </Texto>
      </g>
    </Lienzo>
  );
};

const Microbio: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly i: number }> = ({ x, y, t, i }) => (
  <g transform={`translate(${x + 20 * Math.sin(t * 1.5 + i)} ${y + 15 * Math.cos(t * 1.2 + i)}) rotate(${(i * 47) % 180})`}>
    <rect x={-40} y={-16} width={80} height={32} rx={16} fill="#3DFFA6" opacity={0.85} />
    <path d="M 40 0 q 20 -14 40 0" stroke="#3DFFA6" strokeWidth={4} fill="none" />
  </g>
);

// E. Lleno de vida: microbios extremos que comen hierro
export const Vida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vida, T.yn], [1, 1.06])}>
        <circle cx={540} cy={1020} r={400} fill="#3A0E0A" stroke={C.cyan} strokeWidth={8} />
        <g opacity={aparece(t, T.microbios)}>
          {Array.from({ length: 7 }, (_, i) => (
            <Microbio key={i} x={540 + 250 * Math.cos(i * 0.9)} y={1020 + 250 * Math.sin(i * 0.9)} t={t} i={i} />
          ))}
        </g>
        <g opacity={aparece(t, T.comen)}>
          {Array.from({ length: 10 }, (_, i) => (
            <circle key={i} cx={540 + 330 * Math.cos(i * 0.63 + t * 0.4)} cy={1020 + 330 * Math.sin(i * 0.63 + t * 0.4)} r={10} fill="#FF8A5A" />
          ))}
        </g>
        <Tarjeta x={240} y={590} w={600} h={100} op={aparece(t, T.vida)}>
          <Texto x={540} y={656} size={42} color="#3DFFA6">
            ¡lleno de vida!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.microbios} x={540} y={1020} r={380} color="#3DFFA6" />
    </>
  );
};

// F. ¿Y la NASA? En Marte hay minerales parecidos: aquí prueban cómo buscar vida en otros planetas
export const Nasa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yn, T.eso], [1, 1.06])}>
        <Marte x={540} y={940} r={interpolate(t, [T.yn, T.marte2 + 0.5], [120, 260], clamp)} op={aparece(t, T.yn)} />
        <Texto x={540} y={630} size={44} color={C.yellow} op={aparece(t, T.minerales)}>
          minerales parecidos
        </Texto>
        <g opacity={aparece(t, T.buscar)} transform={`translate(${540 + 60 * Math.sin(t)} 1320)`}>
          <rect x={-90} y={-40} width={180} height={60} rx={10} fill="#D0D0D8" />
          {[-60, 0, 60].map((x) => (
            <circle key={x} cx={x} cy={30} r={22} fill="#3A3A44" />
          ))}
          <line x1={40} y1={-40} x2={80} y2={-110} stroke="#D0D0D8" strokeWidth={8} />
          <circle cx={80} cy={-115} r={14} fill={C.cyan} />
        </g>
        <Texto x={540} y={1460} size={38} color={C.white} op={aparece(t, T.planetas)}>
          buscar vida en otros planetas
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.marte2} x={540} y={940} n={24} color="#FF8A5A" semilla="marte" />
    </>
  );
};

// G. Cierre: por eso es un río de Marte en España (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
