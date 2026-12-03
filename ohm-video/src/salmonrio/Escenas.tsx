import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/salmonrio/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Salmón: impronta olfativa del río natal + impronta geomagnética (Putman et al., río Fraser, Canadá).
export const T = {
  salmon: 2.25, // salmón
  oceano: 4.87, // océano
  vuelve: 6.84, // vuelve
  huevos: 8.51, // huevos
  final: 9.53, // final
  joven: 12.00, // joven
  mar: 13.09, // mar
  olor: 14.11, // olor
  minerales: 17.02, // minerales
  anos: 19.13, // Años
  costa: 20.51, // costa
  probando: 21.24, // probando
  reconoce: 23.56, // reconoce
  sigue: 25.24, // sigue
  cascadas: 26.80, // cascadas
  ym: 29.96, // ¿Y
  sirve: 32.26, // sirve
  canada: 33.53, // Canadá
  magnetico: 35.89, // magnético
  mapa: 38.84, // mapa
  eso: 40.15, // eso
  fin: 41.96, // FIN
};

const MAR = "#1A4A7A";
const TIERRA = "#3A6A3A";

const Salmon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly rot?: number }> = ({ x, y, s = 1, t, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M -110 0 L -170 ${-40 + 10 * Math.sin(t * 8)} L -170 ${40 + 10 * Math.sin(t * 8)} Z`} fill="#E06A4A" />
    <path d="M -120 0 Q -60 -55 40 -45 Q 110 -30 130 0 Q 110 30 40 45 Q -60 55 -120 0 Z" fill="#F08A6A" />
    <path d="M -100 0 Q 0 -20 120 0" stroke="#FFC8B0" strokeWidth={6} fill="none" />
    <circle cx={95} cy={-10} r={8} fill="#1A1A1A" />
  </g>
);

// Mapa: costa a la derecha con varios ríos; el natal resaltado
const Mapa: React.FC<{ readonly natal: number; readonly op?: number }> = ({ natal, op = 1 }) => (
  <g opacity={op}>
    <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
    <path d="M 760 560 C 700 760 820 900 740 1060 C 680 1200 800 1360 760 1520 L 1140 1520 L 1140 560 Z" fill={TIERRA} />
    {[700, 900, 1130, 1350].map((y, i) => (
      <path key={i} d={`M ${760 + (i % 2) * 20} ${y} q 80 -30 160 10 t 220 -40`} stroke={i === 2 ? C.cyan : "#6AA0D8"} strokeWidth={i === 2 ? 14 + natal * 6 : 10} fill="none" opacity={i === 2 ? 0.6 + natal * 0.4 : 0.6} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mapa natal={1} />
    <Salmon x={480} y={1130} t={t} />
    <Texto x={420} y={900} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo encuentra su río natal?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.salmon], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.cyan} />
    </>
  );
};

// B. Nace en un río, pasa años en el océano a miles de km y vuelve al mismo río + bucle abierto (brújula)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ida = interpolate(t, [T.salmon, T.oceano + 0.6], [0, 1], clamp);
  const vuelta = interpolate(t, [T.vuelve, T.huevos], [0, 1], clamp);
  const x = 1000 - ida * 800 + vuelta * 800;
  return (
    <Lienzo zoom={interpolate(t, [T.salmon, T.joven], [1, 1.05])}>
      <Mapa natal={aparece(t, T.vuelve)} />
      <Salmon x={x} y={1130 - 60 * Math.sin(ida * Math.PI)} s={0.7} t={t} rot={vuelta > 0 ? 0 : 180} />
      <Texto x={300} y={700} size={38} color={C.white} op={aparece(t, T.oceano)}>
        miles de kilómetros
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.joven} texto="la brújula que lleva dentro: al final" />
    </Lienzo>
  );
};

// C. De joven, al bajar al mar, memoriza el olor de su río: minerales, plantas y tierra únicos
export const Olor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.joven, T.anos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A6A9A" />
        <Salmon x={540} y={1050} s={1.4} t={t} rot={180} />
        <g opacity={aparece(t, T.olor)}>
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M ${300 + i * 20} ${980 + i * 25} q 40 -30 80 0 t 80 0`} stroke="#E0D0A0" strokeWidth={6} fill="none" opacity={0.6 + 0.3 * Math.sin(t * 3 + i)} />
          ))}
        </g>
        <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.olor)}>
          <Texto x={540} y={666} size={42} color={C.yellow}>
            memoriza el olor de su río
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.minerales)}>
          {["minerales", "plantas", "tierra"].map((w, i) => (
            <Texto key={w} x={220 + i * 320} y={1340} size={36} color={C.white}>
              {w}
            </Texto>
          ))}
        </g>
      </Lienzo>
      <Destello t={t} d={T.olor} x={420} y={1050} tam={70} color="#E0D0A0" />
    </>
  );
};

