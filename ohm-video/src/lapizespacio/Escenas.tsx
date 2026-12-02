import { interpolate, random } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lapizespacio/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Fisher Space Pen (1965, financiada por Paul Fisher); NASA y URSS la compraron (1967-1969).
export const T = {
  lapiz: 1.24, // lápiz
  historia: 2.54, // historia
  millones: 4.66, // millones
  lapiz2: 8.58, // lápiz
  final: 9.53, // final
  mito: 12.00, // mito
  principio: 12.84, // principio
  nave: 16.62, // nave
  rompe: 18.62, // rompe
  flotan: 19.86, // flotan
  grafito: 20.69, // grafito
  madera: 23.42, // madera
  incendio: 24.73, // incendio
  inflamable: 26.76, // inflamable
  tinta: 29.53, // tinta
  presion: 30.98, // presión
  gravedad: 32.47, // gravedad
  pago2: 33.82, // pagó
  fisher: 35.56, // Fisher
  dinero: 36.73, // dinero
  barata: 38.33, // barata
  rusos3: 39.20, // rusos
  rusos4: 40.58, // rusos
  fin: 42.55, // FIN
};

const Lapiz: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly punta?: number; readonly op?: number }> = ({ x, y, s = 1, r = 0, punta = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op}>
    <rect x={-200} y={-22} width={320} height={44} fill={C.yellow} />
    <rect x={-240} y={-22} width={40} height={44} fill="#E89AA0" />
    <polygon points="120,-22 190,0 120,22" fill="#E8C898" />
    <polygon points="170,-7 190,0 170,7" fill="#2A2A34" opacity={punta} />
  </g>
);

const Pluma: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly corte?: number; readonly op?: number }> = ({ x, y, s = 1, r = 0, corte = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op}>
    <rect x={-220} y={-24} width={360} height={48} rx={24} fill="#C8C8D8" />
    <polygon points="140,-16 200,0 140,16" fill="#8C88A8" />
    <g opacity={corte}>
      <rect x={-200} y={-12} width={140} height={24} fill="#6AC8FF" opacity={0.6} />
      <rect x={-60} y={-12} width={190} height={24} fill="#1A2A8A" />
      <rect x={-64} y={-14} width={10} height={28} fill={C.yellow} />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Lapiz x={420} y={950 + 20 * Math.sin(t * 1.4)} r={-20} />
    <Pluma x={660} y={1180 - 20 * Math.sin(t * 1.4)} r={15} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿los rusos usaban lápiz?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.historia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. La historia: la NASA gastó millones en una pluma; los rusos usaron un lápiz + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.historia, T.mito], [1, 1.05])}>
      <g opacity={aparece(t, T.millones - 0.4)}>
        <Pluma x={300} y={900} s={0.7} />
        <Texto x={300} y={1020} size={60} color={C.yellow}>
          $$$
        </Texto>
        <Texto x={300} y={1100} size={30} color={C.white}>
          NASA
        </Texto>
      </g>
      <g opacity={aparece(t, T.lapiz2)}>
        <Lapiz x={780} y={900} s={0.7} />
        <Texto x={780} y={1100} size={30} color={C.white}>
          rusos
        </Texto>
      </g>
      <Texto x={540} y={1300} size={34} color={C.grey} op={aparece(t, T.historia)}>
        «una historia famosa…»
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.mito} texto="quién pagó la pluma: al final" />
    </Lienzo>
  );
};

// C. Es un mito: al principio los dos países usaron lápices
export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mito, T.nave], [1, 1.05])}>
        <Tarjeta x={340} y={620} w={400} h={110} op={aparece(t, T.mito - 0.1)}>
          <Texto x={540} y={690} size={52} color={C.red}>
            MITO
          </Texto>
        </Tarjeta>
        <Lapiz x={360} y={1000} s={0.6} r={-10} op={aparece(t, T.principio)} />
        <Lapiz x={720} y={1000} s={0.6} r={10} op={aparece(t, T.principio)} />
        <Texto x={540} y={1200} size={34} color={C.white} op={aparece(t, T.principio)}>
          al principio, los dos usaban lápiz
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.mito} x={540} y={675} tam={80} color={C.red} />
    </>
  );
};

