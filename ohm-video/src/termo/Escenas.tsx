import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/termo/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Vaso de Dewar (1892); aislamiento multicapa en naves espaciales.
export const T = {
  termo: 1.14, // termo
  cafe: 2.10, // café
  tarde: 3.58, // tarde
  final: 5.30, // final
  tres: 9.46, // tres
  tocando: 10.52, // tocando
  aire: 11.80, // aire
  radiacion: 13.02, // radiación
  bloquea: 17.30, // bloquea
  paredes: 19.10, // paredes
  vacio: 22.38, // vacío
  corrientes: 25.90, // con corrientes
  espejos: 28.40, // espejos
  tapon: 31.14, // tapón
  invento: 33.22, // inventó
  naves2: 36.64, // naves
  mantas: 37.60, // mantas
  asi: 41.14, // Así
  fin: 42.68, // FIN
};

const CAFE = "#6A3A1A";

// Termo en corte; vacio = 0..1 (puntos de aire que desaparecen); espejo = brillo de paredes
const Termo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly corte?: number; readonly vacio?: number; readonly espejo?: number; readonly t?: number }> = ({ x, y, s = 1, corte = 0, vacio = 0, espejo = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-260} width={260} height={520} rx={40} fill="#8A90A4" />
    <rect x={-90} y={-330} width={180} height={80} rx={20} fill="#3A4050" />
    <g opacity={corte}>
      <rect x={-110} y={-240} width={220} height={480} rx={30} fill="#1A1E2A" />
      <rect x={-80} y={-220} width={160} height={440} rx={24} fill={CAFE} />
      <rect x={-110} y={-240} width={220} height={480} rx={30} fill="none" stroke="#E9F0FA" strokeWidth={6 + 6 * espejo} opacity={0.4 + 0.6 * espejo} />
      <rect x={-84} y={-224} width={168} height={448} rx={26} fill="none" stroke="#E9F0FA" strokeWidth={6 + 6 * espejo} opacity={0.4 + 0.6 * espejo} />
      {new Array(16).fill(0).map((_, i) => {
        const lado = i % 2 ? 1 : -1;
        return <circle key={i} cx={lado * 97} cy={-220 + Math.floor(i / 2) * 58 + 6 * Math.sin(t * 3 + i)} r={4} fill="#BFE8FF" opacity={1 - vacio} />;
      })}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Termo x={440} y={1080} s={1.1} />
    {[0, 1, 2].map((i) => {
      const u = (t * 0.5 + i / 3) % 1;
      return <path key={i} d={`M ${400 + i * 40} ${700 - u * 120} q 20 -30 0 -60`} stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={(1 - u) * 0.6} />;
    })}
    <Texto x={820} y={800} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo guarda el calor un termo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cafe], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.orange} />
    </>
  );
};

// B. Café de la mañana sigue caliente por la tarde + bucle abierto (naves espaciales)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tarde = aparece(t, T.tarde);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cafe, T.tres], [1, 1.05])}>
        <Termo x={420} y={1100} s={1} />
        <circle cx={800} cy={760} r={70} fill={tarde > 0.5 ? C.orange : C.yellow} filter="url(#brillo)" />
        <Texto x={800} y={880} size={32} color={C.white}>
          {tarde > 0.5 ? "tarde" : "mañana"}
        </Texto>
        <Texto x={760} y={1200} size={40} color={C.orange} op={aparece(t, T.tarde)}>
          ¡sigue caliente!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.tres} texto="el truco de las naves espaciales: al final" />
      </Lienzo>
    </>
  );
};

