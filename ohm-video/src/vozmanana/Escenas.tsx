import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vozmanana/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Cuerdas vocales: edema y sequedad nocturnos bajan la frecuencia fundamental.
export const T = {
  voz: 1.16, // voz
  levantas: 2.07, // levantas
  buenos: 3.13, // buenos
  ronca: 5.31, // ronca
  final: 6.33, // final
  cuerdas: 9.82, // cuerdas
  pliegues: 11.05, // pliegues
  vibran: 12.26, // vibran
  duermes: 15.35, // duermes
  liquido: 18.40, // líquido
  hinchan: 19.71, // hinchan
  boca: 21.16, // boca
  secan: 22.25, // secan
  gruesas: 23.78, // gruesas
  lento: 25.34, // lento
  aspera: 27.93, // áspera
  moco: 29.60, // moco
  recuperarla2: 31.71, // recuperarla
  agua: 32.95, // agua
  vapor: 33.78, // vapor
  tararea: 34.40, // tararea
  calentarlas: 36.00, // calentarlas
  eso: 37.13, // eso
  fin: 38.55, // FIN
};

const Onda1: React.FC<{ readonly y: number; readonly f: number; readonly a: number; readonly t: number; readonly color: string; readonly op?: number; readonly ruido?: number }> = ({ y, f, a, t, color, op = 1, ruido = 0 }) => {
  const pts = new Array(80).fill(0).map((_, i) => {
    const x = 180 + i * 9;
    const r = ruido * Math.sin(i * 7.3 + t * 30) * 0.4;
    return `${x},${y + a * (Math.sin(i * f * 0.2 - t * 8) + r)}`;
  });
  return <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={6} opacity={op} />;
};

// Cuerdas vocales vistas desde arriba; grosor 0..1; abre = vibración
const Pliegues: React.FC<{ readonly x: number; readonly y: number; readonly g?: number; readonly abre?: number; readonly seco?: number; readonly op?: number }> = ({ x, y, g = 0, abre = 0.5, seco = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={220} ry={180} fill="#7A2A3A" />
    <path d={`M -20 -150 Q ${-40 - 70 * abre - 30 * g} 0 -20 150 L -120 150 L -120 -150 Z`} fill={seco > 0.5 ? "#E8C8B8" : "#F0B8C0"} />
    <path d={`M 20 -150 Q ${40 + 70 * abre + 30 * g} 0 20 150 L 120 150 L 120 -150 Z`} fill={seco > 0.5 ? "#E8C8B8" : "#F0B8C0"} />
    <rect x={-160} y={-150} width={40 + 30 * g} height={300} fill="#F0B8C0" />
    <rect x={120 - 30 * g} y={-150} width={40 + 30 * g} height={300} fill="#F0B8C0" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <circle cx={540} cy={1260} r={160} fill={C.yellow} opacity={0.8} />
    <rect x={-60} y={1260} width={1200} height={300} fill="#0B091D" />
    <Persona x={540} y={1180} s={1.3} />
    <Onda1 y={800} f={0.6} a={50} t={t} color={C.orange} ruido={1} />
    <Texto x={880} y={700} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué amaneces con otra voz?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.levantas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Te levantas, dices buenos días y sale una voz grave y ronca + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.levantas, T.cuerdas], [1, 1.05])}>
      <rect x={250} y={1180} width={580} height={110} rx={20} fill="#8A6A4A" />
      <Persona x={540} y={1180} s={1} op={aparece(t, T.levantas)} />
      <Texto x={540} y={760} size={44} color={C.white} op={aparece(t, T.buenos)}>
        «buenos días…»
      </Texto>
      <Onda1 y={900} f={0.5} a={45} t={t} color={C.orange} ruido={1} op={aparece(t, T.buenos)} />
      <Texto x={540} y={1400} size={38} color={C.orange} op={aparece(t, T.ronca)}>
        grave y ronca
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.cuerdas} texto="cómo recuperarla rápido: al final" />
    </Lienzo>
  );
};

// C. La voz nace en las cuerdas vocales: dos pliegues que vibran cientos de veces por segundo
export const Cuerdas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vib = aparece(t, T.vibran) * (0.5 + 0.5 * Math.sin(t * 60));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuerdas, T.duermes], [1, 1.05])}>
        <Pliegues x={540} y={980} abre={vib} op={aparece(t, T.cuerdas - 0.1)} />
        <Texto x={540} y={700} size={40} color="#F0B8C0" op={aparece(t, T.pliegues)}>
          dos pliegues en la garganta
        </Texto>
        <Texto x={540} y={1280} size={36} color={C.yellow} op={aparece(t, T.vibran)}>
          vibran cientos de veces por segundo
        </Texto>
        <Onda1 y={1400} f={1.4} a={30} t={t} color={C.cyan} op={aparece(t, T.vibran)} />
      </Lienzo>
    </>
  );
};

