import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/panvolcan/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Rúgbrauð islandés: pan de centeno cocido ~24 h enterrado junto a fuentes termales.
export const T = {
  islandia: 2.11, // Islandia
  horno: 3.71, // horno
  entierran: 4.51, // entierran
  final: 6.54, // final
  islandia2: 8.51, // Islandia
  volcanica: 10.07, // volcánica
  caliente: 12.44, // caliente
  magma: 13.24, // magma
  fuentes: 15.13, // fuentes
  cien: 18.73, // cien
  olla: 20.80, // olla
  centeno: 21.82, // centeno
  calor: 25.16, // calor
  resultado: 26.51, // resultado
  oscuro: 27.42, // oscuro
  mantequilla: 30.84, // mantequilla
  cuanto: 32.39, // ¿Cuánto
  veinticuatro: 34.00, // veinticuatro
  eso: 35.93, // eso
  fin: 38.33, // FIN
};

const TIERRA = "#5A4030";
const MAGMA = "#FF5A1E";

// Corte del suelo con magma abajo y una olla enterrada (`olla` 0-1)
const Suelo: React.FC<{ readonly t: number; readonly calor: number; readonly olla?: number }> = ({ t, calor, olla = 0 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={240} fill="#7AA0C0" />
    <rect x={-60} y={800} width={1200} height={720} fill={TIERRA} />
    <rect x={-60} y={800} width={1200} height={30} fill="#5A8A4A" />
    <path d={`M -60 1400 Q 270 ${1340 + 20 * Math.sin(t * 2)} 540 1400 T 1140 1400 L 1140 1520 L -60 1520 Z`} fill={MAGMA} opacity={calor} filter="url(#brillo)" />
    {Array.from({ length: 6 }, (_, i) => {
      const y = 1380 - ((t * 120 + i * 90) % 520);
      return <path key={i} d={`M ${120 + i * 170} ${y} q 12 -20 0 -40 q -12 -20 0 -40`} stroke="#FF8A3D" strokeWidth={6} fill="none" opacity={calor * 0.7} />;
    })}
    <g opacity={olla} transform="translate(540 980)">
      <rect x={-110} y={-70} width={220} height={150} rx={20} fill="#3A3A44" stroke="#8A8A9A" strokeWidth={6} />
      <rect x={-90} y={-40} width={180} height={100} rx={12} fill="#6A3A1A" />
    </g>
  </g>
);

const Pan: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-160} y={-90} width={320} height={180} rx={40} fill="#4A2A14" />
    <rect x={-150} y={-80} width={300} height={40} rx={20} fill="#6A3A1A" />
    {[-90, -30, 30, 90].map((cx) => (
      <circle key={cx} cx={cx} cy={20} r={6} fill="#2A1408" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Suelo t={t} calor={1} olla={1} />
    <path d="M 760 800 L 900 600 L 1040 800 Z" fill="#4A4A54" />
    <path d="M 870 640 L 900 600 L 930 640 Z" fill={MAGMA} />
    <Texto x={540} y={720} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿pan cocinado por un volcán?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.islandia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MAGMA} />
    </>
  );
};

// B. En Islandia no usan horno: entierran la masa en el suelo + bucle abierto (cuántas horas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.islandia, T.islandia2], [1, 1.05])}>
      <Suelo t={t} calor={0.3} olla={aparece(t, T.entierran)} />
      <Tarjeta x={320} y={600} w={440} h={110} op={aparece(t, T.islandia)}>
        <Texto x={540} y={672} size={46} color={C.yellow}>
          Islandia
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.horno) * (1 - aparece(t, T.entierran))}>
        <rect x={420} y={880} width={240} height={200} rx={16} fill="#D0D0D8" />
        <rect x={450} y={920} width={180} height={120} rx={8} fill="#2A2A34" />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.islandia2} texto="cuántas horas tarda: al final" />
    </Lienzo>
  );
};

// C. Zona volcánica: el suelo está caliente por el magma; junto a las fuentes termales, casi 100 °C
export const Calor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.islandia2, T.olla], [1, 1.05])}>
        <Suelo t={t} calor={interpolate(t, [T.caliente, T.magma + 0.4], [0.2, 1], clamp)} />
        <Texto x={540} y={650} size={42} color={C.white} op={aparece(t, T.volcanica)}>
          zona volcánica
        </Texto>
        <Texto x={540} y={1460} size={44} color={C.white} op={aparece(t, T.magma)}>
          magma
        </Texto>
        <g opacity={aparece(t, T.fuentes)}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${200 + i * 40} 800 q 20 -40 0 -80 q -20 -40 0 -80`} stroke={C.white} strokeWidth={10} fill="none" opacity={0.6 + 0.3 * Math.sin(t * 3 + i)} />
          ))}
          <ellipse cx={240} cy={812} rx={110} ry={20} fill="#6ACAE0" />
        </g>
        <g opacity={aparece(t, T.cien)}>
          <Cifra x={700} y={1050} texto="~100 °C" sub="a pocos centímetros" color="#FF8A3D" />
        </g>
      </Lienzo>
      <Destello t={t} d={T.cien} x={700} y={1020} tam={80} color="#FF8A3D" />
    </>
  );
};

// D. Entierran una olla con masa de centeno, bien tapada, y se cocina despacio con calor natural
export const Olla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.olla, T.resultado], [1, 1.06])}>
        <Suelo t={t} calor={1} olla={aparece(t, T.olla)} />
        <Tarjeta x={240} y={600} w={600} h={100} op={aparece(t, T.centeno)}>
          <Texto x={540} y={666} size={42} color={C.yellow}>
            masa de pan de centeno
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1200} size={40} color={C.white} op={aparece(t, T.calor)}>
          calor natural, despacio
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.calor} x={540} y={980} r={260} color="#FF8A3D" />
    </>
  );
};

// E. Resultado: pan oscuro, denso y algo dulce; con mantequilla y pescado
export const Resultado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.resultado, T.cuanto], [1, 1.05])}>
        <Pan x={540} y={950} s={1.4} op={aparece(t, T.resultado)} />
        <Texto x={540} y={680} size={44} color={C.yellow} op={aparece(t, T.oscuro)}>
          oscuro, denso y dulce
        </Texto>
        <g opacity={aparece(t, T.mantequilla)}>
          <rect x={250} y={1200} width={180} height={110} rx={14} fill="#F4E080" />
          <path d="M 620 1260 q 80 -60 160 0 q -80 60 -160 0 Z M 780 1260 l 50 -40 l 0 80 Z" fill="#E0A0A0" />
        </g>
      </Lienzo>
      <Particulas t={t} d={T.resultado} x={540} y={950} n={20} color="#C88A4A" semilla="pan" />
    </>
  );
};

// F. ¿Cuánto tarda? Unas 24 horas bajo tierra
export const Horas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const frac = interpolate(t, [T.cuanto, T.eso], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuanto, T.eso], [1, 1.06])}>
        <Reloj x={540} y={950} r={220} frac={frac} color={C.yellow} op={aparece(t, T.cuanto)} />
        <g opacity={aparece(t, T.veinticuatro)}>
          <Cifra x={540} y={1340} texto="24 horas" sub="bajo tierra" color={C.yellow} />
        </g>
      </Lienzo>
      <Destello t={t} d={T.veinticuatro} x={540} y={1310} tam={90} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso es un pan cocinado por un volcán (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
