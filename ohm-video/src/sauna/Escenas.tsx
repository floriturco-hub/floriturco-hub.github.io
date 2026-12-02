import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Medidor, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sauna/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Conductividad/convección: el agua transfiere calor ~25 veces más rápido que el aire; löyly.
export const T = {
  noventa: 0.80, // noventa
  finlandesa: 2.76, // finlandesa
  tranquila: 6.95, // tranquila
  final: 7.93, // final
  sesenta: 9.38, // sesenta
  temperatura: 12.65, // temperatura
  rapido: 14.33, // rápido
  conductor: 17.02, // conductor
  moleculas: 18.40, // moléculas
  chocan: 19.56, // chocan
  seco: 22.87, // seco
  sudor: 23.82, // sudor
  enfria: 25.53, // enfría
  piedras: 27.49, // piedras
  condensa: 29.20, // condensa
  calor2: 31.86, // calor
  agua2: 32.84, // agua
  veinticinco: 34.55, // veinticinco
  asi: 37.09, // Así
  fin: 38.98, // FIN
};

const MADERA = "#C8925A";

const Sauna: React.FC<{ readonly t: number; readonly vapor?: number }> = ({ t, vapor = 0 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={MADERA} />
    {new Array(14).fill(0).map((_, i) => (
      <line key={i} x1={-60} y1={600 + i * 70} x2={1140} y2={600 + i * 70} stroke="#A8723A" strokeWidth={4} />
    ))}
    <rect x={100} y={1200} width={880} height={60} fill="#8A5A2A" />
    <rect x={100} y={1260} width={40} height={260} fill="#8A5A2A" />
    <rect x={940} y={1260} width={40} height={260} fill="#8A5A2A" />
    <g transform="translate(860 1100)">
      <rect x={-90} y={0} width={180} height={100} fill="#3A3A44" />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={-60 + i * 30} cy={-6 - (i % 2) * 12} rx={30} ry={20} fill="#6A6A7A" />
      ))}
    </g>
    {new Array(8).fill(0).map((_, i) => {
      const u = (t * 0.5 + i / 8) % 1;
      return <circle key={i} cx={820 + (random(`v${i}`) - 0.5) * 300 - 300 * u} cy={1060 - u * 400} r={40 + 60 * u} fill="#FFFFFF" opacity={0.35 * vapor * (1 - u)} />;
    })}
  </g>
);

const Termometro: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly txt: string; readonly op?: number }> = ({ x, y, v, txt, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <rect x={-26} y={-200} width={52} height={260} rx={26} fill="#2A2448" stroke={C.white} strokeWidth={5} />
    <circle cx={0} cy={80} r={46} fill={C.red} />
    <rect x={-12} y={60 - 250 * v} width={24} height={250 * v} fill={C.red} />
    <Texto x={0} y={-230} size={40} color={C.white}>
      {txt}
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Sauna t={t} vapor={0.6} />
    <Persona x={420} y={1200} s={1} color="#E8B48E" />
    <Termometro x={200} y={880} v={0.9} txt="90 °C" />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo aguantas noventa grados?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.finlandesa], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.orange} />
    </>
  );
};

// B. En una sauna finlandesa el aire está a 90 °C y la gente tranquila + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.finlandesa, T.temperatura], [1, 1.05])}>
      <Sauna t={t} vapor={0.3} />
      <Persona x={360} y={1200} s={0.9} color="#E8B48E" />
      <Persona x={600} y={1200} s={0.9} color="#D8A47E" />
      <Termometro x={200} y={880} v={0.9} txt="90 °C" op={aparece(t, T.finlandesa)} />
      <Texto x={540} y={1440} size={34} color="#1A1630" op={aparece(t, T.tranquila)}>
        y todos tan tranquilos
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.temperatura} texto="por qué el agua a 60 °C sí quema: al final" />
    </Lienzo>
  );
};

// C. Importa qué tan rápido te pasa el calor: el aire es mal conductor, pocas moléculas que chocan poco
export const Rapido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.temperatura, T.seco], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A1A14" />
      <Texto x={540} y={660} size={34} color={C.white} op={aparece(t, T.rapido)}>
        ¿qué tan rápido te pasa el calor?
      </Texto>
      <rect x={760} y={760} width={320} height={640} fill="#E8B48E" />
      <Texto x={920} y={1450} size={28} color="#E8B48E" op={aparece(t, T.chocan)}>
        tu piel
      </Texto>
      {new Array(9).fill(0).map((_, i) => {
        const x = 120 + ((t * 120 + random(`m${i}`) * 600) % 620);
        const y = 800 + random(`my${i}`) * 560;
        return <circle key={i} cx={x} cy={y} r={18} fill={C.orange} opacity={aparece(t, T.moleculas)} />;
      })}
      <Texto x={380} y={1450} size={30} color={C.orange} op={aparece(t, T.conductor)}>
        aire: pocas moléculas
      </Texto>
    </Lienzo>
  );
};

// D. El aire es seco: el sudor se evapora rápido y te enfría
export const Seco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.seco, T.piedras], [1, 1.05])}>
        <rect x={140} y={900} width={800} height={400} rx={30} fill="#E8B48E" />
        {new Array(8).fill(0).map((_, i) => {
          const u = (t * 0.7 + random(`s${i}`)) % 1;
          return <circle key={i} cx={200 + i * 95} cy={890 - u * 200 * aparece(t, T.enfria)} r={18 * (1 - u * aparece(t, T.enfria))} fill="#6AC8FF" opacity={aparece(t, T.sudor)} />;
        })}
        <Texto x={540} y={720} size={36} color={C.white} op={aparece(t, T.seco)}>
          aire seco
        </Texto>
        <Texto x={540} y={1400} size={36} color={C.cyan} op={aparece(t, T.enfria)}>
          el sudor se evapora y te enfría
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.enfria} x={540} y={880} tam={70} color={C.cyan} />
    </>
  );
};

// E. Echan agua a las piedras: el vapor se condensa en tu piel y sientes mucho más calor
export const Vapor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.piedras, T.agua2], [1, 1.05])}>
        <Sauna t={t} vapor={aparece(t, T.piedras + 0.4)} />
        <Persona x={420} y={1200} s={1} color={aparece(t, T.calor2) > 0.5 ? "#E8806E" : "#E8B48E"} />
        <path d="M 760 980 Q 800 940 840 1000" stroke="#6AC8FF" strokeWidth={10} fill="none" opacity={aparece(t, T.piedras)} />
        <Texto x={540} y={660} size={34} color={C.white} op={aparece(t, T.condensa)}>
          el vapor se condensa en tu piel
        </Texto>
        <Texto x={420} y={900} size={44} color={C.red} op={aparece(t, T.calor2)}>
          ¡uf!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.calor2} x={420} y={1080} r={200} color={C.red} />
    </>
  );
};

// F. El agua transfiere el calor unas 25 veces más rápido que el aire
export const Agua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agua2, T.asi], [1, 1.06])}>
        <Medidor x={230} y={860} w={620} valor={0.035 * aparece(t, T.agua2)} color={C.orange} etiqueta="aire a 90 °C" />
        <Medidor x={230} y={1060} w={620} valor={0.9 * aparece(t, T.veinticinco)} color="#3A8AE8" etiqueta="agua a 60 °C" />
        <Texto x={540} y={1260} size={56} color={C.yellow} op={aparece(t, T.veinticinco)}>
          ×25 más rápido
        </Texto>
        <Texto x={540} y={1360} size={32} color={C.white} op={aparece(t, T.veinticinco)}>
          por eso el agua sí quema
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.veinticinco} x={540} y={1240} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: así aguantas noventa grados (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
