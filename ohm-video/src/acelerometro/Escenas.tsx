import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/acelerometro/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Acelerómetro MEMS capacitivo: masa de prueba con dedos interdigitados.
export const T = {
  giras: 1.38, // giras
  lado: 2.65, // lado
  sola: 3.93, // sola
  final: 4.80, // final
  chip: 8.51, // chip
  acelerometro: 9.16, // acelerómetro
  silicio: 11.64, // silicio
  resortes: 12.91, // resortes
  peine: 15.20, // peine
  fijos: 18.25, // fijos
  inclinas: 19.34, // inclinas
  atras: 22.87, // atrás
  acercan: 24.00, // acercan
  distancia: 26.18, // distancia
  carga: 27.34, // carga
  movimiento: 29.96, // movimiento
  direccion: 31.86, // dirección
  arriba: 32.73, // arriba
  frente: 34.18, // frente
  tamano: 35.34, // tamaño
  cabello: 37.89, // cabello
  asi: 38.76, // Así
  fin: 40.87, // FIN
};

const SI = "#9AA8C8";

const Celular: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly giro?: number; readonly op?: number }> = ({ x, y, s = 1, giro = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`} opacity={op}>
    <rect x={-120} y={-230} width={240} height={460} rx={36} fill="#1A1630" stroke="#8C88A8" strokeWidth={8} />
    <rect x={-100} y={-200} width={200} height={400} rx={16} fill="#2A2448" />
    <g transform={`rotate(${-giro})`}>
      <rect x={-70} y={-40} width={140} height={80} rx={10} fill={C.cyan} opacity={0.6} />
      <path d="M -20 -20 L 30 0 L -20 20 Z" fill="#FFFFFF" />
    </g>
  </g>
);

// Estructura de peine: desp = desplazamiento de la masa (px)
const Peine: React.FC<{ readonly desp: number; readonly op?: number; readonly fijos?: number; readonly resortes?: number }> = ({ desp, op = 1, fijos = 1, resortes = 1 }) => (
  <g opacity={op}>
    <rect x={180} y={720} width={720} height={40} fill="#5A5A6C" />
    <rect x={180} y={1300} width={720} height={40} fill="#5A5A6C" />
    <g transform={`translate(${desp} 0)`}>
      <rect x={360} y={940} width={360} height={180} rx={12} fill={SI} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={380 + i * 70} y={800} width={24} height={140} fill={SI} />
          <rect x={380 + i * 70} y={1120} width={24} height={140} fill={SI} />
        </g>
      ))}
      <g opacity={resortes}>
        <path d="M 360 1030 l -30 -20 l -20 40 l -20 -40 l -20 40 l -20 -40 l -20 20" stroke={C.yellow} strokeWidth={8} fill="none" />
        <path d="M 720 1030 l 30 -20 l 20 40 l 20 -40 l 20 40 l 20 -40 l 20 20" stroke={C.yellow} strokeWidth={8} fill="none" />
      </g>
    </g>
    <g opacity={fijos}>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={420 + i * 70} y={760} width={24} height={150} fill="#6A6A80" />
          <rect x={420 + i * 70} y={1150} width={24} height={150} fill="#6A6A80" />
        </g>
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Celular x={540} y={1030} s={1.3} giro={interpolate(t % 3, [0.5, 1.2, 2.2, 2.9], [0, 90, 90, 0], clamp)} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo sabe tu celular cuándo giras?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.lado], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.cyan} />
    </>
  );
};

// B. Lo pones de lado y la pantalla gira sola + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = interpolate(t, [T.lado, T.lado + 0.8], [0, 90], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.lado, T.chip], [1, 1.05])}>
      <Celular x={540} y={1030} s={1.2} giro={g} />
      <Texto x={540} y={1420} size={38} color={C.white} op={aparece(t, T.sola)}>
        la pantalla gira sola
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.chip} texto="lo pequeña que es la pieza: al final" />
    </Lienzo>
  );
};

// C. Dentro hay un chip: el acelerómetro
export const Chip: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const z = interpolate(t, [T.chip, T.acelerometro + 0.5], [0.6, 1.4], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.chip, T.silicio], [1, 1.05])}>
        <rect x={140} y={760} width={800} height={540} rx={20} fill="#1E5A3A" opacity={aparece(t, T.chip - 0.1)} />
        <g transform={`translate(540 1030) scale(${z})`}>
          <rect x={-90} y={-90} width={180} height={180} rx={10} fill="#1A1A22" />
          {new Array(6).fill(0).map((_, i) => (
            <g key={i}>
              <rect x={-110} y={-80 + i * 30} width={20} height={12} fill="#C8C8D8" />
              <rect x={90} y={-80 + i * 30} width={20} height={12} fill="#C8C8D8" />
            </g>
          ))}
        </g>
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.acelerometro - 0.1)}>
          <Texto x={540} y={670} size={48} color={C.cyan}>
            acelerómetro
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.acelerometro} x={540} y={1030} tam={80} color={C.cyan} />
    </>
  );
};

// D. Una pieza de silicio colgada de resortes, con dedos como un peine, intercalados con dedos fijos
export const Estructura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.silicio, T.inclinas], [1, 1.05])}>
      <Peine desp={0} op={aparece(t, T.silicio - 0.1)} resortes={aparece(t, T.resortes)} fijos={aparece(t, T.fijos)} />
      <Texto x={540} y={650} size={34} color={SI} op={aparece(t, T.silicio)}>
        pieza de silicio colgada
      </Texto>
      <Texto x={540} y={1420} size={32} color={C.yellow} op={aparece(t, T.peine)}>
        dedos como un peine
      </Texto>
      <Texto x={540} y={1480} size={30} color={C.grey} op={aparece(t, T.fijos)}>
        intercalados con dedos fijos
      </Texto>
    </Lienzo>
  );
};

// E. Al inclinar, la pieza se queda atrás; los dedos se acercan o alejan; cambia la carga: movimiento
export const Mueve: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const d = t > T.atras ? 14 * Math.sin((t - T.atras) * 3) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.inclinas, T.direccion], [1, 1.05])}>
        <Peine desp={d} />
        <Texto x={540} y={650} size={34} color={C.white} op={aparece(t, T.acercan)}>
          los dedos se acercan o se alejan
        </Texto>
        <Medidor x={230} y={1420} w={620} valor={0.5 + d / 30} color={C.yellow} etiqueta="carga eléctrica" op={aparece(t, T.carga)} />
      </Lienzo>
      <Onda t={t} d={T.movimiento} x={540} y={1030} r={260} color={C.yellow} />
    </>
  );
};

// F. Hay uno para cada dirección: arriba, al lado y al frente
export const Ejes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.direccion, T.tamano], [1, 1.05])}>
      <Celular x={540} y={1050} s={0.8} />
      <Flecha x1={540} y1={1050} x2={540} y2={720} color={C.red} op={aparece(t, T.arriba)} />
      <Flecha x1={540} y1={1050} x2={880} y2={1050} color="#3DFFA6" op={aparece(t, T.arriba + 0.5)} />
      <Flecha x1={540} y1={1050} x2={340} y2={1280} color={C.cyan} op={aparece(t, T.frente)} />
      <Texto x={620} y={720} size={30} color={C.red} op={aparece(t, T.arriba)} anchor="start">
        arriba
      </Texto>
      <Texto x={880} y={1120} size={30} color="#3DFFA6" op={aparece(t, T.arriba + 0.5)}>
        al lado
      </Texto>
      <Texto x={300} y={1350} size={30} color={C.cyan} op={aparece(t, T.frente)}>
        al frente
      </Texto>
    </Lienzo>
  );
};

// G. Esos dedos son más finos que un cabello
export const Tamano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tamano, T.asi], [1, 1.06])}>
        <rect x={120} y={900} width={840} height={160} rx={80} fill="#5A3A20" opacity={aparece(t, T.cabello - 0.2)} />
        <Texto x={540} y={860} size={32} color="#C8A070" op={aparece(t, T.cabello - 0.2)}>
          un cabello
        </Texto>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={400 + i * 50} y={1120} width={14} height={160} fill={SI} opacity={aparece(t, T.cabello)} />
        ))}
        <Texto x={540} y={1370} size={38} color={C.yellow} op={aparece(t, T.cabello)}>
          los dedos: aún más finos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cabello} x={540} y={1200} tam={70} color={C.yellow} />
    </>
  );
};

// H. Cierre: así sabe tu celular cuándo giras (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
