import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/shinkansenpajaro/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Shinkansen 500: nariz inspirada en el pico del martín pescador (Eiji Nakatsu) contra el «boom» de túnel;
// pantógrafo con dientes inspirados en las plumas del búho.
export const T = {
  bala: 2.47, // bala
  nariz: 3.64, // nariz
  final: 5.67, // final
  tunel: 11.13, // túnel
  piston: 12.80, // pistón
  estruendo: 14.65, // estruendo
  ingeniero: 16.22, // ingeniero
  martin: 18.29, // martín
  salpicar: 21.53, // salpicar
  pico: 22.87, // pico
  desaparecio: 27.49, // desapareció
  yp: 28.58, // ¿Y
  buho: 29.96, // búho
  plumas: 31.13, // plumas
  cables: 34.40, // cables
  eso: 35.64, // eso
  fin: 37.16, // FIN
};

const CIELO = "#B8D8F0";
const MONTE = "#5A8A5A";

// Tren visto de lado; `nariz` 0 = chata, 1 = pico largo
const Tren: React.FC<{ readonly x: number; readonly y: number; readonly nariz: number; readonly s?: number }> = ({ x, y, nariz, s = 1 }) => {
  const L = 60 + 260 * nariz;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -700 -90 L 0 -90 Q ${L * 0.5} -86 ${L} 0 L -700 0 Z`} fill="#F0F0F4" />
      <rect x={-700} y={-34} width={700 + L * 0.7} height={12} fill="#2A5AC0" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={-660 + i * 130} y={-74} width={90} height={30} rx={6} fill="#3A4A6A" />
      ))}
      <path d={`M 10 -82 Q ${L * 0.35} -76 ${L * 0.45} -54 L 10 -54 Z`} fill="#2A3A5A" />
    </g>
  );
};

const MartinPescador: React.FC<{ readonly x: number; readonly y: number; readonly rot?: number; readonly s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse rx={70} ry={36} fill="#2A8AD8" />
    <ellipse cx={10} cy={14} rx={50} ry={20} fill="#E8843A" />
    <circle cx={60} cy={-14} r={30} fill="#2A8AD8" />
    <circle cx={70} cy={-20} r={6} fill="#000" />
    <path d="M 86 -18 L 190 -6 L 86 0 Z" fill="#2A2A2A" />
    <path d="M -60 -6 L -120 -20 L -110 10 Z" fill="#1A6AB8" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <path d="M -60 1200 Q 300 900 600 1100 Q 900 900 1140 1150 L 1140 1520 L -60 1520 Z" fill={MONTE} />
    <rect x={-60} y={1240} width={1200} height={20} fill="#6A6A6A" />
    <Tren x={620 + 6 * Math.sin(t * 3)} y={1240} nariz={1} />
    <Texto x={540} y={820} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este tren tiene pico?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.bala], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Tren bala japonés con nariz copiada de un pájaro + bucle abierto (el otro pájaro que lo hizo silencioso)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.bala, T.tunel], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <g opacity={aparece(t, T.nariz)}>
        <MartinPescador x={540} y={760} s={1.2} />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.tunel} texto="el otro pájaro que lo hizo más silencioso: al final" />
    </Lienzo>
  );
};

// C. Al entrar rápido en un túnel, el tren empujaba el aire como un pistón; al salir, un estruendo enorme
export const Tunel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.tunel, T.estruendo], [200, 700], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tunel, T.ingeniero], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <path d="M 200 1300 Q 540 600 900 1300 Z" fill={MONTE} />
        <rect x={300} y={1080} width={500} height={220} fill="#1A1A1A" />
        <g>
          <Tren x={x} y={1260} nariz={0} s={0.7} />
        </g>
        <g opacity={aparece(t, T.piston)}>
          {[0, 1, 2].map((i) => (
            <Flecha key={i} x1={x + 20 + i * 40} y1={1180} x2={x + 80 + i * 40} y2={1180} color={C.white} grosor={6} />
          ))}
          <Texto x={540} y={680} size={42} color={C.white}>
            empuja el aire como un pistón
          </Texto>
        </g>
        <Texto x={960} y={1000} size={60} color="#FF6A5A" op={aparece(t, T.estruendo)}>
          ¡BUM!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.estruendo} x={820} y={1180} r={300} color="#FF6A5A" />
      <Destello t={t} d={T.estruendo} x={820} y={1180} tam={100} color={C.white} />
    </>
  );
};

// D. Un ingeniero que observaba pájaros pensó en el martín pescador: entra al agua casi sin salpicar gracias a su pico
export const Martin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.martin + 0.5, T.salpicar], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ingeniero, T.desaparecio - 1.5], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1200} width={1200} height={320} fill="#2A6AAA" />
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.ingeniero)}>
          un ingeniero que observaba pájaros
        </Texto>
        <g opacity={aparece(t, T.martin)}>
          <MartinPescador x={300 + 240 * k} y={760 + 440 * k} rot={70 * k} s={1.4} />
        </g>
        <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.salpicar)}>
          <Texto x={540} y={1366} size={40} color={C.white}>
            entra casi sin salpicar
          </Texto>
        </Tarjeta>
        <Texto x={760} y={900} size={36} color={C.yellow} op={aparece(t, T.pico)}>
          pico largo y afilado
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.salpicar} x={540} y={1200} n={8} color="#AED6FF" semilla="salpica" />
    </>
  );
};

// E. Le dieron al tren esa nariz y el estruendo desapareció
export const Nariz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.desaparecio - 1.5, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <MartinPescador x={540} y={760} s={1.2} />
        <Tren x={600} y={1200} nariz={interpolate(t, [T.desaparecio - 1.5, T.desaparecio], [0, 1], clamp)} s={0.9} />
        <Texto x={540} y={1400} size={40} color="#1A2440" op={aparece(t, T.desaparecio)}>
          sin estruendo
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.desaparecio} x={840} y={1140} tam={80} color={C.white} />
    </>
  );
};

// F. ¿Y el otro pájaro? El búho: copiando sus plumas, más silenciosas las piezas que tocan los cables
export const Buho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A2440" />
        <Texto x={540} y={640} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y el otro pájaro?
        </Texto>
        <g opacity={aparece(t, T.buho)} transform="translate(300 980)">
          <ellipse rx={110} ry={150} fill="#8A6A4A" />
          <circle cx={-44} cy={-60} r={36} fill="#F0E0B0" />
          <circle cx={44} cy={-60} r={36} fill="#F0E0B0" />
          <circle cx={-44} cy={-60} r={14} fill="#000" />
          <circle cx={44} cy={-60} r={14} fill="#000" />
          <path d="M -10 -30 L 10 -30 L 0 -6 Z" fill="#E8A83A" />
          <g opacity={aparece(t, T.plumas)}>
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M ${110} ${-60 + i * 16} l 40 8`} stroke="#C8A878" strokeWidth={4} />
            ))}
          </g>
        </g>
        <g opacity={aparece(t, T.cables)}>
          <line x1={500} y1={820} x2={1100} y2={820} stroke="#C8C8D0" strokeWidth={4} />
          <path d="M 700 1200 L 780 1000 L 860 830" fill="none" stroke="#C8C8D0" strokeWidth={10} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${790 + i * 12} ${975 - i * 26} l 18 6`} stroke={C.yellow} strokeWidth={4} />
          ))}
          <Texto x={800} y={1300} size={34} color={C.white}>
            piezas que tocan los cables
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.plumas} x={300} y={980} r={200} color="#C8A878" />
    </>
  );
};

// G. Cierre: por eso este tren tiene pico (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
