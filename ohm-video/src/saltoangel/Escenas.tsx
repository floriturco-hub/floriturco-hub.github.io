import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/saltoangel/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Salto Ángel (Kerepakupai Merú), Auyantepuy: 979 m; Jimmie Angel aterrizó en 1937.
export const T = {
  cascada: 0.29, // cascada
  venezuela: 2.11, // Venezuela
  suelo: 6.04, // suelo
  final: 6.91, // final
  angel: 10.69, // Ángel
  alta: 12.22, // alta
  canaima: 14.04, // Canaima
  tepuy: 17.31, // tepuy
  novecientos: 18.47, // novecientos
  eiffel: 21.89, // Eiffel
  seca: 23.20, // seca
  delgado: 24.44, // delgado
  viento: 26.98, // viento
  evapora: 28.58, // evapora
  niebla: 30.84, // niebla
  avion2: 31.86, // avión
  y1937: 32.73, // 1937
  jimmie: 34.91, // Jimmie
  atascada: 37.91, // atascada
  once: 39.74, // once
  asi: 40.73, // Así
  fin: 42.76, // FIN
};

const ROCA = "#7A5A4A";

// Tepuy con cascada; niebla = 0..1 (el chorro se deshace abajo)
const Tepuy: React.FC<{ readonly t: number; readonly niebla?: number; readonly grosor?: number; readonly avion?: number }> = ({ t, niebla = 0.5, grosor = 1, avion = 0 }) => (
  <g>
    <path d="M 60 1520 L 120 700 L 820 680 L 900 1520 Z" fill={ROCA} />
    <path d="M 120 700 L 820 680 L 830 720 L 110 740 Z" fill="#3A6A3A" />
    <path d={`M 560 700 Q ${570 + 10 * Math.sin(t * 3)} 1000 ${560 + 30 * niebla} ${1360 - 300 * niebla}`} stroke="#E8F4FF" strokeWidth={30 * grosor} fill="none" strokeLinecap="round" opacity={0.9} />
    {new Array(14).fill(0).map((_, i) => {
      const u = (t * 0.5 + random(`n${i}`)) % 1;
      return <circle key={i} cx={560 + (random(`nx${i}`) - 0.5) * 300 * niebla + 40 * u} cy={1360 - 300 * niebla + u * 200} r={30 + 40 * u} fill="#FFFFFF" opacity={0.35 * niebla * (1 - u)} />;
    })}
    <g opacity={avion} transform="translate(300 670)">
      <path d="M -60 0 L 60 0 L 70 -10 L -50 -14 Z" fill="#C8C8D8" />
      <path d="M -10 -10 L -40 -40 L 20 -40 L 20 -10 Z" fill="#A8A8B8" />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Tepuy t={t} niebla={1} />
    <Texto x={900} y={640} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿una cascada que no cae?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.venezuela], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#E8F4FF" />
    </>
  );
};

// B. En Venezuela, tan alta que a veces el agua no llega al suelo + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.venezuela, T.angel], [1, 1.05])}>
      <Tepuy t={t} niebla={interpolate(t, [T.suelo - 0.4, T.suelo + 0.6], [0, 1], clamp)} />
      <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.suelo)}>
        el agua no llega al suelo
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.angel} texto="qué pasó con el avión del nombre: al final" />
    </Lienzo>
  );
};

// C. El Salto Ángel: la cascada más alta del mundo, en Canaima
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.angel, T.tepuy], [1, 1.05])}>
        <Tepuy t={t} niebla={0.6} />
        <Tarjeta x={240} y={560} w={600} h={110} op={aparece(t, T.angel - 0.1)}>
          <Texto x={540} y={630} size={50} color={C.yellow}>
            Salto Ángel
          </Texto>
        </Tarjeta>
        <Tarjeta x={190} y={1300} w={700} h={150} op={aparece(t, T.alta)}>
          <Texto x={540} y={1365} size={36} color={C.white}>
            la cascada más alta del mundo
          </Texto>
          <Texto x={540} y={1420} size={30} color={C.cyan} op={aparece(t, T.canaima)}>
            parque nacional Canaima
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.angel} x={540} y={620} tam={80} color={C.yellow} />
    </>
  );
};

