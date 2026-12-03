import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estrellamuerta/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Mito de las estrellas muertas: las visibles están a < ~1.000 años luz y viven millones de años.
export const T = {
  dicen: 1.82, // Dicen
  existen: 3.82, // existen
  vieja: 5.46, // vieja
  final: 6.54, // final
  cierto: 9.49, // cierto
  cercana: 12.14, // cercana
  cuatro: 13.67, // cuatro
  cientos: 15.56, // cientos
  era: 18.44, // era
  pero: 20.07, // Pero
  mil: 23.27, // mil
  yp: 24.44, // ¿Y
  millones: 27.20, // millones
  ultimos: 31.05, // últimos
  adivinar: 32.51, // adivinar
  pasar: 34.69, // pasar
  eso: 35.64, // eso
  fin: 38.18, // FIN
};

const NOCHE = "#0A1028";

const Cielo: React.FC<{ readonly t: number; readonly n?: number }> = ({ t, n = 40 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    {Array.from({ length: n }, (_, i) => (
      <circle key={i} cx={(i * 263) % 1100} cy={600 + ((i * 397) % 880)} r={2 + (i % 3)} fill={C.white} opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />
    ))}
  </g>
);

const Estrella: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly color?: string; readonly op?: number }> = ({ x, y, r, color = "#FFF0C0", op = 1 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r * 2.2} fill={color} opacity={0.2} />
    <circle cx={x} cy={y} r={r} fill={color} filter="url(#brillo)" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cielo t={t} />
    <Estrella x={540} y={950} r={50 + 4 * Math.sin(t * 3)} />
    <Texto x={540} y={1250} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿esa estrella ya murió?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dicen], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color="#FFF0C0" />
    </>
  );
};

// B. Dicen que muchas estrellas ya no existen y solo vemos su luz vieja + bucle abierto (casi nunca es verdad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dicen, T.cierto], [1, 1.05])}>
      <Cielo t={t} n={60} />
      <Tarjeta x={190} y={1250} w={700} h={110} op={aparece(t, T.dicen)}>
        <Texto x={540} y={1322} size={40} color={C.white}>
          «ya no existen, es luz vieja»
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.cierto} texto="por qué casi nunca es verdad: al final" />
    </Lienzo>
  );
};

// C. Es cierto que la luz tarda: la estrella más cercana tras el Sol, 4 años; otras, cientos. Ves cómo era
export const Luz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = ((t - T.cercana) * 0.4) % 1;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cierto, T.pero], [1, 1.05])}>
        <Cielo t={t} n={20} />
        <circle cx={160} cy={1350} r={60} fill="#3A7AD8" />
        <Texto x={160} y={1460} size={32} color={C.white}>
          Tierra
        </Texto>
        <Estrella x={900} y={780} r={36} op={aparece(t, T.cercana)} />
        <circle cx={900 - k * 740} cy={780 + k * 570} r={12} fill={C.yellow} opacity={aparece(t, T.cercana) * (k > 0 ? 1 : 0)} />
        <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.cierto)}>
          <Texto x={540} y={666} size={42} color={C.yellow}>
            la luz tarda en llegar
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.cuatro)}>
          <Cifra x={760} y={960} texto="4 años" sub="la más cercana" color={C.cyan} />
        </g>
        <Texto x={680} y={1160} size={36} color={C.white} op={aparece(t, T.cientos)}>
          otras: cientos de años
        </Texto>
        <Texto x={600} y={1300} size={34} color={C.cyan} op={aparece(t, T.era)}>
          la ves como era
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cercana} x={900} y={780} tam={70} color="#FFF0C0" />
    </>
  );
};

// D. Pero casi todas las que ves a simple vista están a menos de mil años luz
export const Cerca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.yp], [1, 1.05])}>
        <Cielo t={t} n={10} />
        <circle cx={540} cy={1060} r={380} fill="none" stroke={C.cyan} strokeWidth={6} strokeDasharray="20 14" opacity={aparece(t, T.mil)} />
        <circle cx={540} cy={1060} r={14} fill="#3A7AD8" />
        {Array.from({ length: 18 }, (_, i) => {
          const a = i * 2.1;
          const rr = 60 + ((i * 53) % 300);
          return <Estrella key={i} x={540 + rr * Math.cos(a)} y={1060 + rr * Math.sin(a)} r={8} op={aparece(t, T.pero + i * 0.05)} />;
        })}
        <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.mil)}>
          <Texto x={540} y={666} size={40} color={C.cyan}>
            casi todas: a menos de 1.000 años luz
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.mil} x={540} y={1060} r={380} color={C.cyan} />
    </>
  );
};

// E. ¿Por qué es casi imposible? Viven millones de años; que haya muerto en los últimos mil años es adivinar el minuto exacto
export const Vida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Cielo t={t} n={15} />
        <Texto x={540} y={650} size={42} color={C.yellow} op={aparece(t, T.yp)}>
          ¿por qué es casi imposible?
        </Texto>
        <g opacity={aparece(t, T.millones)}>
          <rect x={100} y={880} width={880} height={60} rx={30} fill="#3A4A7A" />
          <rect x={968} y={880} width={8} height={60} fill="#FF6A5A" opacity={aparece(t, T.ultimos)} />
          <Texto x={540} y={850} size={34} color={C.white}>
            vida de una estrella: millones de años
          </Texto>
          <Texto x={860} y={990} size={30} color="#FF6A5A" op={aparece(t, T.ultimos)}>
            últimos mil años
          </Texto>
        </g>
        <g opacity={aparece(t, T.adivinar)}>
          <Reloj x={540} y={1250} r={130} frac={(t * 0.2) % 1} color={C.cyan} />
          <Texto x={540} y={1450} size={36} color={C.cyan}>
            adivinar el minuto exacto
          </Texto>
        </g>
      </Lienzo>
      <Particulas t={t} d={T.pasar} x={540} y={1250} n={18} color="#FFF0C0" semilla="estrella" />
    </>
  );
};

// F. Cierre: por eso esa estrella seguramente no ha muerto (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
