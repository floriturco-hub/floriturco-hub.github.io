import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/orinaespacio/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Baño de la EEI con aspiración; el sistema de recuperación de agua recicla ~98 % (2023).
export const T = {
  espacio: 2.25, // espacio
  gravedad: 3.16, // gravedad
  flotan: 5.82, // flotan
  final: 8.29, // final
  estacion: 10.98, // Estación
  aspiradora: 13.24, // aspiradora
  manguera: 15.27, // manguera
  ventilador: 16.80, // ventilador
  solido: 19.86, // sólido
  pero: 23.13, // Pero
  destila: 25.45, // destila
  potable: 28.87, // potable
  recicla: 30.47, // recicla
  noventa: 31.42, // noventa
  yc: 33.45, // ¿Y
  bromean: 35.05, // bromean
  manana: 37.38, // mañana
  asi: 38.11, // Así
  fin: 40.00, // FIN
};

const NAVE = "#2A3448";
const PANEL = "#C8D0DC";
const AGUA = "#6AC8F0";

// Astronauta flotando
const Astronauta: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y + 15 * Math.sin(t)}) rotate(${8 * Math.sin(t * 0.7)}) scale(${s})`}>
    <rect x={-60} y={-40} width={120} height={160} rx={40} fill={C.white} />
    <circle cx={0} cy={-90} r={60} fill={C.white} />
    <ellipse cx={0} cy={-90} rx={42} ry={34} fill="#2A4A7A" />
    <path d="M -60 0 L -120 40 M 60 0 L 120 -30" stroke={C.white} strokeWidth={30} strokeLinecap="round" />
    <path d="M -30 120 L -40 200 M 30 120 L 50 190" stroke={C.white} strokeWidth={32} strokeLinecap="round" />
  </g>
);

const Gotas: React.FC<{ readonly t: number; readonly op: number }> = ({ t, op }) => (
  <g opacity={op}>
    {Array.from({ length: 14 }, (_, i) => (
      <circle key={i} cx={120 + ((i * 137) % 840) + 20 * Math.sin(t + i)} cy={700 + ((i * 211) % 700) + 20 * Math.cos(t * 0.8 + i)} r={10 + (i % 4) * 5} fill={AGUA} opacity={0.8} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NAVE} />
    <Gotas t={t} op={0.6} />
    <Astronauta x={540} y={1100} t={t} />
    <Texto x={800} y={850} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo orinan los astronautas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.espacio], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AGUA} />
    </>
  );
};

// B. Sin gravedad, los líquidos no caen: flotan en gotas + bucle abierto (el café de ayer)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.espacio, T.estacion], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NAVE} />
      <Gotas t={t} op={aparece(t, T.flotan)} />
      <Astronauta x={540} y={1100} t={t} s={0.8} />
      <Tarjeta x={290} y={700} w={500} h={100} op={aparece(t, T.gravedad)}>
        <Texto x={540} y={766} size={44} color={C.yellow}>
          sin gravedad
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.estacion} texto="qué pasa con el café de ayer: al final" />
    </Lienzo>
  );
};

// C. Estación Espacial: el baño funciona como aspiradora. Manguera con embudo + ventilador; asiento que también aspira
export const Bano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estacion, T.pero], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NAVE} />
        <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.estacion)}>
          <Texto x={540} y={666} size={40} color={C.yellow}>
            Estación Espacial: el baño
          </Texto>
        </Tarjeta>
        <rect x={360} y={1000} width={360} height={380} rx={30} fill={PANEL} />
        <ellipse cx={540} cy={1000} rx={150} ry={40} fill="#8A94A4" opacity={aparece(t, T.solido)} />
        <g opacity={aparece(t, T.manguera)}>
          <path d="M 720 1200 C 850 1200 880 1000 860 880" stroke="#E0B040" strokeWidth={24} fill="none" />
          <path d="M 820 860 L 900 860 L 880 800 L 840 800 Z" fill="#E0B040" />
        </g>
        <g opacity={aparece(t, T.ventilador)} transform={`translate(540 1250) rotate(${t * 600})`}>
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={0} cy={-34} rx={14} ry={34} fill="#5A6478" transform={`rotate(${i * 90})`} />
          ))}
        </g>
        <g opacity={aparece(t, T.aspiradora)}>
          {[0, 1, 2].map((i) => {
            const k = (t * 1.2 + i / 3) % 1;
            return <Flecha key={i} x1={860} y1={760 - 40 + k * 40} x2={860} y2={800 + k * 40} color={AGUA} op={1 - k} />;
          })}
        </g>
        <Texto x={540} y={1460} size={38} color={C.white} op={aparece(t, T.aspiradora)}>
          funciona como una aspiradora
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ventilador} x={540} y={1250} tam={70} color={AGUA} />
    </>
  );
};

// D. La orina no se tira: se destila, filtra y purifica hasta ser agua potable; recicla ~98 % del agua
export const Recicla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.yc], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NAVE} />
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={aparece(t, T.destila + i * 0.7)}>
            <rect x={120 + i * 300} y={880} width={240} height={240} rx={24} fill={PANEL} />
            <rect x={140 + i * 300} y={1020 - i * 30} width={200} height={80 + i * 30} rx={12} fill={["#E8D060", "#C8E080", AGUA][i]} />
            <Texto x={240 + i * 300} y={1180} size={30} color={C.white}>
              {["destila", "filtra", "purifica"][i]}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={720} size={42} color={C.yellow} op={aparece(t, T.pero)}>
          la orina no se tira
        </Texto>
        <Tarjeta x={290} y={1230} w={500} h={100} op={aparece(t, T.potable)}>
          <Texto x={540} y={1296} size={44} color={AGUA}>
            ¡agua potable!
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.noventa)}>
          <Cifra x={540} y={1450} texto="98 %" sub="del agua se recicla" color={C.cyan} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.potable} x={540} y={1280} r={300} color={AGUA} />
    </>
  );
};

// E. ¿Y el café? Los astronautas bromean: el café de ayer es el café de mañana
export const Cafe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yc, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NAVE} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yc)}>
          ¿y el café?
        </Texto>
        <g transform={`translate(540 ${1000 + 10 * Math.sin(t * 2)})`} opacity={aparece(t, T.yc)}>
          <path d="M -90 -80 L 90 -80 L 70 120 L -70 120 Z" fill={C.white} />
          <path d="M 90 -40 q 60 0 60 50 q 0 50 -70 50" stroke={C.white} strokeWidth={16} fill="none" />
          <ellipse cx={0} cy={-80} rx={90} ry={20} fill="#6A3A1A" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-40 + i * 40} cy={-150 - ((t * 40 + i * 30) % 80)} r={14} fill="#6A3A1A" opacity={0.8} />
          ))}
        </g>
        <Tarjeta x={140} y={1250} w={800} h={130} op={aparece(t, T.bromean)}>
          <Texto x={540} y={1300} size={34} color={C.white}>
            «el café de ayer es
          </Texto>
          <Texto x={540} y={1350} size={34} color={C.cyan} op={aparece(t, T.manana)}>
            el café de mañana»
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.manana} x={540} y={1000} n={20} color={AGUA} semilla="cafe" />
    </>
  );
};

// F. Cierre: así orinan los astronautas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
