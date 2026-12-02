import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Burbuja, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bostezo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Contagio del bostezo: más entre allegados; perros (Joly-Mascheroni 2008; Romero 2013).
export const T = {
  contagian: 0.44, // contagian
  alguien: 2.33, // alguien
  bostezas: 4.33, // bostezas
  leer: 6.62, // leer
  final: 7.78, // final
  sabe: 10.80, // sabe
  real: 14.11, // real
  ver: 15.35, // ver
  oir: 15.86, // oír
  pensar: 16.80, // pensar
  curioso: 18.76, // curioso
  familiares: 20.66, // familiares
  desconocidos: 22.11, // desconocidos
  empatia: 25.42, // empatía
  lugar: 27.53, // lugar
  bebes: 28.80, // bebés
  animal2: 32.15, // animal
  perros: 33.09, // perros
  personas: 35.20, // personas
  dueno: 37.09, // dueño
  eso: 37.82, // eso
  fin: 39.34, // FIN
};

// boca = apertura del bostezo (0..1)
const Cara: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly boca?: number; readonly color?: string; readonly op?: number }> = ({ x, y, s = 1, boca = 0, color = "#E8B48E", op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <circle cx={0} cy={0} r={150} fill={color} />
    {[-55, 55].map((dx) => (
      <path key={dx} d={boca > 0.3 ? `M ${dx - 30} -30 q 30 ${12} 60 0` : `M ${dx - 22} -40 a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0`} stroke="#2A1A10" strokeWidth={8} fill={boca > 0.3 ? "none" : "#2A1A10"} />
    ))}
    <ellipse cx={0} cy={60} rx={30 + 20 * boca} ry={8 + 62 * boca} fill="#5A1A20" />
  </g>
);

// Bostezo: sube, se mantiene y baja
const ciclo = (t: number, d: number) => interpolate(t, [d, d + 0.4, d + 1.2, d + 1.6], [0, 1, 1, 0], clamp);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cara x={540} y={1050} s={1.6} boca={ciclo(t % 3, 0.2)} />
    <Texto x={880} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué te contagian el bostezo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.alguien], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#E8B48E" />
    </>
  );
};

// B. Ves bostezar a alguien y bostezas tú; quizá con solo leer esto + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.alguien, T.sabe], [1, 1.05])}>
      <Cara x={290} y={950} s={0.9} boca={ciclo(t, T.alguien)} color="#D8A47E" />
      <Flecha x1={430} y1={950} x2={630} y2={950} color={C.yellow} op={aparece(t, T.bostezas - 0.3)} />
      <Cara x={790} y={950} s={0.9} boca={ciclo(t, T.bostezas)} />
      <Texto x={540} y={1300} size={38} color={C.white} op={aparece(t, T.leer)}>
        ¿ya bostezaste leyendo esto?
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.sabe} texto="qué animal se contagia de ti: al final" />
    </Lienzo>
  );
};

// C. No se sabe para qué bostezamos, pero el contagio es real: basta ver, oír o pensar en un bostezo
export const Real: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.sabe, T.curioso], [1, 1.05])}>
      <Texto x={540} y={660} size={36} color={C.grey} op={aparece(t, T.sabe)}>
        ¿para qué bostezamos? aún no se sabe
      </Texto>
      <Texto x={540} y={760} size={44} color={C.yellow} op={aparece(t, T.real)}>
        pero el contagio es real
      </Texto>
      <g opacity={aparece(t, T.ver)} transform="translate(230 1050)">
        <path d="M -110 0 Q 0 -80 110 0 Q 0 80 -110 0 Z" fill="#F4F0F0" />
        <circle cx={0} cy={0} r={36} fill="#3A5A8A" />
        <Texto x={0} y={150} size={34} color={C.white}>
          ver
        </Texto>
      </g>
      <g opacity={aparece(t, T.oir)} transform="translate(540 1050)">
        <path d="M -30 -90 Q 60 -100 60 0 Q 60 60 10 80 Q -20 90 -20 50" stroke="#E8B48E" strokeWidth={26} fill="none" strokeLinecap="round" />
        <Texto x={0} y={150} size={34} color={C.white}>
          oír
        </Texto>
      </g>
      <Burbuja x={850} y={1010} r={90} op={aparece(t, T.pensar)}>
        <Texto x={850} y={1025} size={40} color={C.white}>
          ¡aah!
        </Texto>
      </Burbuja>
      <Texto x={850} y={1200} size={34} color={C.white} op={aparece(t, T.pensar)}>
        pensar
      </Texto>
    </Lienzo>
  );
};