// C. El calor escapa de tres formas: tocando, con el aire que se mueve y como radiación
export const Formas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tres, T.bloquea], [1, 1.05])}>
        <g opacity={aparece(t, T.tocando - 0.2)}>
          <rect x={150} y={900} width={200} height={140} rx={16} fill={C.red} />
          <rect x={150} y={1040} width={200} height={40} fill="#8A90A4" />
          <Texto x={250} y={1160} size={30} color={C.white}>
            tocando
          </Texto>
        </g>
        <g opacity={aparece(t, T.aire - 0.2)}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${460 + i * 50} ${1060 - 20 * Math.sin(t * 3 + i)} q -30 -60 0 -120 q 30 -60 0 -120`} stroke={C.cyan} strokeWidth={8} fill="none" />
          ))}
          <Texto x={540} y={1160} size={30} color={C.white}>
            el aire
          </Texto>
        </g>
        <g opacity={aparece(t, T.radiacion - 0.2)}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${760 + i * 40} 1060 q 20 -30 0 -60 q -20 -30 0 -60 q 20 -30 0 -60`} stroke={C.orange} strokeWidth={6} fill="none" opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />
          ))}
          <Texto x={820} y={1160} size={30} color={C.white}>
            radiación
          </Texto>
        </g>
        <Texto x={540} y={680} size={44} color={C.white} op={aparece(t, T.tres)}>
          3 formas de escapar
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Dos paredes con vacío entre ellas: sin aire, el calor no pasa ni tocando ni con corrientes
export const Vacio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bloquea, T.espejos], [1, 1.05])}>
        <Termo x={540} y={1080} s={1.1} corte={aparece(t, T.paredes - 0.3)} vacio={aparece(t, T.vacio)} t={t} />
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.bloquea)}>
          el termo bloquea las tres
        </Texto>
        <Texto x={860} y={1080} size={34} color="#BFE8FF" op={aparece(t, T.vacio)}>
          ← vacío
        </Texto>
        <Texto x={540} y={1440} size={34} color={C.cyan} op={aparece(t, T.corrientes)}>
          sin aire, el calor no pasa
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Paredes como espejos que devuelven la radiación; el tapón cierra arriba
export const Espejos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.espejos, T.invento], [1, 1.05])}>
        <Termo x={540} y={1080} s={1.1} corte={1} vacio={1} espejo={aparece(t, T.espejos)} t={t} />
        {[0, 1, 2].map((i) => {
          const u = (t * 0.8 + i / 3) % 1;
          const ida = u < 0.5;
          const k = ida ? u * 2 : 2 - u * 2;
          return <circle key={i} cx={540 - 90 * k * (i % 2 ? 1 : -1)} cy={900 + i * 120} r={10} fill={C.orange} opacity={aparece(t, T.espejos)} />;
        })}
        <Visto x={540} y={640} s={40} op={aparece(t, T.tapon)} />
        <Texto x={540} y={1440} size={36} color="#E9F0FA" op={aparece(t, T.espejos)}>
          espejos: el calor vuelve adentro
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Lo inventó James Dewar en 1892
export const Dewar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.invento, T.naves2], [1, 1.05])}>
        <Cifra x={540} y={900} texto="1892" sub="James Dewar" op={aparece(t, T.invento - 0.2)} color={C.yellow} w={420} />
        <Termo x={540} y={1250} s={0.5} />
      </Lienzo>
      <Destello t={t} d={T.invento} x={720} y={840} tam={70} color={C.yellow} />
    </>
  );
};

// G. Las naves usan mantas plateadas con el mismo truco: espejos y vacío
export const Naves: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.naves2, T.asi], [1, 1.06])}>
        {new Array(30).fill(0).map((_, i) => (
          <circle key={i} cx={random(`st${i}`) * 1080} cy={580 + random(`su${i}`) * 900} r={2 + random(`sv${i}`) * 2} fill="#FFFFFF" opacity={0.6} />
        ))}
        <g transform={`translate(540 1040) rotate(${8 * Math.sin(t * 0.8)})`}>
          <rect x={-420} y={-50} width={260} height={100} fill="#3A6AA8" />
          <rect x={160} y={-50} width={260} height={100} fill="#3A6AA8" />
          <rect x={-150} y={-150} width={300} height={300} rx={20} fill="#D8B848" opacity={0.4 + 0.6 * aparece(t, T.mantas)} />
          {new Array(6).fill(0).map((_, i) => (
            <path key={i} d={`M -150 ${-130 + i * 50} Q 0 ${-150 + i * 50} 150 ${-130 + i * 50}`} stroke="#F8E8A0" strokeWidth={4} fill="none" opacity={aparece(t, T.mantas)} />
          ))}
        </g>
        <Texto x={540} y={1340} size={38} color="#F8E8A0" op={aparece(t, T.mantas)}>
          mantas plateadas: espejos y vacío
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.mantas} x={540} y={1040} n={20} semilla="tm" velocidad={240} gravedad={0} vida={0.8} duracion={0.3} colores={["#F8E8A0", "#FFFFFF"]} />
      <Onda t={t} d={T.mantas} x={540} y={1040} r={300} color="#F8E8A0" />
    </>
  );
};

// H. Cierre: así guarda el calor un termo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
