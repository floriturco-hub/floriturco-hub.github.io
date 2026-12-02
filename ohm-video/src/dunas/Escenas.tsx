import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Reloj, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/dunas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Dunas cantoras (~35 en el mundo): avalanchas sincronizadas ~70-110 Hz; El Bramador (Copiapó).
export const T = {
  duna: 0.66, // duna
  desiertos: 2.33, // desiertos
  desliza: 3.85, // desliza
  zumbido: 5.53, // zumbido
  motor: 7.05, // motor
  final: 8.36, // final
  decenas: 11.49, // decenas
  seca: 15.20, // seca
  redondos: 16.80, // redondos
  tamano: 19.02, // tamaño
  avalancha: 20.29, // avalancha
  chocan: 23.20, // chocan
  ritmo: 24.47, // ritmo
  vibra: 26.62, // vibra
  altavoz: 27.93, // altavoz
  grave: 29.38, // grave
  kilometros: 30.62, // kilómetros
  minutos: 32.07, // minutos
  chile2: 33.38, // Chile
  copiapo: 34.47, // Copiapó
  bramador: 36.73, // Bramador
  eso: 37.74, // eso
  fin: 39.20, // FIN
};

const ARENA = "#E8B868";

const Duna: React.FC<{ readonly t: number; readonly desliza?: number; readonly ondas?: number }> = ({ t, desliza = 0, ondas = 0 }) => (
  <g>
    <path d="M -60 1400 Q 200 1360 420 900 Q 480 820 560 860 Q 760 1000 1140 1380 L 1140 1520 L -60 1520 Z" fill={ARENA} />
    <path d={`M 470 860 Q ${640 + 40 * desliza} ${960 + 100 * desliza} ${760 + 200 * desliza} ${1080 + 200 * desliza}`} stroke="#C8984A" strokeWidth={30} fill="none" strokeLinecap="round" opacity={desliza > 0 ? 1 : 0} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${640 + i * 30} ${900 - i * 40} q ${60 + i * 30} ${-40 - i * 20} ${120 + i * 60} 0`} stroke={C.yellow} strokeWidth={6} fill="none" opacity={ondas * (0.5 + 0.5 * Math.sin(t * 8 - i))} transform={`translate(0 ${-((t * 30) % 30)})`} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Duna t={t} desliza={1} ondas={1} />
    <Texto x={880} y={700} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta duna canta?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.desiertos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ARENA} />
    </>
  );
};

// B. Al deslizarse la arena se oye un zumbido grave, como un motor lejano + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.desiertos, T.decenas], [1, 1.05])}>
      <Duna t={t} desliza={interpolate(t, [T.desliza, T.zumbido + 0.5], [0, 1], clamp)} ondas={aparece(t, T.zumbido)} />
      <Texto x={540} y={760} size={40} color={C.yellow} op={aparece(t, T.motor)}>
        «mmmmmm…»
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.decenas} texto="la duna que brama en Chile: al final" />
    </Lienzo>
  );
};

// C. Solo unas decenas de dunas lo hacen: arena muy seca, granos redondos, pulidos y del mismo tamaño
export const Requisitos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.decenas, T.avalancha], [1, 1.05])}>
      <g opacity={aparece(t, T.decenas)}>
        <circle cx={540} cy={800} r={150} fill="#2A5AA8" />
        {new Array(30).fill(0).map((_, i) => (
          <circle key={i} cx={540 + (random(`d${i}`) - 0.5) * 240} cy={800 + (random(`dy${i}`) - 0.5) * 240} r={6} fill={C.yellow} opacity={(random(`d${i}`) - 0.5) ** 2 + (random(`dy${i}`) - 0.5) ** 2 < 0.25 ? 1 : 0} />
        ))}
        <Texto x={540} y={1010} size={32} color={C.white}>
          solo unas decenas en el mundo
        </Texto>
      </g>
      {[
        ["muy seca", T.seca],
        ["granos redondos y pulidos", T.redondos],
        ["del mismo tamaño", T.tamano],
      ].map(([txt, d], i) => (
        <g key={i} opacity={aparece(t, d as number)}>
          <Visto x={220} y={1110 + i * 110} s={30} />
          <Texto x={290} y={1122 + i * 110} size={34} color={ARENA} anchor="start">
            {txt as string}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// D. En la avalancha, los granos chocan al mismo ritmo y la capa vibra como la membrana de un altavoz
export const Avalancha: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sync = t > T.ritmo ? Math.sin(t * 14) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.avalancha, T.grave], [1, 1.05])}>
        <path d="M 120 760 L 960 1300 L 960 1420 L 120 1420 Z" fill="#C8984A" />
        {new Array(24).fill(0).map((_, i) => {
          const u = ((t * 0.3 + i / 24) % 1);
          const x = 140 + u * 760;
          const y = 760 + u * 490 - 30 - Math.abs(t > T.ritmo ? sync : Math.sin(t * 10 + i * 1.7)) * 18;
          return <circle key={i} cx={x} cy={y} r={16} fill={ARENA} stroke="#A8783A" strokeWidth={2} opacity={aparece(t, T.avalancha)} />;
        })}
        <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.chocan)}>
          chocan al mismo ritmo
        </Texto>
        <g opacity={aparece(t, T.altavoz)} transform="translate(800 820)">
          <path d="M -60 -50 L -20 -50 L 40 -100 L 40 100 L -20 50 L -60 50 Z" fill="#5A5668" />
          <path d={`M 60 -60 Q ${90 + 10 * sync} 0 60 60`} stroke={C.yellow} strokeWidth={8} fill="none" />
        </g>
        <Texto x={540} y={1465} size={30} color={C.yellow} op={aparece(t, T.vibra)}>
          la capa vibra como un altavoz
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.vibra} x={540} y={1000} r={280} color={C.yellow} />
    </>
  );
};

// E. Un sonido grave que se oye a kilómetros y dura varios minutos
export const Sonido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pts = new Array(70).fill(0).map((_, i) => `${180 + i * 10},${820 + 60 * Math.sin(i * 0.2 - t * 4)}`);
  return (
    <Lienzo zoom={interpolate(t, [T.grave, T.chile2], [1, 1.05])}>
      <polyline points={pts.join(" ")} fill="none" stroke={C.yellow} strokeWidth={8} opacity={aparece(t, T.grave)} />
      <Texto x={540} y={960} size={36} color={C.yellow} op={aparece(t, T.grave)}>
        grave
      </Texto>
      <g opacity={aparece(t, T.kilometros)}>
        <line x1={180} y1={1120} x2={900} y2={1120} stroke={C.grey} strokeWidth={4} strokeDasharray="14 10" />
        <Texto x={540} y={1180} size={32} color={C.white}>
          se oye a kilómetros
        </Texto>
      </g>
      <Reloj x={540} y={1340} r={80} frac={(t * 0.3) % 1} op={aparece(t, T.minutos)} />
      <Texto x={760} y={1350} size={30} color={C.white} op={aparece(t, T.minutos)} anchor="start">
        minutos
      </Texto>
    </Lienzo>
  );
};

// F. Cerca de Copiapó, en Chile, un cerro de arena llamado El Bramador
export const Bramador: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.chile2, T.eso], [1, 1.06])}>
        <Duna t={t} desliza={1} ondas={aparece(t, T.bramador)} />
        <Tarjeta x={190} y={600} w={700} h={150} op={aparece(t, T.bramador - 0.1)}>
          <Texto x={540} y={670} size={50} color={C.yellow}>
            El Bramador
          </Texto>
          <Texto x={540} y={725} size={30} color={C.white} op={aparece(t, T.copiapo)}>
            Copiapó, Chile
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.bramador} x={540} y={670} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso esta duna canta (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
