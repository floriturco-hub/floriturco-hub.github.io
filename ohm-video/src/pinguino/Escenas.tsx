import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pinguino/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Intercambio de calor a contracorriente en las patas del pingüino; pies a ~1-2 °C.
export const T = {
  congelan: 1.16, // congelan
  pinguino: 2.33, // pingüino
  hielo: 4.36, // hielo
  descalzo: 6.62, // descalzo
  final: 8.00, // final
  arterias: 12.58, // arterias
  caliente: 14.04, // caliente
  venas: 15.64, // venas
  fria: 16.87, // fría
  pies: 20.87, // pies
  cero: 24.07, // cero
  justo: 25.16, // justo
  desperdiciar: 26.91, // desperdiciar
  cerrar: 29.49, // cerrar
  ingenieros2: 31.71, // ingenieros
  intercambiador: 33.74, // intercambiador
  fabricas: 35.78, // fábricas
  eso: 36.73, // eso
  fin: 38.47, // FIN
};

const HIELO = "#D8F0FF";

const Pinguino: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly op?: number }> = ({ x, y, s = 1, t, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${3 * Math.sin(t * 2)}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={-150} rx={110} ry={160} fill="#1A1A24" />
    <ellipse cx={0} cy={-120} rx={78} ry={128} fill="#F4F4F8" />
    <circle cx={0} cy={-300} r={70} fill="#1A1A24" />
    <circle cx={-24} cy={-310} r={10} fill="#FFFFFF" />
    <circle cx={24} cy={-310} r={10} fill="#FFFFFF" />
    <path d="M -14 -285 L 0 -262 L 14 -285 Z" fill={C.orange} />
    <ellipse cx={-110} cy={-150} rx={26} ry={90} fill="#1A1A24" transform="rotate(15 -110 -150)" />
    <ellipse cx={110} cy={-150} rx={26} ry={90} fill="#1A1A24" transform="rotate(-15 110 -150)" />
    <ellipse cx={-40} cy={8} rx={46} ry={14} fill={C.orange} />
    <ellipse cx={40} cy={8} rx={46} ry={14} fill={C.orange} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={1240} width={1200} height={280} fill={HIELO} />
    <Pinguino x={540} y={1240} s={1.4} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué sus patas no se congelan?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pinguino], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={HIELO} />
    </>
  );
};

// B. Semanas sobre hielo a decenas de grados bajo cero, descalzo + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pinguino, T.arterias], [1, 1.05])}>
      <rect x={-60} y={1240} width={1200} height={280} fill={HIELO} opacity={aparece(t, T.hielo - 0.2)} />
      <Pinguino x={400} y={1240} s={1.1} t={t} />
      <Cifra x={800} y={860} texto="−30 °C" op={aparece(t, T.hielo)} color="#6AC8FF" w={340} />
      <Texto x={400} y={1380} size={34} color="#1A3A6A" op={aparece(t, T.descalzo)}>
        ¡descalzo!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.arterias} texto="el truco que copian los ingenieros: al final" />
    </Lienzo>
  );
};

// C. Las arterias que bajan calientes van pegadas a las venas que suben frías: la caliente calienta a la fría
export const Vasos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const flujo = (t * 120) % 80;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.arterias, T.pies], [1, 1.05])}>
        <rect x={360} y={640} width={360} height={720} rx={40} fill="#E89A6A" opacity={0.3} />
        <line x1={490} y1={680} x2={490} y2={1300} stroke={C.red} strokeWidth={30} strokeDasharray="40 40" strokeDashoffset={-flujo} opacity={aparece(t, T.arterias)} />
        <line x1={590} y1={1300} x2={590} y2={680} stroke="#3A6AE8" strokeWidth={30} strokeDasharray="40 40" strokeDashoffset={-flujo} opacity={aparece(t, T.venas)} />
        {[0, 1, 2, 3].map((i) => (
          <Flecha key={i} x1={505} y1={760 + i * 140} x2={575} y2={760 + i * 140} color={C.orange} grosor={6} op={aparece(t, T.fria)} />
        ))}
        <Texto x={300} y={760} size={30} color="#FF8A8A" op={aparece(t, T.caliente)}>
          baja caliente
        </Texto>
        <Texto x={790} y={760} size={30} color="#8AB0FF" op={aparece(t, T.venas)}>
          sube fría
        </Texto>
        <Texto x={540} y={1420} size={32} color={C.orange} op={aparece(t, T.fria)}>
          le pasa su calor antes de los pies
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Las patas quedan apenas sobre 0 °C: justo para no congelarse, sin desperdiciar calor
export const Temperatura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pies, T.cerrar], [1, 1.05])}>
        <rect x={-60} y={1240} width={1200} height={280} fill={HIELO} />
        <Pinguino x={380} y={1240} s={1} t={t} />
        <Cifra x={780} y={900} texto="~1 °C" sub="en los pies" op={aparece(t, T.cero - 0.2)} color={C.yellow} w={340} />
        <Texto x={760} y={1110} size={30} color={C.white} op={aparece(t, T.justo)}>
          lo justo para no congelarse
        </Texto>
        <Texto x={540} y={1400} size={30} color="#1A3A6A" op={aparece(t, T.desperdiciar)}>
          casi no pierde calor en el hielo
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cero} x={780} y={880} tam={70} color={C.yellow} />
    </>
  );
};

// E. Además puede cerrar un poco el paso de la sangre
export const Cierra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = interpolate(t, [T.cerrar, T.cerrar + 0.8], [30, 12], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.cerrar, T.ingenieros2], [1, 1.05])}>
      <line x1={540} y1={700} x2={540} y2={1300} stroke={C.red} strokeWidth={g} strokeLinecap="round" />
      <path d="M 470 1000 L 540 1000 M 610 1000 L 540 1000" stroke={C.yellow} strokeWidth={10} opacity={aparece(t, T.cerrar)} />
      <Texto x={540} y={1400} size={34} color={C.white} op={aparece(t, T.cerrar)}>
        cierra un poco el paso de la sangre
      </Texto>
    </Lienzo>
  );
};

// F. Ese sistema se llama intercambiador de calor y se usa en fábricas
export const Fabrica: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const flujo = (t * 120) % 80;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ingenieros2, T.eso], [1, 1.06])}>
        <Tarjeta x={140} y={620} w={800} h={110} op={aparece(t, T.intercambiador - 0.1)}>
          <Texto x={540} y={690} size={42} color={C.yellow}>
            intercambiador de calor
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.fabricas)}>
          <rect x={120} y={900} width={260} height={360} fill="#5A5A6C" />
          <path d="M 160 900 L 160 800 L 200 800 L 200 900 M 280 900 L 280 760 L 320 760 L 320 900" fill="#4A4A5C" stroke="#4A4A5C" strokeWidth={4} />
        </g>
        <line x1={440} y1={1000} x2={980} y2={1000} stroke={C.red} strokeWidth={26} strokeDasharray="40 40" strokeDashoffset={-flujo} opacity={aparece(t, T.intercambiador)} />
        <line x1={980} y1={1060} x2={440} y2={1060} stroke="#3A6AE8" strokeWidth={26} strokeDasharray="40 40" strokeDashoffset={-flujo} opacity={aparece(t, T.intercambiador)} />
        <Texto x={710} y={1180} size={30} color={C.white} op={aparece(t, T.fabricas)}>
          el mismo truco, en fábricas
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.fabricas} x={710} y={1030} r={220} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso sus patas no se congelan (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