// D. En una nave: la punta se rompe, los pedacitos flotan, el grafito conduce y la madera arde (Apolo 1)
export const Problemas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nave, T.tinta], [1, 1.05])}>
        <Lapiz x={420} y={760} s={0.8} punta={1 - aparece(t, T.rompe)} />
        {new Array(8).fill(0).map((_, i) => {
          const dt = Math.max(0, t - T.flotan);
          return <rect key={i} x={590 + (random(`f${i}`) - 0.3) * 300 * Math.min(1, dt)} y={760 + (random(`fy${i}`) - 0.5) * 300 * Math.min(1, dt)} width={14} height={8} fill="#2A2A34" transform={`rotate(${t * 60 + i * 40} 600 760)`} opacity={aparece(t, T.flotan)} />;
        })}
        <Texto x={540} y={940} size={30} color={C.white} op={aparece(t, T.flotan)}>
          pedacitos flotando
        </Texto>
        <g opacity={aparece(t, T.grafito)} transform="translate(300 1120)">
          <path d="M -10 -60 L 20 -10 L -5 0 L 20 60" stroke={C.yellow} strokeWidth={10} fill="none" />
          <Texto x={0} y={110} size={28} color={C.yellow}>
            conduce
          </Texto>
        </g>
        <g opacity={aparece(t, T.madera)} transform="translate(780 1120)">
          <path d={`M 0 60 Q -50 0 0 ${-60 - 10 * Math.sin(t * 9)} Q 50 0 0 60 Z`} fill={C.orange} />
          <Texto x={0} y={110} size={28} color={C.orange}>
            arde
          </Texto>
        </g>
        <Texto x={540} y={1380} size={32} color={C.red} op={aparece(t, T.incendio)}>
          tras el incendio del Apolo 1
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.grafito} x={300} y={1120} n={12} semilla="lp" velocidad={200} gravedad={0} vida={0.5} duracion={0.6} colores={[C.yellow]} />
    </>
  );
};

// E. La pluma espacial: tinta empujada por gas a presión; escribe sin gravedad
export const PlumaEspacial: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tinta, T.pago2], [1, 1.05])}>
      <Pluma x={540} y={880} s={1.6} corte={aparece(t, T.tinta - 0.2)} />
      <Flecha x1={320} y1={1000} x2={500} y2={1000} color="#6AC8FF" op={aparece(t, T.presion)} />
      <Texto x={340} y={1060} size={30} color="#6AC8FF" op={aparece(t, T.presion)}>
        gas a presión
      </Texto>
      <g opacity={aparece(t, T.gravedad)}>
        <Pluma x={540} y={1240} s={0.7} r={-160} />
        <path d="M 330 1330 Q 400 1290 470 1330 T 610 1330" stroke="#1A2A8A" strokeWidth={8} fill="none" />
        <Texto x={540} y={1430} size={32} color={C.yellow}>
          escribe sin gravedad, ¡hasta boca abajo!
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. La pagó el empresario Paul Fisher con su dinero; la NASA la compró barata, y los rusos también
export const Fisher: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pago2, T.rusos4], [1, 1.06])}>
        <Persona x={300} y={1080} s={1.1} color="#3A6A4A" op={aparece(t, T.fisher - 0.2)} />
        <Tarjeta x={460} y={640} w={480} h={110} op={aparece(t, T.fisher - 0.1)}>
          <Texto x={700} y={710} size={44} color={C.yellow}>
            Paul Fisher
          </Texto>
        </Tarjeta>
        <Texto x={700} y={830} size={30} color={C.white} op={aparece(t, T.dinero)}>
          con su propio dinero
        </Texto>
        <Pluma x={700} y={980} s={0.6} op={aparece(t, T.dinero)} />
        <g opacity={aparece(t, T.barata)}>
          <Texto x={540} y={1300} size={34} color="#3DFFA6">
            NASA: la compró barata
          </Texto>
        </g>
        <Texto x={540} y={1380} size={34} color="#3DFFA6" op={aparece(t, T.rusos3)}>
          …y los rusos también
        </Texto>
        <Cruz x={540} y={1180} s={0} op={0} />
      </Lienzo>
      <Destello t={t} d={T.rusos3} x={540} y={1370} tam={70} color="#3DFFA6" />
    </>
  );
};

// G. Cierre: los rusos no usaban solo lápiz (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.rusos4, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