// D. Años después, en la costa, prueba el agua de cada desembocadura hasta reconocer el olor y lo sigue saltando cascadas
export const Vuelve: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const prueba = interpolate(t, [T.probando, T.reconoce], [0, 1], clamp);
  const y = 760 + prueba * 370;
  const sube = aparece(t, T.sigue);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.anos, T.ym], [1, 1.05])}>
        <Mapa natal={aparece(t, T.reconoce)} op={1 - aparece(t, T.cascadas)} />
        <g opacity={1 - aparece(t, T.cascadas)}>
          <Salmon x={680 + sube * 200} y={y - sube * 20} s={0.6} t={t} />
          <Texto x={300} y={700} size={38} color={C.white} op={aparece(t, T.costa)}>
            prueba cada río
          </Texto>
        </g>
        <g opacity={aparece(t, T.cascadas)}>
          <rect x={-60} y={560} width={1200} height={960} fill="#3A6A3A" />
          <rect x={300} y={560} width={480} height={500} fill="#5A9AD8" />
          <rect x={200} y={1060} width={680} height={460} fill="#4A8AC8" />
          <rect x={300} y={1040} width={480} height={30} fill={C.white} opacity={0.7} />
          <Salmon x={540} y={1080 - 200 * Math.abs(Math.sin(t * 2))} s={0.8} t={t} rot={-60} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.reconoce} x={900} y={1130} r={200} color={C.cyan} />
    </>
  );
};

// E. ¿Y en mar abierto? El olor no sirve: memoriza el campo magnético en la desembocadura y lo usa como mapa (Canadá)
export const Iman: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ym, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.magnetico)}>
          <circle cx={540} cy={1050} r={180} fill="#2A6AC8" />
          <path d="M 470 940 q 60 20 50 80 q -40 60 -100 20 Z M 560 1080 q 70 -20 100 40 q -30 70 -90 40 Z" fill="#3A8A4A" />
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={540} cy={1050} rx={220 + i * 60} ry={110 + i * 50} fill="none" stroke={C.cyan} strokeWidth={4} opacity={0.6 - i * 0.12} transform={`rotate(90 540 1050)`} />
          ))}
        </g>
        <Texto x={540} y={650} size={46} color={C.yellow} op={aparece(t, T.ym)}>
          ¿y en mar abierto?
        </Texto>
        <Tarjeta x={290} y={720} w={500} h={100} op={aparece(t, T.canada)}>
          <Texto x={540} y={786} size={40} color={C.white}>
            estudios en Canadá
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.mapa)} transform={`translate(830 1380) rotate(${20 * Math.sin(t * 2)})`}>
          <circle cx={0} cy={0} r={70} fill="#F4F0E8" stroke="#8A6A3A" strokeWidth={8} />
          <path d="M 0 -55 L 14 0 L 0 55 L -14 0 Z" fill="#D83A3A" />
        </g>
        <Texto x={330} y={1400} size={38} color={C.cyan} op={aparece(t, T.mapa)}>
          campo magnético = mapa
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.magnetico} x={540} y={1050} n={20} color={C.cyan} semilla="iman" />
    </>
  );
};

// F. Cierre: por eso encuentra su río natal (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
