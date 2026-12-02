import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pielgallina/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Shwartz et al. (Ya-Chieh Hsu, Harvard), Cell 2020: músculo piloerector y células madre del folículo.
export const T = {
  erizarse: 0.80, // erizarse
  frio: 2.11, // frío
  asustas: 2.76, // asustas
  cancion: 4.11, // canción
  gallina: 6.62, // gallina
  final: 7.56, // final
  cada: 10.26, // Cada
  musculo: 11.66, // músculo
  contrae: 14.26, // contrae
  levanta: 15.42, // levanta
  abulta: 17.16, // abulta
  peludos: 18.47, // peludos
  aire: 21.38, // aire
  abriga: 21.89, // abriga
  grandes: 23.49, // grandes
  gato: 24.33, // gato
  perdimos: 25.96, // perdimos
  reflejo: 27.93, // reflejo
  pelo2: 29.45, // pelo
  harvard: 31.86, // Harvard
  nervio: 33.96, // nervio
  celulas: 35.56, // células
  frio2: 37.53, // frío
  eso: 38.55, // eso
  fin: 39.71, // FIN
};

const PIEL = "#E8B48E";

// Piel con pelitos; e = erizado (0..1)
const Piel: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly e: number; readonly op?: number }> = ({ x, y, w = 760, e, op = 1 }) => (
  <g opacity={op}>
    <rect x={x - w / 2} y={y} width={w} height={300} fill={PIEL} />
    {new Array(9).fill(0).map((_, i) => {
      const hx = x - w / 2 + 60 + i * ((w - 120) / 8);
      return (
        <g key={i}>
          <ellipse cx={hx} cy={y} rx={34} ry={20 * e} fill={PIEL} />
          <line x1={hx} y1={y - 16 * e} x2={hx + 70 * (1 - e)} y2={y - 20 - 70 * e} stroke="#5A3A20" strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Piel x={540} y={1000} e={0.5 + 0.5 * Math.sin(t * 2)} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿para qué sirve erizarse?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.frio], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={PIEL} />
    </>
  );
};

// B. Frío, susto o una canción emocionante: piel de gallina + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.frio, T.cada], [1, 1.05])}>
      <g opacity={aparece(t, T.frio)} transform="translate(240 760)">
        {[0, 1, 2].map((i) => (
          <line key={i} x1={-70} y1={0} x2={70} y2={0} stroke="#BFE8FF" strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 60})`} />
        ))}
      </g>
      <g opacity={aparece(t, T.asustas)} transform="translate(540 760)">
        <circle cx={0} cy={0} r={70} fill="#F0D060" />
        <circle cx={-24} cy={-14} r={10} fill="#2A1A10" />
        <circle cx={24} cy={-14} r={10} fill="#2A1A10" />
        <ellipse cx={0} cy={30} rx={18} ry={22} fill="#2A1A10" />
      </g>
      <g opacity={aparece(t, T.cancion)} transform="translate(840 790)">
        <ellipse cx={0} cy={0} rx={26} ry={20} fill="#FF8AD8" />
        <rect x={20} y={-90} width={9} height={90} fill="#FF8AD8" />
      </g>
      <Piel x={540} y={1060} e={aparece(t, T.gallina)} />
      <Texto x={540} y={1460} size={40} color={C.white} op={aparece(t, T.gallina)}>
        ¡piel de gallina!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.cada} texto="lo que ese músculo le hace a tu pelo: al final" />
    </Lienzo>
  );
};

// C. Cada pelo tiene un músculo diminuto: al contraerse, el pelo se levanta y la piel se abulta
export const Musculo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const e = interpolate(t, [T.contrae, T.levanta + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cada, T.peludos], [1, 1.05])}>
        <rect x={140} y={860} width={800} height={560} fill="#E8A888" />
        <path d={`M 140 860 L 440 860 Q 540 ${860 - 60 * e} 640 860 L 940 860 L 940 900 L 140 900 Z`} fill={PIEL} />
        <path d="M 520 1300 Q 500 1100 540 900" stroke="#C88A6A" strokeWidth={50} fill="none" opacity={0.6} />
        <line x1={540} y1={1250} x2={540 + 220 * (1 - e)} y2={700 - 60 * e} stroke="#5A3A20" strokeWidth={14} strokeLinecap="round" transform={`rotate(${-30 * (1 - e)} 540 1250)`} />
        <path d={`M 560 1180 Q ${640 - 30 * e} 1060 ${700 - 40 * e} 920`} stroke={C.red} strokeWidth={22 + 8 * e} fill="none" strokeLinecap="round" opacity={aparece(t, T.musculo)} />
        <Texto x={780} y={1100} size={30} color={C.red} op={aparece(t, T.musculo)}>
          músculo diminuto
        </Texto>
        <Texto x={540} y={640} size={36} color={C.white} op={aparece(t, T.levanta)}>
          el pelo se levanta
        </Texto>
        <Texto x={540} y={1470} size={34} color={PIEL} op={aparece(t, T.abulta)}>
          y la piel se abulta
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.contrae} x={640} y={1060} tam={60} color={C.red} />
    </>
  );
};

// D. En animales peludos: el pelo erizado atrapa aire y abriga, o los hace parecer más grandes, como un gato
export const Animales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = interpolate(t, [T.gato - 0.2, T.gato + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.peludos, T.perdimos], [1, 1.05])}>
        <g opacity={aparece(t, T.peludos - 0.1)} transform="translate(300 900)">
          <ellipse cx={0} cy={0} rx={150 + 30 * aparece(t, T.aire)} ry={100 + 30 * aparece(t, T.aire)} fill="#B88A5A" />
          {new Array(16).fill(0).map((_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const r = 150 + 30 * aparece(t, T.aire);
            return <line key={i} x1={Math.cos(a) * r * 0.9} y1={Math.sin(a) * r * 0.65} x2={Math.cos(a) * (r + 30)} y2={Math.sin(a) * (r * 0.66 + 30)} stroke="#8A5A30" strokeWidth={8} />;
          })}
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-60 + i * 60} cy={-10} r={16} fill="#BFE8FF" opacity={aparece(t, T.aire)} />
          ))}
          <Texto x={0} y={200} size={30} color="#BFE8FF" op={aparece(t, T.abriga)}>
            atrapa aire: abriga
          </Texto>
        </g>
        <g opacity={aparece(t, T.grandes - 0.2)} transform={`translate(780 1180) scale(${1 + 0.25 * g})`}>
          <path d={`M -120 40 Q -120 ${-60 - 60 * g} 0 ${-70 - 70 * g} Q 120 ${-60 - 60 * g} 120 40 Z`} fill="#3A3A44" />
          {new Array(10).fill(0).map((_, i) => (
            <line key={i} x1={-100 + i * 22} y1={-40 - 60 * g} x2={-104 + i * 22} y2={-70 - 90 * g} stroke="#3A3A44" strokeWidth={8} opacity={g} />
          ))}
          <circle cx={150} cy={-10} r={50} fill="#3A3A44" />
          <path d="M 120 -50 L 130 -90 L 150 -55 M 160 -55 L 180 -90 L 185 -50" fill="#3A3A44" stroke="#3A3A44" strokeWidth={6} />
          <circle cx={165} cy={-15} r={8} fill={C.yellow} />
          <Texto x={0} y={140} size={30} color={C.white}>
            parece más grande
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Perdimos casi todo el pelaje, pero el reflejo se quedó
export const Reflejo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.perdimos, T.pelo2], [1, 1.05])}>
      <Persona x={540} y={1150} s={1.4} color="#C88A6A" op={aparece(t, T.perdimos - 0.1)} />
      <Texto x={540} y={1380} size={36} color={C.grey} op={aparece(t, T.perdimos)}>
        casi sin pelaje…
      </Texto>
      <Texto x={540} y={1450} size={38} color={C.yellow} op={aparece(t, T.reflejo)}>
        …pero el reflejo se quedó
      </Texto>
    </Lienzo>
  );
};

// F. 2020, Harvard: ese músculo y su nervio despiertan las células que hacen crecer pelo con frío
export const Harvard: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const crece = interpolate(t, [T.frio2, T.frio2 + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pelo2, T.eso], [1, 1.06])}>
        <Cifra x={540} y={720} texto="2020" sub="Harvard" op={aparece(t, T.harvard - 0.3)} w={380} />
        <rect x={140} y={960} width={800} height={460} fill="#E8A888" />
        <path d="M 520 1360 Q 500 1160 540 960" stroke="#C88A6A" strokeWidth={50} fill="none" opacity={0.6} />
        <line x1={540} y1={1300} x2={540} y2={960 - 180 * crece} stroke="#5A3A20" strokeWidth={14} strokeLinecap="round" />
        <path d="M 560 1240 Q 640 1120 700 980" stroke={C.red} strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d="M 880 1400 Q 760 1300 620 1250" stroke={C.yellow} strokeWidth={8} fill="none" opacity={aparece(t, T.nervio)} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={500 + i * 40} cy={1330} r={20} fill="#3DFFA6" opacity={aparece(t, T.celulas)} filter="url(#brillo)" />
        ))}
        <Texto x={760} y={1460} size={30} color="#3DFFA6" op={aparece(t, T.celulas)}>
          células que hacen pelo
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.celulas} x={540} y={1330} r={160} color="#3DFFA6" />
    </>
  );
};

// G. Cierre: para eso sirve erizarse (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