// D. Se contagia más entre familiares y amigos que entre desconocidos: empatía
export const Familia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.curioso, T.bebes], [1, 1.05])}>
        <Persona x={540} y={1080} s={1} color="#C8A040" op={aparece(t, T.curioso)} />
        {[
          [260, 900],
          [820, 900],
        ].map(([x, y], i) => (
          <g key={i} opacity={aparece(t, T.familiares)}>
            <line x1={540} y1={950} x2={x} y2={y} stroke={C.yellow} strokeWidth={12} />
            <Persona x={x} y={y + 120} s={0.8} color="#C8A040" />
          </g>
        ))}
        {[
          [220, 1300],
          [860, 1300],
        ].map(([x, y], i) => (
          <g key={i} opacity={aparece(t, T.desconocidos) * 0.6}>
            <line x1={540} y1={1050} x2={x} y2={y - 100} stroke={C.grey} strokeWidth={3} strokeDasharray="10 12" />
            <Persona x={x} y={y} s={0.6} />
          </g>
        ))}
        <Texto x={300} y={760} size={30} color={C.yellow} op={aparece(t, T.familiares)}>
          familia y amigos
        </Texto>
        <Texto x={540} y={1440} size={30} color={C.grey} op={aparece(t, T.desconocidos)}>
          desconocidos: menos
        </Texto>
        <g opacity={aparece(t, T.empatia)}>
          <path d="M 540 680 C 540 650 490 610 460 640 C 430 670 460 710 540 750 C 620 710 650 670 620 640 C 590 610 540 650 540 680 Z" fill={C.red} />
          <Texto x={700} y={710} size={38} color={C.red} anchor="start">
            empatía
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.empatia} x={540} y={690} tam={60} color={C.red} />
    </>
  );
};

// E. Los bebés y los niños muy pequeños casi no se contagian
export const Bebes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.bebes, T.animal2], [1, 1.05])}>
      <Cara x={300} y={1000} s={0.8} boca={ciclo(t, T.bebes)} color="#D8A47E" />
      <Cara x={760} y={1060} s={0.55} boca={0} color="#F0C8A0" />
      <Texto x={760} y={1250} size={34} color={C.cyan} op={aparece(t, T.bebes + 0.3)}>
        bebé: ni se inmuta
      </Texto>
    </Lienzo>
  );
};

const Perro: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly boca?: number; readonly op?: number }> = ({ x, y, s = 1, boca = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={60} rx={140} ry={90} fill="#C8925A" />
    <circle cx={0} cy={-60} r={100} fill="#D8A26A" />
    <ellipse cx={-90} cy={-60} rx={34} ry={70} fill="#8A5A30" />
    <ellipse cx={90} cy={-60} rx={34} ry={70} fill="#8A5A30" />
    <path d="M -45 -80 q 15 8 30 0 M 15 -80 q 15 8 30 0" stroke="#2A1A10" strokeWidth={7} fill="none" opacity={boca > 0.3 ? 1 : 0} />
    <circle cx={-30} cy={-80} r={10} fill="#2A1A10" opacity={boca > 0.3 ? 0 : 1} />
    <circle cx={30} cy={-80} r={10} fill="#2A1A10" opacity={boca > 0.3 ? 0 : 1} />
    <ellipse cx={0} cy={-40} rx={20} ry={14} fill="#2A1A10" />
    <ellipse cx={0} cy={0} rx={22 + 10 * boca} ry={6 + 40 * boca} fill="#7A2A30" />
  </g>
);

// F. Los perros bostezan al ver bostezar a las personas, y más si es su dueño
export const PerroBostezo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.animal2, T.eso], [1, 1.06])}>
        <Cara x={300} y={900} s={0.75} boca={ciclo(t, T.personas - 0.6)} />
        <Perro x={760} y={1050} s={1.1} boca={ciclo(t, T.personas + 0.4)} op={aparece(t, T.perros - 0.1)} />
        <Texto x={540} y={1340} size={38} color={C.yellow} op={aparece(t, T.dueno)}>
          ¡más si eres su dueño!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.personas + 0.4} x={760} y={1000} r={220} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso te contagian el bostezo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