const Eiffel: React.FC<{ readonly x: number; readonly y: number; readonly h: number; readonly op?: number }> = ({ x, y, h, op = 1 }) => (
  <g opacity={op}>
    <path d={`M ${x - h * 0.25} ${y} L ${x} ${y - h} L ${x + h * 0.25} ${y} Z`} fill="none" stroke="#C8A060" strokeWidth={6} />
    <line x1={x - h * 0.15} y1={y - h * 0.4} x2={x + h * 0.15} y2={y - h * 0.4} stroke="#C8A060" strokeWidth={6} />
  </g>
);

// D. Cae desde un tepuy (montaña plana) y mide 979 m: casi tres veces la Torre Eiffel
export const Altura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tepuy, T.seca], [1, 1.05])}>
      <path d="M 100 1420 L 160 700 L 640 690 L 700 1420 Z" fill={ROCA} opacity={aparece(t, T.tepuy - 0.2)} />
      <Texto x={400} y={660} size={34} color="#5AC85A" op={aparece(t, T.tepuy)}>
        tepuy: montaña plana
      </Texto>
      <g opacity={aparece(t, T.novecientos - 0.2)}>
        <line x1={760} y1={700} x2={760} y2={1420} stroke={C.yellow} strokeWidth={6} />
        <Texto x={900} y={1060} size={44} color={C.yellow}>
          979 m
        </Texto>
      </g>
      {[0, 1, 2].map((i) => (
        <Eiffel key={i} x={890} y={1420 - i * 245} h={240} op={aparece(t, T.eiffel + i * 0.15)} />
      ))}
      <Texto x={430} y={1470} size={30} color="#C8A060" op={aparece(t, T.eiffel)}>
        casi 3 torres Eiffel
      </Texto>
    </Lienzo>
  );
};

// E. En temporada seca el chorro es delgado; el viento lo deshace, se evapora y llega abajo como niebla
export const Niebla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.seca, T.avion2], [1, 1.05])}>
        <Tepuy t={t} niebla={interpolate(t, [T.viento, T.niebla + 0.5], [0.2, 1], clamp)} grosor={interpolate(t, [T.delgado - 0.3, T.delgado + 0.5], [1, 0.4], clamp)} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${-40 + ((t * 220 + i * 300) % 1200)} ${1000 + i * 90} q 40 -20 80 0 q 40 20 80 0`} stroke="#BFE8FF" strokeWidth={6} fill="none" opacity={aparece(t, T.viento)} />
        ))}
        <Texto x={540} y={1460} size={36} color="#FFFFFF" op={aparece(t, T.niebla)}>
          llega abajo como niebla
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.niebla} x={560} y={1200} r={240} color="#FFFFFF" />
    </>
  );
};

// F. 1937: Jimmie Angel aterrizó en la cima; la avioneta se atascó y bajó caminando once días
export const Avion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.avion2, T.asi], [1, 1.06])}>
        <Tepuy t={t} niebla={0.6} avion={aparece(t, T.jimmie)} />
        <Cifra x={540} y={900} texto="1937" sub="Jimmie Angel" op={aparece(t, T.y1937 - 0.2)} w={420} />
        <Texto x={300} y={620} size={30} color={C.red} op={aparece(t, T.atascada)}>
          ¡atascada!
        </Texto>
        <g opacity={aparece(t, T.once - 0.3)}>
          <Persona x={220 + 40 * ((t - T.once) % 2)} y={1460} s={0.5} />
          <Texto x={540} y={1460} size={40} color={C.yellow}>
            11 días a pie
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.atascada} x={300} y={660} tam={60} color={C.red} />
    </>
  );
};

// G. Cierre: así es la cascada que no cae (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
