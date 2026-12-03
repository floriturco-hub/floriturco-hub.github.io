import { interpolate } from "remotion";
import { Destello, Onda, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/espejospueblo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Rjukan (Noruega): espejos solares (2013) que reflejan el sol a la plaza; Viganella (Italia) en 2006.
export const T = {
  rjukan: 2.44, // Rjukan
  noruega: 3.20, // Noruega
  sol: 4.00, // sol
  desaparece: 4.22, // desaparece
  seis: 4.87, // seis
  final: 6.47, // final
  italia: 7.42, // Italia
  rjukan2: 9.16, // Rjukan
  valle: 10.62, // valle
  otono: 12.18, // otoño
  bajo: 14.18, // bajo
  montanas: 14.84, // montañas
  septiembre: 16.36, // septiembre
  instalo: 19.34, // instaló
  tres: 19.89, // tres
  computadora: 22.76, // computadora
  gira: 23.49, // gira
  plaza: 26.40, // plaza
  vecinos: 28.22, // vecinos
  idea: 31.13, // idea
  fundador: 32.40, // fundador
  cien: 33.53, // cien
  yi: 34.57, // ¿Y
  viganella: 35.53, // Viganella
  siete: 36.51, // siete
  eso: 37.82, // eso
  fin: 40.15, // FIN
};

const CIELO = "#1A2A4A";
const MONTE = "#2E3E4E";

// Valle estrecho con pueblo al fondo; `luz` ilumina la plaza; `espejos` 0-1
const Valle: React.FC<{ readonly t: number; readonly solY: number; readonly luz: number; readonly espejos?: number }> = ({ t, solY, luz, espejos = 0 }) => {
  const ang = 0.15 * Math.sin(t * 0.6);
  return (
    <g>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <circle cx={900} cy={solY} r={70} fill={C.yellow} filter="url(#brillo)" />
      <path d="M -60 1520 L -60 700 L 380 1400 L 380 1520 Z" fill={MONTE} />
      <path d="M 1140 1520 L 1140 640 L 700 1400 L 700 1520 Z" fill={MONTE} />
      <rect x={380} y={1400} width={320} height={120} fill="#3A4A3A" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${410 + i * 75} 1400)`}>
          <rect x={0} y={-50} width={50} height={50} fill="#C8A080" />
          <path d="M -6 -50 L 25 -80 L 56 -50 Z" fill="#8A3A2A" />
        </g>
      ))}
      <ellipse cx={540} cy={1460} rx={150} ry={30} fill={C.yellow} opacity={luz * 0.7} filter="url(#brillo)" />
      <g opacity={espejos}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${880 + i * 50} ${860 + i * 40}) rotate(${-30 + ang * 57})`}>
            <rect x={-45} y={-8} width={90} height={16} fill="#E0F0FF" stroke={C.cyan} strokeWidth={3} />
          </g>
        ))}
        <polygon points="900,860 1000,940 600,1470 480,1450" fill={C.yellow} opacity={luz * 0.35} />
        <line x1={900} y1={solY} x2={930} y2={890} stroke={C.yellow} strokeWidth={6} opacity={luz} />
      </g>
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Valle t={t} solY={720} luz={1} espejos={1} />
    <Texto x={540} y={1050} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un pueblo iluminado con espejos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.rjukan], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. En Rjukan (Noruega) el sol desaparece seis meses al año + bucle abierto (Italia)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.rjukan, T.rjukan2], [1, 1.05])}>
      <Valle t={t} solY={interpolate(t, [T.desaparece, T.seis + 0.5], [720, 1200], clamp)} luz={0} />
      <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.rjukan)}>
        <Texto x={540} y={672} size={44} color={C.yellow}>
          Rjukan, Noruega
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.seis)}>
        <Cifra x={540} y={900} texto="6 meses" sub="sin sol directo" color={C.white} />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.rjukan2} texto="el pueblo de Italia que lo hizo primero: al final" />
    </Lienzo>
  );
};

