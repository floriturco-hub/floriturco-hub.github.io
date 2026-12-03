import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cenoterio/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Cenote Angelita (Quintana Roo): haloclina a ~30 m con nube de sulfuro de hidrógeno.
export const T = {
  buceas: 1.75, // Buceas
  mexico: 2.84, // México
  treinta: 3.85, // treinta
  arboles: 5.82, // árboles
  final: 6.98, // final
  angelita: 9.46, // Angelita
  quintana: 10.33, // Quintana
  arriba: 11.27, // Arriba
  dulce: 12.18, // dulce
  salada: 14.33, // salada
  mar: 15.35, // mar
  pesa: 17.16, // pesa
  fondo: 18.80, // fondo
  mezclan: 20.47, // mezclan
  frontera: 21.53, // frontera
  hojas: 22.40, // hojas
  descomponen: 23.64, // descomponen
  nube: 25.16, // nube
  rio2: 27.13, // río
  yn: 27.73, // ¿Y
  sulfuro: 28.87, // sulfuro
  huevo: 31.05, // huevo
  atrapado: 31.93, // atrapado
  eso: 33.82, // eso
  fin: 35.78, // FIN
};

const DULCE = "#3AA8D8";
const SALADA = "#123A6A";
const NIEBLA = "#C8D0D8";
const ROCA = "#4A4238";

// Corte del cenote: paredes de roca, agua dulce arriba, salada abajo, nube en la frontera (`nube` 0-1)
const Cenote: React.FC<{ readonly t: number; readonly nube?: number; readonly sep?: number; readonly buzo?: number }> = ({ t, nube = 1, sep = 1, buzo = 1 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={ROCA} />
    <path d="M 120 560 L 960 560 L 920 1500 L 160 1500 Z" fill={DULCE} />
    <path d="M 140 1060 L 940 1060 L 920 1500 L 160 1500 Z" fill={SALADA} opacity={sep} />
    <g opacity={nube}>
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse key={i} cx={180 + i * 90 + 15 * Math.sin(t + i)} cy={1060 + 10 * Math.sin(t * 0.8 + i * 2)} rx={110} ry={34} fill={NIEBLA} opacity={0.75} />
      ))}
      {[260, 480, 760].map((x, i) => (
        <path key={x} d={`M ${x} 1060 l 0 -110 m 0 40 l -40 -40 m 40 70 l 40 -45`} stroke="#3A2E22" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.9} transform={`rotate(${(i - 1) * 8} ${x} 1060)`} />
      ))}
    </g>
    <g opacity={buzo} transform={`translate(${540 + 30 * Math.sin(t * 0.7)} ${780})`}>
      <ellipse cx={0} cy={0} rx={70} ry={26} fill="#2A2A2A" />
      <circle cx={-80} cy={-6} r={24} fill="#F4C8A0" />
      <rect x={-20} y={-40} width={60} height={22} rx={8} fill="#F0C040" />
      <path d="M 70 0 l 60 -20 l 0 40 Z" fill="#E8414F" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={-90 + 6 * Math.sin(t * 3 + i)} cy={-60 - ((t * 80 + i * 60) % 180)} r={8} fill="#FFFFFF" opacity={0.6} />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cenote t={t} />
    <Texto x={820} y={720} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un río dentro del agua?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.buceas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={DULCE} />
    </>
  );
};

// B. Buceas en un cenote de México y a 30 m aparece un río con árboles + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.buceas, T.angelita], [1, 1.05])}>
      <Cenote t={t} nube={aparece(t, T.arboles - 0.5)} />
      <g opacity={aparece(t, T.treinta)}>
        <line x1={980} y1={600} x2={980} y2={1060} stroke={C.white} strokeWidth={4} strokeDasharray="10 10" />
        <Texto x={1000} y={840} size={32} color={C.white} anchor="end">
          30 m
        </Texto>
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.angelita} texto="qué es esa niebla: al final" />
    </Lienzo>
  );
};

