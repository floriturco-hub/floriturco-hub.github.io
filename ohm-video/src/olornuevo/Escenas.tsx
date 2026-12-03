import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Medidor, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/olornuevo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Olor a auto nuevo: compuestos orgánicos volátiles (COV) de plásticos, espumas y adhesivos; rechazo en China.
export const T = {
  ese: 1.75, // Ese
  explicacion: 3.60, // explicación
  final: 5.09, // final
  plasticos: 7.78, // plásticos
  espumas: 9.16, // espumas
  alfombras: 10.62, // alfombras
  pegamentos: 11.49, // pegamentos
  evaporan: 14.18, // evaporan
  compuestos: 15.42, // compuestos
  cerrado: 18.14, // cerrado
  sol: 18.69, // sol
  aroma: 20.58, // aroma
  semanas: 22.55, // semanas
  escapa: 23.82, // escapa
  algunos: 25.38, // Algunos
  ventilar: 29.49, // ventilar
  yq: 30.25, // ¿Y
  china: 31.71, // China
  rechazan: 33.16, // rechazan
  narices: 35.49, // narices
  eliminarlo: 36.80, // eliminarlo
  eso: 37.71, // eso
  fin: 39.42, // FIN
};

const ROJO = "#E8414F";
const COV = "#B8F05A";

const Auto: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number; readonly ventana?: number }> = ({ x, y, s = 1, op = 1, ventana = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -300 40 L -300 -40 Q -290 -70 -230 -80 L -150 -170 Q -130 -190 -90 -190 L 120 -190 Q 160 -190 190 -160 L 260 -80 Q 310 -70 310 -30 L 310 40 Z" fill={ROJO} />
    <path d="M -130 -90 L -80 -160 L 0 -160 L 0 -90 Z" fill="#9AD0F0" />
    <path d={`M 20 -90 L 20 ${-160 + 70 * ventana} L 120 ${-160 + 70 * ventana} L 200 -90 Z`} fill="#9AD0F0" />
    <circle cx={-180} cy={50} r={60} fill="#1A1A22" />
    <circle cx={190} cy={50} r={60} fill="#1A1A22" />
    <circle cx={-180} cy={50} r={25} fill="#8A8A9A" />
    <circle cx={190} cy={50} r={25} fill="#8A8A9A" />
  </g>
);

// Moléculas volátiles que suben
const Moleculas: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly n?: number; readonly op?: number; readonly ancho?: number }> = ({ x, y, t, n = 12, op = 1, ancho = 400 }) => (
  <g opacity={op}>
    {Array.from({ length: n }, (_, i) => {
      const p = (t * 0.4 + i / n) % 1;
      return <circle key={i} cx={x - ancho / 2 + ((i * 97) % ancho) + 20 * Math.sin(t * 3 + i)} cy={y - 260 * p} r={12} fill={COV} opacity={1 - p} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Auto x={540} y={1150} s={1.3} />
    <Moleculas x={540} y={940} t={t} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿a qué huele un auto nuevo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ese], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={COV} />
    </>
  );
};

// B. Ese olor que muchos aman tiene una explicación química + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ese, T.plasticos], [1, 1.05])}>
      <Auto x={540} y={1100} s={1} />
      <Moleculas x={540} y={940} t={t} />
      <Texto x={540} y={1320} size={38} color={COV} op={aparece(t, T.explicacion)}>
        tiene explicación química
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.plasticos} texto="el país donde lo odian: al final" />
    </Lienzo>
  );
};

// C. Plásticos, espumas, alfombras y pegamentos sueltan compuestos orgánicos volátiles
export const Fuentes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const items: [string, string, number][] = [
    ["plásticos del tablero", "#4A4458", T.plasticos],
    ["espumas de los asientos", "#C8844A", T.espumas],
    ["alfombras", "#3A3048", T.alfombras],
    ["pegamentos", "#F0E070", T.pegamentos],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.plasticos, T.cerrado], [1, 1.05])}>
        {items.map(([txt, col, d], i) => (
          <g key={txt} opacity={aparece(t, d)}>
            <rect x={120} y={640 + i * 150} width={110} height={110} rx={20} fill={col} stroke={C.white} strokeWidth={3} />
            <Texto x={270} y={710 + i * 150} size={36} color={C.white} anchor="start">
              {txt}
            </Texto>
            <Moleculas x={175} y={640 + i * 150} t={t + i} n={4} ancho={90} op={aparece(t, T.evaporan)} />
          </g>
        ))}
        <Tarjeta x={140} y={1260} w={800} h={130} op={aparece(t, T.compuestos)}>
          <Texto x={540} y={1340} size={36} color={COV}>
            compuestos orgánicos volátiles
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.compuestos} x={540} y={1320} tam={70} color={COV} />
    </>
  );
};

// D. En un auto cerrado y al sol se acumulan; con las semanas la mayoría escapa; conviene ventilar
export const Acumula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const nivel = interpolate(t, [T.cerrado, T.aroma, T.semanas, T.escapa + 0.8], [0.2, 0.9, 0.9, 0.2], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cerrado, T.yq], [1, 1.05])}>
        <circle cx={880} cy={700} r={70} fill="#FFC83D" filter="url(#brillo)" opacity={aparece(t, T.sol)} />
        <Auto x={500} y={1020} s={1} ventana={aparece(t, T.ventilar)} />
        <Moleculas x={500} y={950} t={t} n={Math.round(4 + 14 * nivel)} />
        <Medidor x={200} y={1230} w={680} valor={nivel} color={COV} etiqueta="olor dentro del auto" />
        <Texto x={540} y={1350} size={34} color={C.white} op={aparece(t, T.semanas) * (1 - aparece(t, T.algunos))}>
          con las semanas, se va
        </Texto>
        <Texto x={540} y={1350} size={34} color={C.yellow} op={aparece(t, T.algunos)}>
          en exceso no son buenos: ventila
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.aroma} x={500} y={950} r={300} color={COV} />
    </>
  );
};

// E. ¿Quién lo odia? En China muchos lo rechazan y algunas marcas crearon equipos de narices expertas
export const China: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yq, T.eso], [1, 1.05])}>
        <g opacity={aparece(t, T.china)}>
          <rect x={290} y={620} width={500} height={330} rx={12} fill="#DE2910" />
          <path d="M 380 700 l 14 42 h 44 l -36 26 l 14 42 l -36 -26 l -36 26 l 14 -42 l -36 -26 h 44 Z" fill="#FFDE00" />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={500 + (i % 2) * 40} cy={680 + i * 40} r={12} fill="#FFDE00" />
          ))}
        </g>
        <g opacity={aparece(t, T.rechazan)}>
          <Auto x={540} y={1100} s={0.6} />
          <Cruz x={540} y={1060} s={60} />
        </g>
        <g opacity={aparece(t, T.narices)}>
          {[0, 1, 2].map((i) => (
            <Persona key={i} x={330 + i * 210} y={1410} s={0.5} color="#5A5478" />
          ))}
          <Texto x={540} y={1250} size={34} color={C.yellow}>
            equipos de «narices» expertas
          </Texto>
        </g>
      </Lienzo>
      <Particulas t={t} d={T.eliminarlo} x={540} y={1100} n={18} color={COV} semilla="narices" />
    </>
  );
};

// F. Cierre: por eso huele así un auto nuevo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
