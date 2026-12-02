import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cigarras/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Magicicada: ciclos de 13 y 17 años; saciedad de depredadores; hipótesis de los números primos.
export const T = {
  diecisiete: 0.80, // diecisiete
  estados: 2.80, // Estados
  millones: 5.38, // millones
  tiempo: 6.98, // tiempo
  final: 8.00, // final
  periodicas: 10.84, // periódicas
  tierra2: 12.95, // tierra
  trece: 13.31, // trece
  savia: 15.20, // savia
  juntas: 17.67, // juntas
  cantan: 19.34, // cantan
  mueren: 20.66, // mueren
  estrategia: 23.24, // estrategia
  pajaros: 25.09, // pájaros
  truco2: 28.07, // truco
  primos: 30.40, // primos
  dividen: 31.42, // dividen
  cinco: 34.98, // cinco
  ochenta: 37.42, // ochenta
  eso: 38.73, // eso
  fin: 40.44, // FIN
};

const TIERRA = "#6A4A30";

const Cigarra: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number; readonly r?: number }> = ({ x, y, s = 1, op = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op}>
    <path d="M -30 -60 Q -120 0 -40 90 Q 0 40 -10 -40 Z" fill="#BFE8FF" opacity={0.6} />
    <path d="M 30 -60 Q 120 0 40 90 Q 0 40 10 -40 Z" fill="#BFE8FF" opacity={0.6} />
    <ellipse cx={0} cy={10} rx={26} ry={60} fill="#2A2A2A" />
    <circle cx={0} cy={-55} r={24} fill="#2A2A2A" />
    <circle cx={-18} cy={-62} r={9} fill={C.red} />
    <circle cx={18} cy={-62} r={9} fill={C.red} />
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Cigarra x={540} y={1050} s={2.4} />
    <Texto x={540} y={1400} size={80} color={C.yellow}>
      17
    </Texto>
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esperan diecisiete años?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.estados], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. En el este de EE. UU. salen de la tierra millones de cigarras a la vez + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.millones - 0.3, T.tiempo + 0.4], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.estados, T.periodicas], [1, 1.05])}>
      <rect x={-60} y={1180} width={1200} height={340} fill={TIERRA} />
      {new Array(24).fill(0).map((_, i) => (
        <Cigarra key={i} x={80 + random(`c${i}`) * 920} y={1180 - random(`cy${i}`) * 500 * k} s={0.5} r={(random(`cr${i}`) - 0.5) * 60} op={k > random(`co${i}`) ? 1 : 0} />
      ))}
      <Tarjeta x={290} y={620} w={500} h={100} op={aparece(t, T.estados - 0.1)}>
        <Texto x={540} y={685} size={38} color={C.white}>
          este de EE. UU.
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.periodicas} texto="el truco de los números: al final" />
    </Lienzo>
  );
};

