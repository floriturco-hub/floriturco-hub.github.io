import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/huracanbomba/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). NOAA: calor de un huracán ≈ una bomba de 10 megatones cada 20 minutos.
export const T = {
  huracan: 1.10, // huracán
  pregunta: 3.08, // pregunta
  bomba: 4.76, // bomba
  final: 6.68, // final
  problema: 9.70, // problema
  tamano: 10.60, // tamaño
  enorme: 12.44, // enorme
  pequena: 14.08, // pequeña
  presion: 16.20, // presión
  probable: 18.72, // probable
  camino: 20.00, // camino
  vientos: 22.06, // vientos
  radiactiva: 23.28, // radiactiva
  costas: 24.18, // costas
  proteger: 25.90, // proteger
  descarta: 29.94, // descarta
  energia2: 31.20, // energía
  calor: 34.10, // calor
  veinte: 36.28, // 20
  eso: 37.80, // eso
  fin: 39.34, // FIN
};

const Huracan: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly t: number }> = ({ x, y, r = 320, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${-t * 30})`}>
    <circle r={r} fill="#E9EEF5" opacity={0.12} />
    <circle r={r * 0.75} fill="#E9EEF5" opacity={0.12} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <path key={i} d={`M ${r * 0.14} 0 C ${r * 0.4} ${-r * 0.3} ${r * 0.85} ${-r * 0.1} ${r * 1.0} ${r * 0.35}`} stroke="#F2F6FF" strokeWidth={r * (0.07 + 0.03 * (i % 2))} fill="none" opacity={0.55 + 0.2 * (i % 3) / 2} strokeLinecap="round" transform={`rotate(${i * 51.4})`} />
    ))}
    <circle r={r * 0.2} fill="#F2F6FF" opacity={0.5} />
    <circle r={r * 0.09} fill="#0B1A3A" />
  </g>
);

const Bomba: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={30} ry={70} fill="#5A6070" />
    <path d="M -30 -50 L -50 -100 L 50 -100 L 30 -50 Z" fill="#3A4050" />
    <circle cx={0} cy={0} r={14} fill={C.yellow} />
  </g>
);

const Mar: React.FC = () => <rect x={-60} y={560} width={1200} height={960} fill="#0E3A6A" opacity={0.6} />;

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mar />
    <Huracan x={540} y={1060} t={t} />
    <Bomba x={820} y={760} s={0.9} r={20} />
    <Texto x={260} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no bombardean un huracán?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pregunta], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Alguien pregunta por qué no le lanzan una bomba nuclear + bucle abierto (la energía)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.bomba, T.problema], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pregunta, T.problema], [1, 1.05])}>
        <Mar />
        <Huracan x={540} y={1100} r={280} t={t} />
        <Bomba x={540} y={700 + 300 * cae} s={0.8} />
        <BucleAbierto t={t} d={T.final} hasta={T.problema} texto="cuánta energía libera un huracán: al final" />
      </Lienzo>
    </>
  );
};

// C. El problema es el tamaño: enorme para nosotros, pequeña para un huracán
export const Tamano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.problema, T.probable], [1, 1.05])}>
        <Mar />
        <Huracan x={540} y={1020} r={380} t={t} />
        <circle cx={700} cy={980} r={18 + 6 * Math.sin(t * 8)} fill={C.orange} opacity={aparece(t, T.pequena)} filter="url(#brillo)" />
        <Texto x={540} y={660} size={44} color={C.white} op={aparece(t, T.tamano)}>
          el problema: el tamaño
        </Texto>
        <Texto x={760} y={940} size={30} color={C.orange} op={aparece(t, T.pequena)} anchor="start">
          ← la bomba
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.cyan} op={aparece(t, T.presion)}>
          ni baja su presión ni lo enfría
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Lo más probable: seguiría su camino como si nada
export const Sigue: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.probable, T.vientos], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.probable, T.vientos], [1, 1.05])}>
        <Mar />
        <path d="M 160 1360 Q 400 1100 600 1000 T 980 700" stroke={C.white} strokeWidth={4} strokeDasharray="14 12" fill="none" opacity={0.6} />
        <Huracan x={200 + 600 * k} y={1320 - 480 * k} r={200} t={t} />
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.camino)}>
          seguiría como si nada
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Los vientos llevarían la lluvia radiactiva a las costas; la NOAA lo descarta
export const Lluvia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vientos, T.energia2], [1, 1.05])}>
        <Mar />
        <path d="M 700 1520 L 760 1200 Q 860 1100 1140 1080 L 1140 1520 Z" fill="#5A7A4A" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={820 + i * 70} y={1160 - i * 20} width={50} height={90 + i * 20} fill="#8A90A4" />
        ))}
        <Huracan x={330} y={1000} r={220} t={t} />
        <g opacity={aparece(t, T.radiactiva)}>
          {new Array(14).fill(0).map((_, i) => {
            const u = (t * 0.6 + i / 14) % 1;
            return <circle key={i} cx={400 + u * 520} cy={900 + (i % 4) * 60 + u * 120} r={10} fill="#9AE84A" opacity={1 - u * 0.5} />;
          })}
        </g>
        <Texto x={540} y={660} size={40} color="#9AE84A" op={aparece(t, T.radiactiva)}>
          lluvia radiactiva
        </Texto>
        <Texto x={900} y={1400} size={32} color={C.white} op={aparece(t, T.costas)}>
          la costa
        </Texto>
        <Tarjeta x={190} y={1300} w={420} h={110} op={aparece(t, T.descarta - 0.3)}>
          <Texto x={400} y={1370} size={40} color={C.yellow}>
            NOAA: no
          </Texto>
        </Tarjeta>
        <Cruz x={560} y={1290} s={40} op={aparece(t, T.descarta)} />
      </Lienzo>
    </>
  );
};

// F. Según la NOAA, un huracán libera calor como una gran bomba nuclear cada 20 minutos
export const Energia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const frac = ((t - T.veinte) / 3) % 1;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.energia2, T.eso], [1, 1.06])}>
        <Mar />
        <Huracan x={540} y={1120} r={300} t={t} />
        <Cifra x={540} y={720} texto="1 bomba / 20 min" sub="calor liberado por un huracán" op={aparece(t, T.calor - 0.2)} color={C.orange} w={700} />
        <Reloj x={880} y={1360} r={90} frac={Math.max(0, frac)} op={aparece(t, T.veinte)} color={C.orange} />
      </Lienzo>
      <Destello t={t} d={T.veinte} x={540} y={1120} tam={160} color={C.orange} />
      <Particulas t={t} d={T.veinte} x={540} y={1120} n={30} semilla="hu" velocidad={400} gravedad={0} vida={0.9} duracion={0.2} colores={[C.orange, C.yellow]} />
      <Onda t={t} d={T.veinte} x={540} y={1120} r={420} color={C.orange} />
    </>
  );
};

// G. Cierre: por eso no bombardean un huracán (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