// C. Valle muy estrecho: en otoño e invierno el sol va bajo y las montañas tapan la luz de septiembre a marzo
export const Sombra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.rjukan2, T.instalo], [1, 1.05])}>
      <Valle t={t} solY={interpolate(t, [T.bajo, T.montanas + 0.5], [700, 1150], clamp)} luz={1 - aparece(t, T.montanas)} />
      <Texto x={540} y={650} size={42} color={C.white} op={aparece(t, T.valle)}>
        valle muy estrecho
      </Texto>
      <Tarjeta x={190} y={740} w={700} h={100} op={aparece(t, T.septiembre)}>
        <Texto x={540} y={806} size={40} color={C.cyan}>
          de septiembre a marzo
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. En 2013, tres espejos gigantes en lo alto; una computadora los gira para seguir al sol y reflejarlo a la plaza
export const Espejos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.instalo, T.idea], [1, 1.05])}>
        <Valle t={t} solY={720} luz={aparece(t, T.plaza)} espejos={aparece(t, T.tres)} />
        <Tarjeta x={190} y={600} w={500} h={100} op={aparece(t, T.instalo)}>
          <Texto x={440} y={666} size={42} color={C.yellow}>
            2013: 3 espejos
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.computadora)} transform="translate(200 860)">
          <rect x={-70} y={-50} width={140} height={90} rx={8} fill="#2A3A5A" stroke={C.cyan} strokeWidth={4} />
          <path d="M -40 0 A 30 30 0 1 1 30 -10" stroke={C.cyan} strokeWidth={6} fill="none" transform={`rotate(${t * 90} 0 -5)`} />
        </g>
        <g opacity={aparece(t, T.vecinos)}>
          {[0, 1, 2].map((i) => (
            <Persona key={i} x={470 + i * 70} y={1440} s={0.45} color={C.white} />
          ))}
        </g>
      </Lienzo>
      <Destello t={t} d={T.plaza} x={540} y={1450} tam={110} color={C.yellow} />
    </>
  );
};

// E. La idea se le había ocurrido a su fundador hace más de cien años
export const Idea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.idea, T.yi], [1, 1.05])}>
      <g opacity={aparece(t, T.fundador)}>
        <Persona x={540} y={1150} s={1.3} color="#C8A080" />
        <rect x={470} y={720} width={140} height={60} fill="#1A1A22" />
        <rect x={440} y={775} width={200} height={14} fill="#1A1A22" />
      </g>
      <g opacity={aparece(t, T.idea)}>
        <circle cx={760} cy={760} r={60} fill={C.yellow} filter="url(#brillo)" />
        <rect x={740} y={815} width={40} height={30} fill="#8A8A9A" />
        <Rayos x={760} y={760} t={t} n={10} largo={50} color={C.yellow} id="idea" />
      </g>
      <g opacity={aparece(t, T.cien)}>
        <Cifra x={540} y={1380} texto="+100 años" sub="la idea del fundador" color={C.yellow} />
      </g>
    </Lienzo>
  );
};

// F. ¿Y en Italia? Viganella lo hizo siete años antes
export const Italia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yi, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.yi)}>
          <rect x={300} y={720} width={160} height={260} fill="#2E9A4A" />
          <rect x={460} y={720} width={160} height={260} fill="#F4F4F4" />
          <rect x={620} y={720} width={160} height={260} fill="#D83A3A" />
        </g>
        <Tarjeta x={290} y={1040} w={500} h={110} op={aparece(t, T.viganella)}>
          <Texto x={540} y={1112} size={48} color={C.yellow}>
            Viganella
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.siete)}>
          <Cifra x={540} y={1340} texto="2006" sub="7 años antes" color={C.cyan} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.viganella} x={540} y={1095} r={300} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso este pueblo se ilumina con espejos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
