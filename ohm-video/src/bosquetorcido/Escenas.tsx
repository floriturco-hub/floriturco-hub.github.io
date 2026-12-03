import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bosquetorcido/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Krzywy Las (Gryfino, Polonia): ~400 pinos plantados hacia 1930, doblados hacia el norte;
// la hipótesis más aceptada es que los doblaron de jóvenes para obtener madera curva.
export const T = {
  polonia: 2.76, // Polonia
  curva: 6.69, // curva
  final: 9.09, // final
  norte: 13.16, // norte
  altura: 14.80, // altura
  alrededor: 15.35, // Alrededor
  plantaron: 18.18, // plantaron
  nieve: 20.80, // nieve
  tanques: 21.89, // tanques
  magnetismo: 24.14, // magnetismo
  iguales: 27.71, // iguales
  yp: 28.58, // ¿Y
  mano: 30.76, // mano
  muebles: 33.45, // muebles
  guerra: 34.76, // guerra
  cortarlos: 36.29, // cortarlos
  eso: 37.38, // eso
  fin: 38.91, // FIN
};

const BOSQUE = "#1E3A2A";
const TRONCO = "#7A4A2A";

// Pino con curva en la base; `k` 0..1 = cuánto se dobla (0 recto)
const Pino: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly k?: number; readonly op?: number }> = ({ x, y, s = 1, k = 1, op = 1 }) => {
  const d = 150 * k;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <path d={`M 0 0 L 0 -50 Q 0 -140 ${d / 2} -140 Q ${d} -140 ${d} -230 L ${d} -560`} stroke={TRONCO} strokeWidth={30} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${d - 90 + i * 12} ${-400 - i * 70} L ${d} ${-520 - i * 70} L ${d + 90 - i * 12} ${-400 - i * 70} Z`} fill={["#2E6A3A", "#3A7A40", "#28603A", "#3A7A40"][i]} />
      ))}
    </g>
  );
};

const Suelo: React.FC = () => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={BOSQUE} />
    <rect x={-60} y={1400} width={1200} height={120} fill="#4A3A22" />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Suelo />
    {[0, 1, 2, 3].map((i) => (
      <Pino key={i} x={60 + i * 250} y={1420} s={1.1} k={0.95 + 0.05 * Math.sin(t * 2 + i)} />
    ))}
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué estos pinos se doblan?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.polonia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Un bosque de Polonia con ~400 pinos que se doblan en curva y suben rectos + bucle abierto (la teoría más probable)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.polonia, T.norte], [1, 1.05])}>
      <Suelo />
      {[0, 1, 2, 3].map((i) => (
        <Pino key={i} x={60 + i * 250} y={1420} s={1} k={interpolate(t, [T.curva - 0.5, T.curva + 0.6], [0, 1], clamp)} />
      ))}
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.polonia)}>
        Polonia: ~400 pinos
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.norte} texto="la teoría más probable: al final" />
    </Lienzo>
  );
};

// C. Todos hacia el norte y a la misma altura; alrededor, los demás crecen rectos
export const Norte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.norte, T.plantaron], [1, 1.05])}>
        <Suelo />
        <Pino x={-20} y={1420} s={0.9} k={0} op={aparece(t, T.alrededor)} />
        {[0, 1, 2].map((i) => (
          <Pino key={i} x={180 + i * 220} y={1420} s={0.9} k={1} />
        ))}
        <Pino x={900} y={1420} s={0.9} k={0} op={aparece(t, T.alrededor)} />
        <g opacity={aparece(t, T.norte)} transform="translate(880 760)">
          <circle cx={0} cy={0} r={70} fill={C.card} stroke={C.white} strokeWidth={4} />
          <path d="M 0 -56 L 14 0 L -14 0 Z" fill={C.red} />
          <path d="M 0 56 L 14 0 L -14 0 Z" fill={C.white} />
          <Texto x={0} y={-80} size={32} color={C.white}>
            N
          </Texto>
        </g>
        <line x1={120} y1={1290} x2={760} y2={1290} stroke={C.yellow} strokeWidth={5} strokeDasharray="16 12" opacity={aparece(t, T.altura)} />
        <Texto x={420} y={650} size={44} color={C.white} op={aparece(t, T.norte)}>
          todos hacia el norte
        </Texto>
        <Texto x={440} y={1470} size={38} color={C.yellow} op={aparece(t, T.altura)}>
          a la misma altura
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.norte} x={880} y={760} tam={80} color={C.white} />
    </>
  );
};

// D. Plantados hacia 1930: ¿nieve, tanques, magnetismo? No dejarían curvas tan iguales
export const Teorias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const items = [
    { k: T.nieve, txt: "nieve pesada" },
    { k: T.tanques, txt: "tanques" },
    { k: T.magnetismo, txt: "magnetismo" },
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.plantaron, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1A2030" />
      <Cifra x={540} y={760} texto="~1930" sub="año de plantación" op={aparece(t, T.plantaron)} />
      {items.map((it, i) => (
        <g key={it.txt}>
          <Tarjeta x={190} y={940 + i * 150} w={700} h={110} op={aparece(t, it.k)}>
            <Texto x={540} y={1012 + i * 150} size={42} color={C.white}>
              {`¿${it.txt}?`}
            </Texto>
          </Tarjeta>
          <Cruz x={830} y={995 + i * 150} s={50} op={aparece(t, T.iguales + i * 0.2)} />
        </g>
      ))}
      <Texto x={540} y={1440} size={38} color={C.orange} op={aparece(t, T.iguales)}>
        curvas demasiado iguales
      </Texto>
    </Lienzo>
  );
};

// E. ¿Y la teoría más probable? Los doblaron a mano de jóvenes para madera curva (muebles, barcos); la guerra lo cortó
export const Mano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.mano, T.mano + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Suelo />
        <Pino x={300} y={1420} s={0.55 + 0.45 * aparece(t, T.guerra)} k={k} />
        <g opacity={aparece(t, T.mano) * (1 - aparece(t, T.guerra))}>
          <ellipse cx={380} cy={1240} rx={30} ry={20} fill="#E8B898" />
          <line x1={330} y1={1300} x2={430} y2={1400} stroke="#C8A878" strokeWidth={6} />
        </g>
        <g opacity={aparece(t, T.muebles) * (1 - aparece(t, T.guerra))} transform="translate(780 1200)">
          <path d="M -120 40 Q 0 120 120 40 L 100 0 L -100 0 Z" fill={TRONCO} />
          <line x1={0} y1={0} x2={0} y2={-160} stroke={TRONCO} strokeWidth={10} />
          <path d="M 0 -150 L 90 -40 L 0 -40 Z" fill="#E8E0D0" />
        </g>
        <Texto x={540} y={650} size={42} color={C.white} op={aparece(t, T.yp)}>
          ¿la teoría más probable?
        </Texto>
        <Tarjeta x={140} y={760} w={800} h={100} op={aparece(t, T.mano)}>
          <Texto x={540} y={826} size={40} color={C.yellow}>
            doblados a mano, de jóvenes
          </Texto>
        </Tarjeta>
        <Texto x={760} y={1460} size={40} color={C.orange} op={aparece(t, T.guerra)}>
          la guerra lo detuvo
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.cortarlos} x={450} y={1280} r={200} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso estos pinos se doblan (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
