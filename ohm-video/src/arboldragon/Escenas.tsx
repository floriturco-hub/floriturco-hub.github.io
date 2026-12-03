import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arboldragon/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Dracaena cinnabari (Socotra, Yemen): resina roja («sangre de dragón») usada como tinte,
// medicina y barniz; copa en paraguas que da sombra a las raíces y capta niebla; ~un tercio de la flora de Socotra es endémica.
export const T = {
  yemen: 2.69, // Yemen
  paraguas: 4.36, // paraguas
  resina: 6.98, // resina
  final: 9.09, // final
  dragon: 12.51, // dragón
  socotra: 13.74, // Socotra
  separada: 16.36, // separada
  tercio: 18.04, // tercio
  tinte: 22.76, // tinte
  barniz: 24.44, // barniz
  yp: 25.31, // ¿Y
  copa: 27.49, // copa
  sombra: 28.80, // sombra
  niebla: 33.96, // niebla
  tronco: 36.44, // tronco
  eso: 37.20, // Así
  fin: 39.13, // FIN
};

const CIELO = "#9AC8E0";
const TIERRA = "#C8A878";
const SANGRE = "#B81A1A";

// Árbol de sangre de dragón: tronco grueso, ramas en abanico y copa en paraguas
const Dragon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 0 L -30 -220 L 30 -220 L 40 0 Z" fill="#9A8A7A" />
    {[-150, -90, -30, 30, 90, 150].map((dx, i) => (
      <path key={dx} d={`M 0 -210 Q ${dx * 0.4} -280 ${dx} -330`} stroke="#9A8A7A" strokeWidth={22 - Math.abs(i - 2.5) * 2} fill="none" strokeLinecap="round" />
    ))}
    <path d={`M -300 -320 Q 0 ${-480 + 4 * Math.sin(t * 2)} 300 -320 Q 0 -360 -300 -320 Z`} fill="#3A7A3A" />
    <path d="M -300 -320 Q 0 -360 300 -320" stroke="#2A5A2A" strokeWidth={8} fill="none" />
  </g>
);

const Paisaje: React.FC = () => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1360} width={1200} height={160} fill={TIERRA} />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Paisaje />
    <Dragon x={540} y={1370} s={1.4} t={t} />
    <ellipse cx={560} cy={1150 + ((t * 120) % 200)} rx={9} ry={14} fill={SANGRE} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un árbol que sangra rojo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.yemen], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En una isla de Yemen, árboles con forma de paraguas que sueltan resina roja + bucle abierto (por qué esa forma)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const gota = interpolate(t, [T.resina, T.resina + 1.4], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.yemen, T.dragon], [1, 1.05])}>
      <Paisaje />
      <Dragon x={540} y={1370} s={1.2} t={t} />
      <g opacity={aparece(t, T.resina)}>
        <path d="M 520 1160 L 560 1150" stroke="#5A3A2A" strokeWidth={6} />
        <path d={`M 540 1160 L 540 ${1160 + 180 * gota}`} stroke={SANGRE} strokeWidth={12} strokeLinecap="round" />
        <circle cx={540} cy={1160 + 180 * gota + 10} r={12} fill={SANGRE} />
      </g>
      <Texto x={540} y={650} size={46} color="#1A2A3A" op={aparece(t, T.yemen)}>
        una isla de Yemen
      </Texto>
      <Texto x={540} y={760} size={40} color="#1A2A3A" op={aparece(t, T.paraguas) * (1 - aparece(t, T.resina))}>
        forma de paraguas
      </Texto>
      <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.resina)}>
        <Texto x={540} y={1466} size={40} color={C.red}>
          resina roja como sangre
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.dragon} texto="por qué tiene esa forma: al final" />
    </Lienzo>
  );
};

// C. Socotra: millones de años separada del continente; un tercio de sus plantas no existen en otro lugar
export const Socotra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dragon, T.tinte], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A6A9A" />
      <path d="M -60 600 L 600 600 Q 500 760 300 820 Q 120 880 -60 860 Z" fill="#C8A878" opacity={aparece(t, T.separada)} />
      <Texto x={200} y={720} size={34} color="#3A2A1A" op={aparece(t, T.separada)}>
        continente
      </Texto>
      <path d="M 520 1100 Q 640 1020 860 1060 Q 960 1100 900 1160 Q 700 1200 540 1170 Z" fill={TIERRA} />
      <Dragon x={700} y={1110} s={0.25} t={t} />
      <Texto x={710} y={1250} size={40} color={C.white} op={aparece(t, T.dragon)}>
        Socotra
      </Texto>
      <Texto x={540} y={650} size={42} color={C.white} op={aparece(t, T.dragon) * (1 - aparece(t, T.separada))}>
        árbol de sangre de dragón
      </Texto>
      <Cifra x={540} y={1420} texto="1/3" sub="de sus plantas, únicas" op={aparece(t, T.tercio)} />
    </Lienzo>
  );
};

// D. Su resina roja se usó como tinte, medicina y barniz
export const Usos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const usos = ["tinte", "medicina", "barniz"];
  return (
    <Lienzo zoom={interpolate(t, [T.tinte, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A1A1A" />
      <g transform="translate(540 820)">
        <path d="M -60 -80 L 60 -80 L 80 80 L -80 80 Z" fill="#E8E0D0" opacity={0.85} />
        <rect x={-70} y={-10} width={140} height={86} fill={SANGRE} />
      </g>
      {usos.map((u, i) => (
        <Tarjeta key={u} x={190} y={1000 + i * 140} w={700} h={110} op={aparece(t, i === 2 ? T.barniz : T.tinte + i * 0.8)}>
          <Texto x={540} y={1072 + i * 140} size={44} color={C.yellow}>
            {u}
          </Texto>
        </Tarjeta>
      ))}
    </Lienzo>
  );
};

// E. ¿Y esa forma? La copa densa da sombra a sus raíces y el suelo pierde menos agua; las hojas atrapan la niebla
export const Forma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Paisaje />
        <circle cx={900} cy={680} r={60} fill={C.yellow} />
        <g opacity={aparece(t, T.sombra)}>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={760 + i * 60} y1={720} x2={500 + i * 100} y2={1020} stroke={C.yellow} strokeWidth={4} opacity={0.6} />
          ))}
          <ellipse cx={540} cy={1380} rx={300} ry={30} fill="#3A2A1A" opacity={0.45} />
        </g>
        <Dragon x={540} y={1370} s={1.3} t={t} />
        <g opacity={aparece(t, T.niebla)}>
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={((t * 60 + i * 150) % 1200) - 60} cy={860 + (i % 3) * 30} r={40} fill="#FFFFFF" opacity={0.35} />
          ))}
          {[-1, 1].map((sg) => {
            const f = (t * 0.6 + (sg > 0 ? 0.5 : 0)) % 1;
            return <circle key={sg} cx={540 + sg * interpolate(f, [0, 1], [260, 20])} cy={interpolate(f, [0, 1], [950, 1100])} r={10} fill="#7FD0FF" />;
          })}
        </g>
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.yp)}>
          ¿y esa forma?
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.sombra) * (1 - aparece(t, T.niebla))}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            sombra para sus raíces
          </Texto>
        </Tarjeta>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.tronco)}>
          <Texto x={540} y={1466} size={40} color={C.cyan}>
            la niebla baja al tronco
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.copa} x={540} y={940} r={320} color={C.white} />
      <Destello t={t} d={T.tronco} x={540} y={1100} tam={80} color={C.cyan} />
    </>
  );
};

// F. Cierre: así es el árbol que sangra rojo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