// C. Cenote Angelita, Quintana Roo: arriba agua dulce de lluvia, abajo agua salada que entra del mar
export const Capas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.angelita, T.pesa], [1, 1.05])}>
        <Cenote t={t} nube={0} sep={aparece(t, T.salada)} buzo={0} />
        <Tarjeta x={190} y={600} w={700} h={110} op={aparece(t, T.angelita)}>
          <Texto x={540} y={672} size={42} color={C.yellow}>
            cenote Angelita, México
          </Texto>
        </Tarjeta>
        <Texto x={540} y={800} size={30} color={C.white} op={aparece(t, T.quintana)}>
          Quintana Roo
        </Texto>
        <g opacity={aparece(t, T.dulce)}>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={300 + i * 160} y1={860 + ((t * 200 + i * 50) % 120)} x2={290 + i * 160} y2={890 + ((t * 200 + i * 50) % 120)} stroke="#FFFFFF" strokeWidth={5} />
          ))}
          <Texto x={540} y={990} size={38} color={C.white}>
            agua dulce de lluvia
          </Texto>
        </g>
        <Texto x={540} y={1260} size={38} color="#8AC8F0" op={aparece(t, T.salada)}>
          agua salada del mar
        </Texto>
        <Flecha x1={60} y1={1300} x2={200} y2={1300} op={aparece(t, T.mar)} color="#8AC8F0" />
      </Lienzo>
      <Destello t={t} d={T.salada} x={540} y={1240} tam={70} color="#8AC8F0" />
    </>
  );
};

// D. La salada pesa más y se queda al fondo; casi no se mezclan; en la frontera, hojas que se descomponen forman una nube como un río
export const Frontera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const caen = interpolate(t, [T.hojas, T.descomponen], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pesa, T.yn], [1, 1.05])}>
        <Cenote t={t} nube={aparece(t, T.nube)} buzo={0} />
        <Texto x={540} y={1300} size={34} color={C.white} op={aparece(t, T.pesa) * (1 - aparece(t, T.frontera))}>
          más pesada: se queda al fondo
        </Texto>
        <Texto x={540} y={700} size={36} color={C.yellow} op={aparece(t, T.mezclan)}>
          casi no se mezclan
        </Texto>
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d="M 0 0 q 20 -20 40 0 q -20 20 -40 0 Z"
            fill="#6A8A3A"
            transform={`translate(${250 + i * 130} ${620 + 430 * caen + 20 * Math.sin(t * 2 + i)}) rotate(${t * 60 + i * 50})`}
            opacity={aparece(t, T.hojas) * (1 - aparece(t, T.nube))}
          />
        ))}
        <Texto x={540} y={1300} size={38} color={NIEBLA} op={aparece(t, T.rio2)}>
          ¡parece un río!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.nube} x={540} y={1060} r={380} color={NIEBLA} />
    </>
  );
};

// E. ¿Y la niebla? Sulfuro de hidrógeno, gas con olor a huevo podrido, atrapado entre las dos aguas
export const Sulfuro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yn, T.eso], [1, 1.05])}>
        <Cenote t={t} buzo={0} />
        <Tarjeta x={190} y={600} w={700} h={130} op={aparece(t, T.sulfuro)}>
          <Texto x={540} y={665} size={40} color={C.yellow}>
            sulfuro de hidrógeno
          </Texto>
          <Texto x={540} y={712} size={30} color={C.white}>
            H₂S
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.huevo)}>
          <ellipse cx={540} cy={880} rx={50} ry={64} fill="#F3E3C8" />
          {[-30, 0, 30].map((dx, i) => (
            <path key={dx} d={`M ${540 + dx} 800 q 15 -25 0 -50`} stroke="#C8E05A" strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />
          ))}
        </g>
        <Texto x={540} y={1300} size={36} color={C.white} op={aparece(t, T.atrapado)}>
          atrapado entre dulce y salada
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.sulfuro} x={540} y={1060} n={24} color={NIEBLA} semilla="sulfuro" />
    </>
  );
};

// F. Cierre: por eso hay un río dentro del agua (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
