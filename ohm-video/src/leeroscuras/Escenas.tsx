import { interpolate } from "remotion";
import { Destello, Rayos } from "../components/Efectos";
import { BucleAbierto, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/leeroscuras/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Miopía infantil: trabajo de cerca y poco tiempo al aire libre (metaanálisis).
export const T = {
  oscuras: 0.38, // oscuras
  nino: 2.40, // niño
  luz: 4.00, // luz
  ciego: 4.94, // ciego
  final: 5.74, // final
  poca: 8.74, // poca
  pupila: 9.48, // pupila
  maximo: 10.40, // máximo
  enfocar: 12.62, // enfocar
  parpadeas: 14.94, // parpadeas
  secan: 16.12, // secan
  cansancio: 17.82, // cansancio
  ardor: 18.76, // ardor
  cabeza: 20.26, // cabeza
  descansar: 22.20, // descansar
  permanente: 25.04, // permanente
  importa: 26.56, // importa
  miopia: 28.76, // miopía
  cerca: 31.44, // cerca
  aire: 32.84, // aire
  sol: 34.06, // sol
  crezca: 35.30, // crezca
  leer: 36.40, // Leer
  fin: 38.20, // FIN
};

const Ojo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly pupila?: number; readonly cierre?: number; readonly op?: number; readonly rojo?: number }> = ({ x, y, s = 1, pupila = 0.35, cierre = 0, op = 1, rojo = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -220 0 Q 0 -170 220 0 Q 0 170 -220 0 Z" fill="#F4F0F0" />
    <path d="M -150 -20 Q -100 0 -60 -10 M 150 20 Q 100 0 60 15" stroke={C.red} strokeWidth={5} opacity={rojo} />
    <circle cx={0} cy={0} r={90} fill="#5A8AC8" />
    <circle cx={0} cy={0} r={90 * pupila} fill="#0A0A14" />
    <circle cx={-28} cy={-30} r={14} fill="#FFFFFF" opacity={0.8} />
    <path d={`M -230 0 Q 0 -180 230 0 L 230 ${-200 + 200 * cierre} L -230 ${-200 + 200 * cierre} Z`} fill="#E8B48E" opacity={cierre > 0.02 ? 1 : 0} />
  </g>
);

const Libro: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -240 -20 Q -120 -60 0 -10 L 0 160 Q -120 110 -240 150 Z" fill="#F0ECE0" />
    <path d="M 240 -20 Q 120 -60 0 -10 L 0 160 Q 120 110 240 150 Z" fill="#E4DECC" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <line x1={-200} y1={20 + i * 30} x2={-40} y2={30 + i * 30} stroke="#8C88A8" strokeWidth={6} />
        <line x1={40} y1={30 + i * 30} x2={200} y2={20 + i * 30} stroke="#8C88A8" strokeWidth={6} />
      </g>
    ))}
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <rect x={-60} y={540} width={1200} height={1000} fill="#000000" opacity={0.45} />
    <Ojo x={540} y={820} s={0.9} pupila={0.7} />
    <Libro x={540} y={1180} s={1.1} />
    <Texto x={880} y={740} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿leer a oscuras daña tus ojos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.nino], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#5A8AC8" />
    </>
  );
};

// B. Desde niño: enciende la luz o te quedarás ciego + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nino, T.poca], [1, 1.05])}>
      <Persona x={300} y={1250} s={1.2} op={aparece(t, T.nino - 0.1)} />
      <Persona x={720} y={1300} s={0.75} color="#5A4888" op={aparece(t, T.nino)} />
      <g opacity={aparece(t, T.luz - 0.2)}>
        <rect x={380} y={700} width={560} height={130} rx={30} fill={C.card} stroke={C.cardBorder} strokeWidth={2} />
        <Texto x={660} y={780} size={40} color={C.yellow}>
          ¡enciende la luz!
        </Texto>
      </g>
      <Texto x={540} y={1440} size={40} color={C.red} op={aparece(t, T.ciego)}>
        «te quedarás ciego»
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.poca} texto="qué sí afecta la vista de los niños: al final" />
    </Lienzo>
  );
};