// D. Al dormir no se mueven, acumulan líquido y se hinchan; si respiras por la boca, se secan
export const Noche: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = interpolate(t, [T.liquido, T.hinchan + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.duermes, T.gruesas], [1, 1.05])}>
        <path d="M 820 640 A 60 60 0 1 0 880 730 A 48 48 0 1 1 820 640 Z" fill={C.yellow} opacity={aparece(t, T.duermes)} />
        <Pliegues x={540} y={1000} g={g} abre={0.3} seco={aparece(t, T.secan)} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={400 + i * 140} cy={1000 + 30 * Math.sin(t * 2 + i)} r={14} fill="#6AC8FF" opacity={aparece(t, T.liquido) * (1 - aparece(t, T.secan))} />
        ))}
        <Texto x={540} y={1280} size={36} color="#6AC8FF" op={aparece(t, T.hinchan)}>
          acumulan líquido: se hinchan
        </Texto>
        <Texto x={540} y={1350} size={34} color={C.orange} op={aparece(t, T.secan)}>
          respirar por la boca: se secan
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.hinchan} x={540} y={1000} r={240} color="#6AC8FF" />
    </>
  );
};

// E. Más gruesas y secas vibran más lento: voz grave y áspera; también moco que baja de la nariz
export const Grave: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.gruesas, T.recuperarla2], [1, 1.05])}>
      <Texto x={540} y={680} size={32} color={C.grey} op={aparece(t, T.gruesas)}>
        normal
      </Texto>
      <Onda1 y={780} f={1.4} a={40} t={t} color={C.cyan} op={aparece(t, T.gruesas)} />
      <Texto x={540} y={960} size={32} color={C.orange} op={aparece(t, T.lento)}>
        en la mañana: más lento
      </Texto>
      <Onda1 y={1070} f={0.55} a={60} t={t} color={C.orange} op={aparece(t, T.lento)} ruido={aparece(t, T.aspera)} />
      <Texto x={540} y={1220} size={40} color={C.orange} op={aparece(t, T.aspera)}>
        grave y áspera
      </Texto>
      <g opacity={aparece(t, T.moco)}>
        <path d="M 540 1290 Q 520 1350 540 1400 Q 560 1350 540 1290 Z" fill="#B8E89A" />
        <Texto x={540} y={1460} size={30} color="#B8E89A">
          moco que baja de la nariz
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. Recupérala: toma agua, respira vapor y tararea suave para calentarlas
export const Recuperar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.recuperarla2, T.eso], [1, 1.05])}>
        <g opacity={aparece(t, T.agua)} transform="translate(250 1000)">
          <path d="M -70 -120 L 70 -120 L 55 120 L -55 120 Z" fill="#6AC8FF" opacity={0.5} />
          <path d="M -70 -120 L 70 -120 L 55 120 L -55 120 Z" fill="none" stroke="#BFE8FF" strokeWidth={6} />
          <Texto x={0} y={200} size={32} color="#6AC8FF">
            agua
          </Texto>
        </g>
        <g opacity={aparece(t, T.vapor)} transform="translate(540 1000)">
          <path d="M -80 40 L 80 40 L 60 120 L -60 120 Z" fill="#C8C4D8" />
          {[0, 1, 2].map((i) => {
            const u = (t * 0.6 + i / 3) % 1;
            return <path key={i} d={`M ${-40 + i * 40} ${20 - u * 160} q 20 -20 0 -40 q -20 -20 0 -40`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={1 - u} />;
          })}
          <Texto x={0} y={200} size={32} color={C.white}>
            vapor
          </Texto>
        </g>
        <g opacity={aparece(t, T.tararea)} transform="translate(830 1000)">
          <Texto x={0} y={10 + 10 * Math.sin(t * 4)} size={60} color="#FF8AD8">
            mmm♪
          </Texto>
          <Texto x={0} y={200} size={32} color="#FF8AD8">
            tararea
          </Texto>
        </g>
        <Visto x={540} y={1360} s={50} op={aparece(t, T.calentarlas)} />
      </Lienzo>
      <Destello t={t} d={T.calentarlas} x={540} y={1360} tam={70} color="#3DFFA6" />
    </>
  );
};

// G. Cierre: por eso amaneces con otra voz (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
