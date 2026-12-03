import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tortugacloaca/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Tortuga del río Fitzroy: respiración cloacal; ventilación enteral en ratones y cerdos (Ig Nobel 2024).
export const T = {
  australia: 2.33, // Australia
  tortuga: 3.35, // tortuga
  final: 6.33, // final
  fitzroy: 10.40, // Fitzroy
  cloaca: 11.86, // cloaca
  bolsas: 15.27, // bolsas
  pliegues: 16.22, // pliegues
  bombea: 19.42, // bombea
  oxigeno: 22.98, // oxígeno
  branquias: 24.62, // branquias
  dias: 27.49, // días
  ym: 30.11, // ¿Y
  japoneses: 31.89, // japoneses
  ratones: 33.67, // ratones
  recto: 35.93, // recto
  nobel: 37.67, // Nobel
  eso: 38.47, // eso
  fin: 40.95, // FIN
};

const RIO = "#1E6A7A";
const CAPA = "#6A7A3A";

// Tortuga de perfil nadando; `zoomCola` 0-1 resalta la cloaca
const Tortuga: React.FC<{ readonly t: number; readonly x?: number; readonly y?: number; readonly s?: number; readonly cola?: number }> = ({ t, x = 540, y = 1050, s = 1, cola = 0 }) => (
  <g transform={`translate(${x} ${y + 10 * Math.sin(t * 1.5)}) scale(${s})`}>
    <path d={`M -160 40 l -60 ${40 + 15 * Math.sin(t * 3)} l 50 -10 Z`} fill="#8A9A5A" />
    <path d={`M 120 40 l 50 ${45 + 15 * Math.sin(t * 3 + 1)} l -40 -5 Z`} fill="#8A9A5A" />
    <ellipse cx={0} cy={0} rx={200} ry={110} fill={CAPA} />
    <path d="M -120 -40 L -40 -70 L 40 -70 L 120 -40 L 80 30 L -80 30 Z" fill="#5A6A2A" stroke="#3A4A1A" strokeWidth={5} />
    <ellipse cx={230} cy={-10} rx={60} ry={42} fill="#8A9A5A" />
    <circle cx={255} cy={-22} r={8} fill="#1A1A1A" />
    <path d="M -200 20 l -40 10 l 40 10 Z" fill="#8A9A5A" />
    <circle cx={-205} cy={30} r={14} fill="#FF6A8A" opacity={cola} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={RIO} />
    <Tortuga t={t} y={1100} cola={1} />
    <Texto x={540} y={820} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿respira por el trasero?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.australia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color="#FF6A8A" />
    </>
  );
};

// B. Río de Australia: una tortuga que casi nunca sale a tomar aire + bucle abierto (mamíferos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.australia, T.fitzroy], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={RIO} />
      <rect x={-60} y={560} width={1200} height={90} fill="#9AD0E0" opacity={0.6} />
      <Tortuga t={t} y={1150} s={0.9} cola={0} />
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={i} cx={700 + 30 * Math.sin(i)} cy={1000 - ((t * 120 + i * 80) % 350)} r={10} fill={C.white} opacity={0.5 * (1 - aparece(t, T.tortuga))} />
      ))}
      <Tarjeta x={290} y={700} w={500} h={110} op={aparece(t, T.australia)}>
        <Texto x={540} y={772} size={46} color={C.yellow}>
          Australia
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.fitzroy} texto="qué mamíferos también pueden: al final" />
    </Lienzo>
  );
};

