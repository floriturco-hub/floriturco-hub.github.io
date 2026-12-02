import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/qwerty/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). QWERTY: Sholes y Glidden (años 1870, Remington); origen discutido; teclado Dvorak (1936).
export const T = {
  desordenado: 1.09, // desordenado
  letras: 2.25, // letras
  alfabetico: 4.00, // alfabético
  q: 5.60, // q
  final: 9.60, // final
  maquinas: 14.11, // máquinas
  setenta: 16.36, // setenta
  sholes: 18.47, // Sholes
  barra: 21.38, // barra
  vecinas: 23.86, // vecinas
  chocaban: 25.02, // chocaban
  trababan: 25.78, // trababan
  parejas: 28.84, // parejas
  ingles: 30.25, // inglés
  discuten: 32.22, // discuten
  rapido2: 33.53, // rápido
  dvorak: 34.76, // Dvorak
  y1936: 35.49, // 1936
  centro: 38.73, // centro
  eso: 39.42, // eso
  fin: 41.09, // FIN
};

const FILAS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
const DVORAK = ["',.PYFGCRL", "AOEUIDHTNS", ";QJKXBMWVZ"];

const Teclado: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly filas?: readonly string[]; readonly brillo?: (f: number, i: number) => number; readonly op?: number }> = ({ x, y, s = 1, filas = FILAS, brillo = () => 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-470} y={-170} width={940} height={340} rx={30} fill="#2A2A34" />
    {filas.map((fila, f) =>
      fila.split("").map((ch, i) => {
        const kx = -430 + f * 30 + i * 86;
        const ky = -130 + f * 96;
        const b = brillo(f, i);
        return (
          <g key={`${f}${i}`}>
            <rect x={kx} y={ky} width={76} height={80} rx={12} fill={b > 0.5 ? C.yellow : "#4A4A5A"} />
            <Texto x={kx + 38} y={ky + 54} size={36} color={b > 0.5 ? "#1A1A1A" : C.white}>
              {ch}
            </Texto>
          </g>
        );
      }),
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Teclado x={540} y={1030} s={1.05} brillo={(f, i) => (f === 0 && i < 6 && Math.floor(t * 4) % 6 >= i ? 1 : 0)} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el teclado está desordenado?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.letras], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. No van en orden alfabético: empiezan con Q, W, E, R, T, Y + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.floor(interpolate(t, [T.q, T.q + 1.5], [0, 6.99], clamp));
  return (
    <Lienzo zoom={interpolate(t, [T.letras, T.maquinas], [1, 1.05])}>
      <Texto x={540} y={720} size={40} color={C.grey} op={aparece(t, T.alfabetico)}>
        A B C D E F… ✗
      </Texto>
      <Teclado x={540} y={1030} s={1} brillo={(f, i) => (f === 0 && i < n ? 1 : 0)} />
      <BucleAbierto t={t} d={T.final} hasta={T.maquinas} texto="el teclado más rápido que casi nadie usa: al final" />
    </Lienzo>
  );
};

// C. Viene de las máquinas de escribir de 1870; su inventor, Christopher Sholes
export const Maquina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.maquinas, T.barra], [1, 1.05])}>
        <g opacity={aparece(t, T.maquinas)} transform="translate(540 1050)">
          <rect x={-300} y={-60} width={600} height={220} rx={30} fill="#1A1A22" />
          <rect x={-340} y={-140} width={680} height={60} rx={20} fill="#3A3A44" />
          {new Array(3).fill(0).map((_, f) =>
            new Array(10 - f).fill(0).map((__, i) => <circle key={`${f}${i}`} cx={-250 + f * 25 + i * 54} cy={-10 + f * 56} r={20} fill="#E8E4D8" />),
          )}
          <rect x={-200} y={-260} width={400} height={130} fill="#F4F0E8" />
        </g>
        <Cifra x={300} y={720} texto="1870" op={aparece(t, T.setenta - 0.2)} w={300} />
        <Tarjeta x={480} y={660} w={460} h={110} op={aparece(t, T.sholes - 0.1)}>
          <Texto x={710} y={730} size={36} color={C.yellow}>
            Christopher Sholes
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.sholes} x={710} y={710} tam={60} color={C.yellow} />
    </>
  );
};

// D. Cada letra en una barra de metal: dos letras vecinas tecleadas rápido chocaban y se trababan
export const Barras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.vecinas, T.chocaban + 0.2], [0, 1], clamp);
  const s = sacudida(t, T.trababan, 16);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.barra, T.parejas], [1, 1.05])} dx={s.dx} dy={s.dy}>
        {new Array(9).fill(0).map((_, i) => {
          const a = -70 + i * 17.5;
          const activa = i === 4 || i === 5;
          const ang = activa ? a + (-a - (i === 4 ? 4 : -4)) * sube : a;
          const r = (ang * Math.PI) / 180;
          return (
            <line key={i} x1={540 + Math.sin(r) * 380} y1={1320 - Math.cos(r) * 80} x2={540 + Math.sin(r) * 60} y2={1320 - Math.cos(r) * 420} stroke={activa ? C.yellow : "#8C88A8"} strokeWidth={14} strokeLinecap="round" opacity={aparece(t, T.barra)} />
          );
        })}
        <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.barra)}>
          cada letra, una barra de metal
        </Texto>
        <Cruz x={540} y={900} s={50} op={aparece(t, T.trababan)} />
        <Texto x={540} y={1440} size={36} color={C.red} op={aparece(t, T.trababan)}>
          ¡se trababan!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.chocaban} x={540} y={900} r={140} color={C.red} />
    </>
  );
};

// E. La explicación más contada: separó las parejas de letras más comunes en inglés (aún se discute)
export const Parejas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const on = aparece(t, T.ingles);
  return (
    <Lienzo zoom={interpolate(t, [T.parejas, T.rapido2], [1, 1.05])}>
      <Texto x={540} y={700} size={40} color={C.yellow} op={aparece(t, T.parejas)}>
        TH · HE · ER
      </Texto>
      <Teclado x={540} y={1020} s={1} brillo={(f, i) => (on > 0.5 && ((f === 0 && (i === 4 || i === 2 || i === 3)) || (f === 1 && i === 5)) ? 1 : 0)} />
      <Texto x={540} y={1300} size={32} color={C.white} op={aparece(t, T.ingles)}>
        parejas comunes, separadas
      </Texto>
      <Texto x={540} y={1380} size={30} color={C.grey} op={aparece(t, T.discuten)}>
        los historiadores aún lo discuten
      </Texto>
      <Persona x={-300} y={0} op={0} />
    </Lienzo>
  );
};

// F. El teclado Dvorak (1936) pone las letras más usadas al centro
export const Dvorak: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rapido2, T.eso], [1, 1.06])}>
        <Tarjeta x={290} y={640} w={500} h={110} op={aparece(t, T.dvorak - 0.1)}>
          <Texto x={540} y={710} size={48} color={C.cyan}>
            Dvorak
          </Texto>
        </Tarjeta>
        <Cifra x={540} y={900} texto="1936" op={aparece(t, T.y1936 - 0.2)} w={300} />
        <Teclado x={540} y={1210} s={1} filas={DVORAK} brillo={(f) => (f === 1 && t > T.centro ? 1 : 0)} op={aparece(t, T.dvorak)} />
        <Texto x={540} y={1460} size={32} color={C.yellow} op={aparece(t, T.centro)}>
          las más usadas, al centro
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.centro} x={540} y={1210} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso el teclado está desordenado (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