// C. Con poca luz, la pupila se abre al máximo y el ojo se esfuerza para enfocar
export const Pupila: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.pupila, T.maximo + 0.3], [0.3, 0.75], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.poca, T.parpadeas], [1, 1.06])}>
        <Ojo x={540} y={1000} s={1.4} pupila={p} />
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.pupila)}>
          la pupila se abre al máximo
        </Texto>
        <g opacity={aparece(t, T.enfocar)}>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={540} cy={1000} r={250 + i * 40 + 10 * Math.sin(t * 6 + i)} fill="none" stroke={C.yellow} strokeWidth={4} opacity={0.5} />
          ))}
          <Texto x={540} y={1380} size={36} color={C.yellow}>
            se esfuerza para enfocar
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.maximo} x={540} y={1000} tam={80} color="#5A8AC8" />
    </>
  );
};

// D. Parpadeas menos y se secan: cansancio, ardor y a veces dolor de cabeza
export const Seco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const parp = Math.max(0, 1 - Math.abs(((t - T.parpadeas) % 3) - 0.15) / 0.15);
  return (
    <Lienzo zoom={interpolate(t, [T.parpadeas, T.descansar], [1, 1.05])}>
      <Ojo x={540} y={820} s={1} cierre={t > T.parpadeas ? parp : 0} rojo={aparece(t, T.secan)} />
      <Texto x={540} y={1040} size={34} color={C.white} op={aparece(t, T.parpadeas)}>
        parpadeas menos → se secan
      </Texto>
      {[
        ["cansancio", T.cansancio, C.yellow],
        ["ardor", T.ardor, C.orange],
        ["dolor de cabeza", T.cabeza, C.red],
      ].map(([txt, d, col], i) => (
        <g key={i} opacity={aparece(t, d as number)}>
          <rect x={290} y={1120 + i * 110} width={500} height={86} rx={20} fill={C.card} stroke={col as string} strokeWidth={4} />
          <Texto x={540} y={1176 + i * 110} size={36} color={col as string}>
            {txt}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// E. Todo se pasa al descansar: no deja ningún daño permanente
export const Descanso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const c = interpolate(t, [T.descansar, T.descansar + 0.6, T.permanente - 0.3, T.permanente], [0, 1, 1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.descansar, T.importa], [1, 1.05])}>
        <Ojo x={540} y={950} s={1.2} cierre={c} />
        <Texto x={540} y={700} size={40} color={C.white} op={aparece(t, T.descansar)}>
          al descansar, se pasa
        </Texto>
        <Visto x={540} y={1300} s={60} op={aparece(t, T.permanente)} />
        <Texto x={540} y={1440} size={36} color="#3DFFA6" op={aparece(t, T.permanente)}>
          sin daño permanente
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.permanente} x={540} y={1300} tam={80} color="#3DFFA6" />
    </>
  );
};

// F. Lo que sí importa: miopía y mucho tiempo de cerca, poco al aire libre; el sol ayuda al ojo
export const Miopia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.importa, T.leer], [1, 1.05])}>
      <Texto x={540} y={640} size={44} color={C.yellow} op={aparece(t, T.miopia - 0.2)}>
        miopía en niños
      </Texto>
      <g opacity={aparece(t, T.cerca - 0.2)}>
        <rect x={80} y={760} width={420} height={600} rx={30} fill="#141028" />
        <Persona x={290} y={1240} s={0.9} />
        <rect x={250} y={1010} width={80} height={130} rx={12} fill="#2A2448" stroke={C.cyan} strokeWidth={4} />
        <Texto x={290} y={1420} size={30} color={C.cyan}>
          mucho de cerca
        </Texto>
      </g>
      <g opacity={aparece(t, T.aire - 0.2)}>
        <rect x={580} y={760} width={420} height={600} rx={30} fill="#1A3A2A" />
        <circle cx={900} cy={850} r={50} fill={C.yellow} opacity={aparece(t, T.sol)} />
        <Persona x={790} y={1240} s={0.9} color="#3A6A4A" />
        <Texto x={790} y={1420} size={30} color="#3DFFA6">
          aire libre y sol
        </Texto>
      </g>
      <Texto x={540} y={1490} size={30} color={C.white} op={aparece(t, T.crezca)}>
        el sol ayuda a que el ojo crezca bien
      </Texto>
      <g opacity={aparece(t, T.sol)}>
        <Rayos x={900} y={850} t={t} n={10} largo={110} color={C.yellow} id="ls" op={0.6} />
      </g>
    </Lienzo>
  );
};

// G. Cierre: leer a oscuras no daña tus ojos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.leer, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