// C. Cigarras periódicas: sus crías viven bajo tierra 13 o 17 años chupando savia de las raíces
export const Subsuelo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.periodicas, T.juntas], [1, 1.05])}>
        <rect x={-60} y={760} width={1200} height={760} fill={TIERRA} />
        <rect x={-60} y={700} width={1200} height={60} fill="#3A7A3A" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${250 + i * 290} 760 Q ${230 + i * 290} 960 ${270 + i * 290} 1200 M ${250 + i * 290} 900 Q ${320 + i * 290} 980 ${360 + i * 290} 1100`} stroke="#C8A070" strokeWidth={12} fill="none" opacity={aparece(t, T.savia)} />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={aparece(t, T.tierra2)} transform={`translate(${280 + i * 290} 1150)`}>
            <ellipse cx={0} cy={0} rx={40} ry={24} fill="#E8D8A8" />
            <circle cx={-34} cy={-4} r={16} fill="#E8D8A8" />
          </g>
        ))}
        <Tarjeta x={240} y={600} w={600} h={100} op={aparece(t, T.periodicas - 0.1)}>
          <Texto x={540} y={665} size={40} color={C.yellow}>
            cigarras periódicas
          </Texto>
        </Tarjeta>
        <Cifra x={540} y={1380} texto="13 o 17 años" sub="bajo tierra" op={aparece(t, T.trece - 0.2)} w={520} />
      </Lienzo>
      <Destello t={t} d={T.trece} x={540} y={1360} tam={70} color={C.yellow} />
    </>
  );
};

// D. Salen todas juntas en pocas noches, cantan, se aparean y mueren en unas semanas
export const Salen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const muere = aparece(t, T.mueren);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.juntas, T.estrategia], [1, 1.05])}>
        <rect x={-60} y={1240} width={1200} height={280} fill={TIERRA} />
        {new Array(18).fill(0).map((_, i) => (
          <Cigarra key={i} x={100 + (i % 6) * 175} y={760 + Math.floor(i / 6) * 160} s={0.55} op={aparece(t, T.juntas + i * 0.03) * (1 - 0.7 * muere)} />
        ))}
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={540} cy={920} r={150 + i * 90 + ((t * 120) % 90)} fill="none" stroke={C.yellow} strokeWidth={5} opacity={aparece(t, T.cantan) * (1 - muere) * (0.7 - i * 0.2)} />
        ))}
        <Texto x={540} y={1380} size={34} color={C.white} op={aparece(t, T.cantan)}>
          cantan, se aparean…
        </Texto>
        <Texto x={540} y={1450} size={32} color={C.grey} op={muere}>
          …y mueren en semanas
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Salir a la vez: los pájaros se llenan y no pueden comérselas a todas
export const Estrategia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.estrategia, T.truco2], [1, 1.05])}>
      {new Array(24).fill(0).map((_, i) => (
        <Cigarra key={i} x={100 + (i % 8) * 125} y={1050 + Math.floor(i / 8) * 120} s={0.4} op={i < 3 && t > T.pajaros + 0.5 ? 0 : 1} />
      ))}
      <g opacity={aparece(t, T.pajaros)} transform="translate(540 780)">
        <ellipse cx={0} cy={0} rx={120} ry={90} fill="#5A7AC8" />
        <circle cx={-90} cy={-50} r={50} fill="#5A7AC8" />
        <path d="M -140 -50 L -180 -40 L -140 -30 Z" fill={C.orange} />
        <circle cx={-100} cy={-60} r={8} fill="#1A1A1A" />
        <Texto x={0} y={-130} size={36} color={C.white}>
          ¡lleno!
        </Texto>
      </g>
      <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.pajaros + 0.6)}>
        hay demasiadas para comérselas
      </Texto>
    </Lienzo>
  );
};

// F. 13 y 17 son primos; un depredador cada 5 años solo coincidiría cada 85
export const Primos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.cinco, T.ochenta + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco2, T.eso], [1, 1.06])}>
        <Texto x={540} y={680} size={44} color={C.yellow} op={aparece(t, T.primos)}>
          13 y 17: números primos
        </Texto>
        <Texto x={540} y={760} size={28} color={C.white} op={aparece(t, T.dividen)}>
          solo se dividen entre 1 y sí mismos
        </Texto>
        <line x1={120} y1={1060} x2={960} y2={1060} stroke={C.grey} strokeWidth={4} opacity={aparece(t, T.cinco)} />
        {[17, 34, 51, 68, 85].map((y, i) => (
          <g key={y} opacity={k * 5 > i ? 1 : 0}>
            <circle cx={120 + (840 * y) / 85} cy={1010} r={18} fill={C.yellow} />
            <Texto x={120 + (840 * y) / 85} y={980} size={24} color={C.yellow}>
              {String(y)}
            </Texto>
          </g>
        ))}
        {new Array(17).fill(0).map((_, i) => (
          <circle key={i} cx={120 + (840 * (i + 1) * 5) / 85} cy={1110} r={12} fill={C.red} opacity={k * 17 > i ? 1 : 0} />
        ))}
        <Texto x={240} y={1180} size={26} color={C.red} op={aparece(t, T.cinco)}>
          depredador: cada 5
        </Texto>
        <circle cx={960} cy={1060} r={60} fill="none" stroke={C.white} strokeWidth={6} opacity={aparece(t, T.ochenta)} />
        <Cifra x={540} y={1380} texto="cada 85 años" op={aparece(t, T.ochenta)} w={520} />
      </Lienzo>
      <Onda t={t} d={T.ochenta} x={960} y={1060} r={140} color={C.white} />
    </>
  );
};

// G. Cierre: por eso esperan diecisiete años (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
