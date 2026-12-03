import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bambucrece/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Algunas especies de bambú crecen hasta ~90 cm/día; es una gramínea; el brote ya trae sus
// entrenudos y crece por alargamiento de células llenas de agua.
export const T = {
  bambu: 2.98, // bambú
  metro: 4.66, // metro
  final: 6.33, // final
  cuatro: 8.95, // cuatro
  hierba: 14.26, // hierba
  cesped: 15.35, // césped
  brote: 16.87, // brote
  telescopio: 20.73, // telescopio
  semanas: 22.40, // semanas
  veinte: 24.98, // veinte
  endurece: 27.93, // endurece
  yp: 28.75, // ¿Y
  celulas: 30.58, // células
  agua: 33.31, // agua
  tramos: 35.02, // tramos
  eso: 36.44, // eso
  fin: 38.76, // FIN
};

const VERDE = "#6AAA3A";
const FONDO = "#1E3A2A";

// Caña de bambú con `n` tramos visibles de alto `h` cada uno
const Cana: React.FC<{ readonly x: number; readonly n: number; readonly h: number; readonly y0?: number; readonly op?: number }> = ({ x, n, h, y0 = 1420, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: Math.ceil(n) }, (_, i) => {
      const alto = h * Math.min(1, n - i);
      return (
        <g key={i}>
          <rect x={x - 26} y={y0 - (i * h + alto)} width={52} height={alto} fill={i % 2 ? VERDE : "#7ABA4A"} />
          <rect x={x - 30} y={y0 - (i * h + alto) - 4} width={60} height={10} rx={4} fill="#4A8A2A" />
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1420} width={1200} height={100} fill="#4A3A22" />
    {[200, 400, 680, 880].map((x, i) => (
      <Cana key={x} x={x} n={5 + i % 2 + 0.3 * Math.sin(t * 2 + i)} h={140} />
    ))}
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la planta más rápida del mundo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.bambu], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Algunas especies de bambú crecen casi un metro en un día + bucle abierto (el truco)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = interpolate(t, [T.bambu, T.final], [1, 5], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.bambu, T.cuatro], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={-60} y={1420} width={1200} height={100} fill="#4A3A22" />
      <Cana x={540} n={n} h={140} />
      <line x1={700} y1={1420} x2={700} y2={720} stroke={C.white} strokeWidth={4} opacity={aparece(t, T.metro)} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={690} y1={1420 - i * 175} x2={720} y2={1420 - i * 175} stroke={C.white} strokeWidth={4} opacity={aparece(t, T.metro)} />
      ))}
      <Cifra x={300} y={900} texto="~1 m" sub="en un día" op={aparece(t, T.metro)} w={400} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.bambu)}>
        bambú
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.cuatro} texto="el truco que usa: al final" />
    </Lienzo>
  );
};

// C. Unos 4 cm por hora; parece árbol, pero es una hierba, pariente del césped y del trigo
export const Hierba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cuatro, T.brote], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Reloj x={300} y={900} r={130} frac={((t - T.cuatro) * 0.25) % 1} op={aparece(t, T.cuatro)} color={C.yellow} />
      <Cifra x={760} y={920} texto="4 cm" sub="por hora" op={aparece(t, T.cuatro)} w={380} />
      <g opacity={aparece(t, T.hierba)}>
        <Cana x={300} n={4} h={70} y0={1420} />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M ${620 + i * 30} 1420 Q ${630 + i * 30 + 10 * Math.sin(t * 2 + i)} 1340 ${640 + i * 30} 1300`} stroke="#5AAA3A" strokeWidth={8} fill="none" opacity={aparece(t, T.cesped)} />
        ))}
      </g>
      <Tarjeta x={190} y={1100} w={700} h={100} op={aparece(t, T.hierba)}>
        <Texto x={540} y={1166} size={42} color={C.yellow}>
          es una hierba
        </Texto>
      </Tarjeta>
      <Texto x={780} y={1470} size={36} color={C.white} op={aparece(t, T.cesped)}>
        pariente del césped
      </Texto>
    </Lienzo>
  );
};

// D. El brote sale con todos sus nudos, como un telescopio cerrado; en semanas pasa de 20 m y luego solo se endurece
export const Telescopio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const e = interpolate(t, [T.telescopio, T.veinte], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.brote, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1420} width={1200} height={100} fill="#4A3A22" />
        {Array.from({ length: 7 }, (_, i) => {
          const y = 1420 - i * interpolate(e, [0, 1], [24, 115]);
          return <rect key={i} x={480 + i * 5} y={y - interpolate(e, [0, 1], [24, 115])} width={120 - i * 10} height={interpolate(e, [0, 1], [24, 115])} fill={i % 2 ? VERDE : "#7ABA4A"} stroke="#4A8A2A" strokeWidth={6} opacity={aparece(t, T.brote)} />;
        })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.brote)}>
          el brote ya trae sus nudos
        </Texto>
        <Cifra x={830} y={900} texto="+20 m" op={aparece(t, T.veinte)} w={360} />
        <Texto x={830} y={1080} size={36} color={C.cyan} op={aparece(t, T.endurece)}>
          luego se endurece
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.telescopio} x={540} y={1300} tam={90} color={C.white} />
    </>
  );
};

// E. ¿Y el truco? No fabrica células nuevas: las llena de agua y las estira, y todos los tramos crecen a la vez
export const Celulas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const llena = interpolate(t, [T.agua - 0.3, T.agua + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#10202A" />
        {Array.from({ length: 5 }, (_, c) =>
          Array.from({ length: 3 }, (_, r) => {
            const h = interpolate(llena, [0, 1], [70, 170]);
            return (
              <rect key={`${c}-${r}`} x={200 + c * 140} y={1380 - (r + 1) * (h + 16)} width={120} height={h} rx={20} fill="#7FD0FF" fillOpacity={0.15 + 0.5 * llena} stroke={VERDE} strokeWidth={6} opacity={aparece(t, T.celulas)} />
            );
          }),
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y el truco?
        </Texto>
        <Tarjeta x={140} y={1400} w={800} h={100} op={aparece(t, T.agua)}>
          <Texto x={540} y={1466} size={40} color={C.cyan}>
            las llena de agua y las estira
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.tramos} x={540} y={1100} r={340} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso es la planta más rápida del mundo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
