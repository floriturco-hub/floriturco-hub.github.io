import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/meteoritofrio/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Los meteoritos llegan fríos: la capa fundida se desprende (ablación) y el interior sigue helado;
// meteorito de Colby (Wisconsin, 1917) hallado con escarcha.
export const T = {
  peliculas: 2.33, // películas
  final: 5.75, // final
  escarcha: 7.64, // escarcha
  meteorito: 8.80, // meteorito
  atmosfera: 13.77, // atmósfera
  funde: 16.25, // funde
  segundos: 17.96, // segundos
  desprende: 19.93, // desprende
  roca: 21.96, // roca
  helado: 24.76, // helado
  frenado: 26.62, // frenado
  mayoria: 30.55, // mayoría
  yp: 33.24, // ¿Y
  encontraron: 36.80, // encontraron
  escarcha2: 39.56, // escarcha
  eso: 40.55, // eso
  fin: 42.62, // FIN
};

const CIELO = "#0E1430";
const HIELO = "#9AD8FF";

// Roca: núcleo frío (azul) y corteza que puede brillar
const Roca: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly brillo?: number; readonly corte?: number; readonly escarcha?: number }> = ({ x, y, r, brillo = 0, corte = 0, escarcha = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-r} 0 Q ${-r} ${-r} 0 ${-r} Q ${r * 1.1} ${-r * 0.9} ${r} ${r * 0.1} Q ${r * 0.8} ${r} 0 ${r} Q ${-r * 0.9} ${r} ${-r} 0 Z`} fill="#5A4E46" stroke="#FF8A2A" strokeWidth={r * 0.12 * brillo} />
    <circle r={r * 0.9} fill="#FF8A2A" opacity={brillo * 0.35} />
    <circle r={r * 0.62} fill={HIELO} opacity={corte} />
    {Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return <circle key={i} cx={r * 0.95 * Math.cos(a)} cy={r * 0.95 * Math.sin(a)} r={r * 0.09} fill="#F0FAFF" opacity={escarcha} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <line x1={900} y1={620} x2={560} y2={1000} stroke="#FF8A2A" strokeWidth={30} strokeLinecap="round" opacity={0.5} />
    <Roca x={540 + 6 * Math.sin(t * 20)} y={1020} r={110} brillo={1} />
    <Texto x={540} y={1330} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿los meteoritos llegan ardiendo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.peliculas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color="#FF8A2A" />
    </>
  );
};

// B. En las películas caen al rojo vivo + bucle abierto (uno con escarcha)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.peliculas, T.meteorito], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A1410" />
        <rect x={140} y={640} width={800} height={500} rx={20} fill="#000" stroke="#444" strokeWidth={10} />
        <Roca x={540} y={880} r={90} brillo={1} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${300 + i * 200} 1500 q 30 -120 0 -220 q 40 60 60 120 q 20 -60 0 -120 q 60 100 20 220 Z`} fill="#FF6A2A" opacity={aparece(t, T.peliculas + 0.8) * (0.7 + 0.3 * Math.sin(t * 12 + i))} />
        ))}
        <BucleAbierto t={t} d={T.final} hasta={T.meteorito} texto="uno que apareció con escarcha: al final" />
      </Lienzo>
      <Particulas t={t} d={T.peliculas + 0.8} x={540} y={1300} n={20} color="#FF8A2A" semilla="peli" />
    </>
  );
};

// C. Millones de años en el espacio, helado; al entrar la superficie se funde solo unos segundos
export const Entrada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const br = interpolate(t, [T.atmosfera, T.funde, T.segundos + 1, T.desprende + 1], [0, 1, 1, 0.2], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.meteorito, T.roca], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1100} width={1200} height={420} fill="#2A4A8A" opacity={aparece(t, T.atmosfera) * 0.6} />
        <Roca x={540} y={interpolate(t, [T.meteorito, T.desprende], [800, 1000], clamp)} r={120} brillo={br} />
        <g opacity={aparece(t, T.meteorito) * (1 - aparece(t, T.atmosfera))}>
          <Cifra x={540} y={1300} texto="−270 °C" sub="millones de años en el espacio" color={HIELO} />
        </g>
        <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.segundos)}>
          <Texto x={540} y={666} size={42} color="#FF8A2A">
            se funde solo unos segundos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.funde} x={540} y={900} tam={120} color="#FF8A2A" />
      <Particulas t={t} d={T.desprende} x={540} y={1000} n={26} color="#FF8A2A" semilla="ablacion" />
    </>
  );
};

// D. La capa derretida se desprende y se lleva el calor; la roca conduce mal y el centro sigue helado
export const Corte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.roca, T.frenado], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Roca x={540} y={1020} r={220} brillo={0.4} corte={aparece(t, T.roca)} />
        <g opacity={aparece(t, T.roca)}>
          <Flecha x1={850} y1={760} x2={720} y2={880} color="#FF8A2A" />
          <Texto x={880} y={730} size={34} color="#FF8A2A">
            capa fina
          </Texto>
        </g>
        <Texto x={540} y={1035} size={52} color="#0A2040" op={aparece(t, T.helado)}>
          helado
        </Texto>
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.roca)}>
          la roca conduce mal el calor
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.helado} x={540} y={1020} r={260} color={HIELO} />
    </>
  );
};

// E. Los últimos km cae frenado, sin brillar; aire frío; la mayoría llegan tibios o fríos
export const Caida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.frenado, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#6A8AB8" />
      <rect x={-60} y={1380} width={1200} height={140} fill="#4A7A3A" />
      <Roca x={540} y={interpolate(t, [T.frenado, T.mayoria], [640, 1330], clamp)} r={60} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${120 + i * 260} ${700 + ((t * 120 + i * 90) % 500)} h 90`} stroke={C.white} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      ))}
      <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.frenado)}>
        cae frenado, sin brillar
      </Texto>
      <Tarjeta x={190} y={1180} w={700} h={100} op={aparece(t, T.mayoria)}>
        <Texto x={540} y={1246} size={42} color={HIELO}>
          llegan tibios o fríos
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// F. ¿Y la escarcha? 1917, Estados Unidos: meteorito recién caído cubierto de escarcha
export const Escarcha: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A5A3A" />
        <ellipse cx={540} cy={1180} rx={260} ry={60} fill="#2A3A22" />
        <Roca x={540} y={1100} r={150} escarcha={aparece(t, T.escarcha2)} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y la escarcha?
        </Texto>
        <g opacity={aparece(t, T.yp + 1)}>
          <Cifra x={540} y={800} texto="1917" sub="Estados Unidos" color={C.white} />
        </g>
        <Texto x={540} y={1420} size={38} color={HIELO} op={aparece(t, T.escarcha2)}>
          ¡cubierto de escarcha!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.escarcha2} x={540} y={1100} tam={110} color={HIELO} />
      <Particulas t={t} d={T.escarcha2} x={540} y={1100} n={24} color="#F0FAFF" semilla="escarcha" />
    </>
  );
};

// G. Cierre: por eso no llegan ardiendo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
