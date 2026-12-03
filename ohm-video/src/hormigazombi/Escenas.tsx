import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hormigazombi/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Ophiocordyceps unilateralis s.l. en hormigas Camponotus: las fibras del hongo rodean los músculos
// (Fredericksen et al., PNAS, 2017); «mordida de la muerte» en el envés de una hoja a ~25 cm del suelo, con humedad y temperatura
// óptimas (Andersen et al., 2009). El estroma brota de la cabeza y libera esporas. Inspiró el Cordyceps de The Last of Us.
export const T = {
  selvas: 2.25, // selvas
  controla: 4.04, // controla
  final: 6.11, // final
  videojuego: 7.56, // videojuego
  esporas: 10.54, // esporas
  musculos: 13.96, // músculos
  obliga: 15.49, // obliga
  trepar: 16.84, // trepar
  morder: 18.09, // morder
  veinticinco: 20.87, // veinticinco
  humedad: 22.84, // humedad
  muere: 25.38, // muere
  tallo: 28.00, // tallo
  suelta: 29.53, // suelta
  yp: 32.39, // ¿Y
  last: 35.49, // Last
  eso: 36.73, // eso
  fin: 38.98, // FIN
};

const SELVA = "#10261A";

// Hormiga de perfil (mirando a la derecha); `infec` 0..1 manchas del hongo
const Hormiga: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly infec?: number; readonly rot?: number; readonly patas?: boolean }> = ({ x, y, s = 1, t = 0, infec = 0, rot = 0, patas = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {patas &&
      [-30, 0, 30].map((px, i) => (
        <g key={i}>
          <line x1={px} y1={6} x2={px - 18 + 8 * Math.sin(t * 12 + i)} y2={40} stroke="#2A1A10" strokeWidth={5} />
          <line x1={px} y1={6} x2={px + 18 - 8 * Math.sin(t * 12 + i)} y2={40} stroke="#2A1A10" strokeWidth={5} />
        </g>
      ))}
    <ellipse cx={-55} cy={0} rx={34} ry={24} fill="#4A2A18" />
    <ellipse cx={0} cy={0} rx={24} ry={16} fill="#4A2A18" />
    <circle cx={44} cy={-4} r={20} fill="#4A2A18" />
    <path d="M 56 -18 Q 80 -44 96 -34 M 50 -20 Q 66 -50 86 -48" stroke="#2A1A10" strokeWidth={4} fill="none" />
    <path d="M 62 6 L 76 12 M 62 10 L 74 18" stroke="#2A1A10" strokeWidth={4} />
    {infec > 0 &&
      [[-60, -4], [-44, 8], [-2, -4], [40, 4], [-70, 10]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={7 + 3 * infec} fill="#E8E0B0" opacity={infec} />)}
  </g>
);

// Hoja vista de lado con envés
const Hoja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -260 0 Q 0 -90 260 0 Q 0 40 -260 0 Z" fill="#3A8A3A" />
    <path d="M -260 0 Q 0 -30 260 0" stroke="#2A6A2A" strokeWidth={4} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
    <Hoja x={540} y={940} s={1.3} />
    <Hormiga x={540} y={1000} s={1.6} infec={1} rot={180} patas={false} />
    <path d={`M 470 1010 Q ${440 + 6 * Math.sin(t * 2)} 1150 ${460 + 8 * Math.sin(t * 2)} 1260`} stroke="#E8E0B0" strokeWidth={10} fill="none" />
    <circle cx={460 + 8 * Math.sin(t * 2)} cy={1270} r={18} fill="#C8B070" />
    <Texto x={860} y={820} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un hongo que crea zombis?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.selvas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En selvas tropicales un hongo controla el cuerpo de las hormigas + bucle abierto (qué famoso videojuego inspiró)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.selvas, T.esporas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M ${-40 + i * 260} 1520 Q ${40 + i * 260} 1100 ${-20 + i * 260} 760`} stroke="#2A5A2A" strokeWidth={30} fill="none" opacity={aparece(t, T.selvas + i * 0.1)} />
        ))}
        <Hormiga x={540} y={1160} s={1.8} t={t} infec={aparece(t, T.controla)} />
        {t >= T.controla && (
          <g opacity={aparece(t, T.controla)}>
            {[0, 1, 2].map((i) => (
              <line key={i} x1={480 + i * 60} y1={760} x2={480 + i * 60 + 10 * Math.sin(t * 3 + i)} y2={1130} stroke="#E8E0B0" strokeWidth={3} strokeDasharray="10 8" />
            ))}
          </g>
        )}
        <BucleAbierto t={t} d={T.final} hasta={T.esporas} texto="qué videojuego inspiró: al final" />
      </Lienzo>
      <Destello t={t} d={T.controla} x={540} y={1160} tam={140} color="#E8E0B0" />
    </>
  );
};

// C. Se infecta al pisar sus esporas; el hongo crece dentro y se mete entre sus músculos; la obliga a dejar el nido y trepar
export const Infeccion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.trepar, T.morder], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.esporas, T.morder], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
        {t < T.musculos ? (
          <g>
            <rect x={-60} y={1260} width={1200} height={260} fill="#3A2A1A" />
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={i} cx={200 + i * 60} cy={1250 - ((i * 17) % 20)} r={8} fill="#E8E0B0" opacity={aparece(t, T.esporas - 0.4)} />
            ))}
            <Hormiga x={interpolate(t, [T.esporas - 0.6, T.esporas + 1], [120, 540], clamp)} y={1210} s={1.6} t={t} infec={interpolate(t, [T.esporas + 1, T.musculos], [0, 1], clamp)} />
          </g>
        ) : t < T.obliga ? (
          <g>
            <Hormiga x={540} y={1060} s={4} infec={1} patas={false} />
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d={`M ${300 + i * 50} 1040 q 20 ${20 * Math.sin(t * 4 + i)} 40 0`} stroke="#F4ECC0" strokeWidth={5} fill="none" />
            ))}
          </g>
        ) : (
          <g>
            <path d="M 760 1520 Q 740 1100 800 760" stroke="#3A8A3A" strokeWidth={24} fill="none" />
            <Hoja x={640} y={820} s={0.8} />
            <Hormiga x={t < T.trepar ? interpolate(t, [T.obliga, T.trepar], [200, 740], clamp) : 760 + 10 * sube} y={t < T.trepar ? 1380 : 1380 - 520 * sube} s={1.2} t={t} infec={1} rot={t < T.trepar ? 0 : -80} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.esporas)}>
          {t < T.musculos ? "se infecta al pisar las esporas" : t < T.obliga ? "el hongo se mete en sus músculos" : t < T.trepar ? "la obliga a dejar el nido..." : "...y trepar a una planta"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.esporas} x={400} y={1240} color="#E8E0B0" />
    </>
  );
};

// D. Muerde el envés de una hoja a unos 25 cm del suelo, con la humedad perfecta para el hongo, y muere aferrada
export const Mordida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.morder, T.tallo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
        <rect x={-60} y={1400} width={1200} height={120} fill="#3A2A1A" />
        <path d="M 760 1400 Q 740 1100 760 800" stroke="#3A8A3A" strokeWidth={20} fill="none" />
        <Hoja x={560} y={900} s={0.9} />
        <Hormiga x={560} y={950} s={1.2} t={t < T.muere ? t : 0} infec={1} rot={180} patas={t < T.muere} />
        <g opacity={aparece(t, T.veinticinco - 0.3)}>
          <line x1={240} y1={930} x2={240} y2={1400} stroke={C.yellow} strokeWidth={4} strokeDasharray="12 8" />
          <Texto x={160} y={1180} size={44} color={C.yellow}>
            25 cm
          </Texto>
        </g>
        {t >= T.humedad && t < T.muere && (
          <Emoji x={880} y={1060} s={90}>
            💧
          </Emoji>
        )}
        {t >= T.muere && (
          <Emoji x={880} y={1060} s={90}>
            💀
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.morder)}>
          {t < T.veinticinco ? "muerde la parte de abajo de una hoja" : t < T.humedad ? "a unos 25 cm del suelo" : t < T.muere ? "con la humedad perfecta" : "y muere aferrada"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.morder} x={560} y={940} r={200} color={C.red} />
    </>
  );
};

// E. Días después le brota un tallo de la cabeza que suelta esporas sobre las que pasan. ¿Y el videojuego? Inspiró The Last of Us
export const Tallo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const crece = interpolate(t, [T.tallo, T.tallo + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tallo, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t < T.yp ? SELVA : "#141418"} />
        {t < T.yp ? (
          <g>
            <Hoja x={540} y={860} s={1.1} />
            <Hormiga x={540} y={920} s={1.4} infec={1} rot={180} patas={false} />
            <path d={`M 480 940 L ${470} ${940 + 300 * crece}`} stroke="#E8E0B0" strokeWidth={10} />
            {crece > 0.9 && <circle cx={470} cy={1250} r={20} fill="#C8B070" />}
            {t >= T.suelta &&
              Array.from({ length: 16 }, (_, i) => {
                const k = ((t - T.suelta) * 0.6 + i / 16) % 1;
                return <circle key={i} cx={470 + (i % 2 ? 1 : -1) * 240 * k * ((i % 5) / 5 + 0.3)} cy={1250 + 160 * k} r={6} fill="#E8E0B0" opacity={1 - k} />;
              })}
            <Hormiga x={((t * 120) % 1200) - 100} y={1440} s={0.9} t={t} />
          </g>
        ) : (
          <g>
            <rect x={300} y={900} width={480} height={300} rx={20} fill="#1A1A2A" stroke={C.grey} strokeWidth={6} />
            <Emoji x={540} y={1050} s={130}>
              🎮
            </Emoji>
            <Emoji x={860} y={900} s={110} op={aparece(t, T.last - 1)}>
              🧟
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.tallo)}>
          {t < T.suelta ? "le brota un tallo de la cabeza" : t < T.yp ? "y suelta esporas sobre otras" : t < T.last - 1 ? "¿y el videojuego?" : "los zombis de The Last of Us"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.last)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            🍄 Cordyceps
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.suelta} x={470} y={1250} color="#E8E0B0" />
      <Destello t={t} d={T.last} x={540} y={1050} tam={150} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso un hongo crea hormigas zombis (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