// C. Tortuga del río Fitzroy: en la cloaca, dos bolsas con pliegues llenos de vasos sanguíneos
export const Cloaca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fitzroy, T.bombea], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={RIO} />
        <Tortuga t={t} x={760} y={760} s={0.55} cola={aparece(t, T.cloaca)} />
        <Tarjeta x={190} y={590} w={500} h={100} op={aparece(t, T.fitzroy)}>
          <Texto x={440} y={656} size={40} color={C.yellow}>
            río Fitzroy
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.bolsas)}>
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${340 + i * 400} 1170)`}>
              <ellipse cx={0} cy={0} rx={160} ry={200} fill="#E88AA0" />
              {Array.from({ length: 6 }, (_, k) => (
                <path key={k} d={`M -120 ${-150 + k * 60} q 30 -25 60 0 q 30 25 60 0 q 30 -25 60 0`} stroke="#B8506A" strokeWidth={6} fill="none" opacity={aparece(t, T.pliegues)} />
              ))}
            </g>
          ))}
        </g>
        <Texto x={540} y={1440} size={38} color={C.white} op={aparece(t, T.pliegues)}>
          pliegues llenos de vasos sanguíneos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cloaca} x={656} y={777} tam={60} color="#FF6A8A" />
    </>
  );
};

// D. Bombea agua dentro y fuera; los pliegues sacan el oxígeno como branquias. Puede quedarse días bajo el agua
export const Bombea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ciclo = Math.sin(t * 4);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bombea, T.ym], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={RIO} />
        <ellipse cx={600} cy={1050} rx={220 + 30 * ciclo} ry={260 + 30 * ciclo} fill="#E88AA0" />
        <g opacity={aparece(t, T.bombea)}>
          <Flecha x1={200} y1={1050 - 40} x2={360} y2={1050 - 40} color={C.cyan} op={ciclo > 0 ? 1 : 0.3} />
          <Flecha x1={360} y1={1050 + 40} x2={200} y2={1050 + 40} color={C.cyan} op={ciclo > 0 ? 0.3 : 1} />
        </g>
        <g opacity={aparece(t, T.oxigeno)}>
          {Array.from({ length: 10 }, (_, i) => (
            <Texto key={i} x={480 + (i % 4) * 70} y={950 + Math.floor(i / 4) * 90 + 10 * Math.sin(t * 3 + i)} size={34} color={C.white}>
              O₂
            </Texto>
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.branquias)}>
          como si fueran branquias
        </Texto>
        <Tarjeta x={240} y={1360} w={600} h={100} op={aparece(t, T.dias)}>
          <Texto x={540} y={1426} size={42} color={C.cyan}>
            días bajo el agua
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.oxigeno} x={600} y={1050} n={20} color={C.cyan} semilla="o2" />
    </>
  );
};

// E. ¿Y los mamíferos? En Japón oxigenaron ratones y cerdos con un líquido por el recto: premio Ig Nobel
export const Mamiferos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ym, T.eso], [1, 1.06])}>
        <Texto x={540} y={650} size={46} color={C.yellow} op={aparece(t, T.ym)}>
          ¿y los mamíferos?
        </Texto>
        <g opacity={aparece(t, T.japoneses)}>
          <rect x={390} y={720} width={300} height={200} fill={C.white} />
          <circle cx={540} cy={820} r={60} fill="#D83A3A" />
        </g>
        <g opacity={aparece(t, T.ratones)} transform="translate(340 1150)">
          <ellipse cx={0} cy={0} rx={110} ry={60} fill="#C8C8D0" />
          <circle cx={100} cy={-20} r={40} fill="#C8C8D0" />
          <circle cx={95} cy={-60} r={22} fill="#E8B0B8" />
          <circle cx={125} cy={-25} r={6} fill="#1A1A1A" />
          <path d="M -110 10 q -60 20 -90 -30" stroke="#E8B0B8" strokeWidth={6} fill="none" />
        </g>
        <g opacity={aparece(t, T.ratones)} transform="translate(760 1150)">
          <ellipse cx={0} cy={0} rx={140} ry={85} fill="#F0A0B0" />
          <circle cx={130} cy={-10} r={55} fill="#F0A0B0" />
          <ellipse cx={175} cy={0} rx={20} ry={16} fill="#D8808A" />
          <circle cx={140} cy={-30} r={7} fill="#1A1A1A" />
        </g>
        <Tarjeta x={290} y={1330} w={500} h={110} op={aparece(t, T.nobel)}>
          <Texto x={540} y={1402} size={46} color={C.yellow}>
            premio Ig Nobel
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.nobel} x={540} y={1385} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso esta tortuga respira por el trasero (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
