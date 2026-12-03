import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/kiwihuevo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Kiwi (Apteryx): huevo de ~15-20 % del peso de la hembra, unas 6 veces el de una gallina;
// ~65 % de yema (gallina ~35 %); el pollito nace emplumado y vive de la yema durante días o semanas.
export const T = {
  zelanda: 2.69, // Zelanda
  quinta: 4.66, // quinta
  final: 6.54, // final
  tamano: 8.73, // tamaño
  seis: 11.13, // seis
  ocupa: 13.60, // Ocupa
  comer: 17.38, // comer
  pocos: 18.62, // pocos
  mitad: 19.78, // mitad
  tercio: 22.98, // tercio
  yp: 23.78, // ¿Y
  alimenta: 25.82, // alimenta
  plumas: 28.51, // plumas
  equipados: 33.20, // equipados
  eso: 34.26, // eso
  fin: 36.15, // FIN
};

const PLUMA = "#7A5A3A";
const NOCHE = "#1A2A2A";

// Kiwi: cuerpo redondo pardo, pico largo y patas
const Kiwi: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly rayos?: number }> = ({ x, y, s = 1, t, rayos = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={-30} y1={60} x2={-40} y2={130} stroke="#C8A878" strokeWidth={12} />
    <line x1={30} y1={60} x2={40} y2={130 - 10 * Math.abs(Math.sin(t * 3))} stroke="#C8A878" strokeWidth={12} />
    <ellipse cx={0} cy={0} rx={130} ry={100} fill={PLUMA} />
    <circle cx={110} cy={-50} r={40} fill="#8A6A4A" />
    <path d={`M 140 -46 Q 220 ${-20 + 4 * Math.sin(t)} 280 10`} stroke="#E8D8B0" strokeWidth={10} fill="none" strokeLinecap="round" />
    <circle cx={120} cy={-60} r={5} fill="#1A1A1A" />
    <g opacity={rayos}>
      <ellipse cx={0} cy={0} rx={130} ry={100} fill="#1A3A5A" opacity={0.8} />
      <ellipse cx={-10} cy={6} rx={84} ry={60} fill="#F8F0E0" stroke="#FFFFFF" strokeWidth={4} />
    </g>
  </g>
);

const Huevo: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly op?: number; readonly corte?: number; readonly yema?: number }> = ({ x, y, r, op = 1, corte = 0, yema = 0.65 }) => (
  <g opacity={op}>
    <ellipse cx={x} cy={y} rx={r * 0.78} ry={r} fill="#F8F4E8" stroke="#D8D0C0" strokeWidth={4} />
    <ellipse cx={x} cy={y + r * 0.1} rx={r * 0.78 * Math.sqrt(yema) * 0.95} ry={r * Math.sqrt(yema) * 0.9} fill="#F8B828" opacity={corte} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    <rect x={-60} y={1380} width={1200} height={140} fill="#3A4A2A" />
    <Kiwi x={340} y={1250} t={t} />
    <Huevo x={800} y={1240} r={150} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este huevo es gigante?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.zelanda], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. El kiwi de Nueva Zelanda pone un huevo de una quinta parte de su peso + bucle abierto (qué lo explica)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.zelanda, T.tamano], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
      <rect x={-60} y={1380} width={1200} height={140} fill="#3A4A2A" />
      <Kiwi x={340} y={1250} t={t} />
      <Huevo x={800} y={1240} r={150} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.zelanda)}>
        kiwi, Nueva Zelanda
      </Texto>
      <Cifra x={540} y={880} texto="1/5" sub="de su peso" op={aparece(t, T.quinta)} />
      <BucleAbierto t={t} d={T.final} hasta={T.tamano} texto="qué lo explica: al final" />
    </Lienzo>
  );
};

// C. Del tamaño de una gallina, huevo 6 veces mayor; ocupa tanto que la hembra casi no come y pone muy pocos
export const Tamano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tamano, T.mitad], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2A3A" />
        <g opacity={1 - aparece(t, T.ocupa)}>
          <Huevo x={300} y={1100} r={70} op={aparece(t, T.tamano)} />
          <Texto x={300} y={1220} size={34} color={C.white} op={aparece(t, T.tamano)}>
            gallina
          </Texto>
          <Huevo x={700} y={1050} r={interpolate(t, [T.seis - 0.3, T.seis + 0.8], [70, 128], clamp)} op={aparece(t, T.tamano)} />
          <Texto x={700} y={1230} size={34} color={C.white} op={aparece(t, T.tamano)}>
            kiwi
          </Texto>
          <Cifra x={540} y={1420} texto="x6" op={aparece(t, T.seis)} w={300} />
        </g>
        <g opacity={aparece(t, T.ocupa)}>
          <Kiwi x={460} y={1100} s={1.8} t={t} rayos={1} />
          <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.comer)}>
            <Texto x={540} y={1446} size={40} color={C.orange}>
              casi no puede comer
            </Texto>
          </Tarjeta>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.tamano)}>
          ave del tamaño de una gallina
        </Texto>
        <Texto x={540} y={760} size={40} color={C.yellow} op={aparece(t, T.pocos)}>
          pone muy pocos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ocupa} x={440} y={1110} tam={110} color={C.white} />
    </>
  );
};

// D. Más de la mitad del huevo es yema; en el de gallina, alrededor de un tercio
export const Yema: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mitad, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A2A3A" />
      <Huevo x={360} y={1060} r={220} corte={aparece(t, T.mitad)} yema={0.65} />
      <Huevo x={820} y={1120} r={120} corte={aparece(t, T.tercio)} yema={0.35} op={aparece(t, T.tercio - 0.4)} />
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.mitad)}>
        más de la mitad, yema
      </Texto>
      <Cifra x={360} y={1430} texto="+50 %" sub="kiwi" op={aparece(t, T.mitad)} w={360} />
      <Cifra x={820} y={1430} texto="~33 %" sub="gallina" op={aparece(t, T.tercio)} w={340} />
    </Lienzo>
  );
};

// E. ¿Y qué lo explica? La yema alimenta al pollito semanas: nace emplumado y fuerte; pocos huevos, bien equipados
export const Pollito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <rect x={-60} y={1380} width={1200} height={140} fill="#3A4A2A" />
        <Huevo x={540} y={1180} r={170} corte={1} op={1 - aparece(t, T.plumas)} />
        <g opacity={aparece(t, T.plumas)}>
          <Kiwi x={interpolate(t, [T.plumas, T.eso], [400, 560], clamp)} y={1280} s={0.8} t={t} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿qué lo explica?
        </Texto>
        <Tarjeta x={140} y={760} w={800} h={100} op={aparece(t, T.alimenta)}>
          <Texto x={540} y={826} size={40} color={C.yellow}>
            la yema lo alimenta semanas
          </Texto>
        </Tarjeta>
        <Texto x={540} y={940} size={40} color={C.cyan} op={aparece(t, T.equipados)}>
          pocos, pero bien equipados
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.plumas} x={540} y={1240} r={240} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso este huevo es gigante (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
