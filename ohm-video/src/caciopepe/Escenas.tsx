import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha, Medidor, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/caciopepe/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Ig Nobel de Física 2025: transición de fase de la salsa cacio e pepe; almidón como estabilizante.
export const T = {
  cacio: 2.04, // cacio
  queso: 3.35, // queso
  arruinan: 7.02, // arruinan
  final: 7.86, // final
  pecorino: 10.26, // pecorino
  proteinas: 11.05, // proteínas
  calor: 12.22, // calor
  grumos: 14.33, // grumos
  chicle: 14.91, // chicle
  caliente: 16.73, // caliente
  rompe: 18.14, // rompe
  almidon: 18.91, // almidón
  junten: 21.24, // junten
  olla: 22.40, // olla
  suficiente: 23.64, // suficiente
  m2025: 24.76, // 2025
  ig: 27.78, // Ig
  sureceta: 29.36, // ¿Su
  disolver: 30.25, // Disolver
  calentarlo: 32.58, // calentarlo
  mezclarlo: 34.15, // mezclarlo
  pasta2: 36.00, // pasta
  eso: 36.95, // eso
  fin: 38.40, // FIN
};

const PASTA = "#F2D27A";
const QUESO = "#FFF4D6";
const PLATO = "#E8EEF4";

// Plato de pasta; `grumos` (0-1) muestra los grumos de queso
const Plato: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly grumos?: number; readonly t: number }> = ({ x, y, s = 1, grumos = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={30} rx={330} ry={120} fill="#B8C4D0" />
    <ellipse cx={0} cy={0} rx={330} ry={120} fill={PLATO} />
    {Array.from({ length: 14 }, (_, i) => (
      <path
        key={i}
        d={`M ${-200 + i * 30} ${-20 + (i % 3) * 20} q 60 ${-40 + 10 * Math.sin(t + i)} 120 0 t 120 ${10 * (i % 2)}`}
        stroke={PASTA}
        strokeWidth={14}
        fill="none"
        strokeLinecap="round"
      />
    ))}
    {Array.from({ length: 30 }, (_, i) => (
      <circle key={`p${i}`} cx={-220 + ((i * 53) % 440)} cy={-50 + ((i * 37) % 100)} r={4} fill="#2A2420" />
    ))}
    {[[-120, -20], [60, 10], [150, -40], [-30, 40], [-200, 20]].map(([gx, gy], i) => (
      <ellipse key={`g${i}`} cx={gx} cy={gy} rx={34} ry={22} fill={QUESO} stroke="#E0D0A0" strokeWidth={4} opacity={grumos} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Plato x={540} y={1060} s={1.3} grumos={1} t={t} />
    <Texto x={540} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta salsa se agrumó?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cacio], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Es cacio e pepe: queso, pimienta y agua de pasta; casi todos la arruinan + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ing: [string, string, number][] = [
    ["queso", QUESO, T.queso],
    ["pimienta", "#3A3430", T.queso + 0.5],
    ["agua de pasta", "#9AD0F0", T.queso + 1.1],
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.cacio, T.pecorino], [1, 1.05])}>
      <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.cacio)}>
        <Texto x={540} y={672} size={46} color={C.yellow}>
          cacio e pepe
        </Texto>
      </Tarjeta>
      {ing.map(([txt, col, d], i) => (
        <g key={txt} opacity={aparece(t, d)}>
          <circle cx={220 + i * 320} cy={900} r={90} fill={col} stroke={C.white} strokeWidth={4} />
          <Texto x={220 + i * 320} y={1050} size={32} color={C.white}>
            {txt}
          </Texto>
        </g>
      ))}
      <Texto x={540} y={1260} size={40} color="#FF6A6A" op={aparece(t, T.arruinan)}>
        …y casi todos la arruinan
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.pecorino} texto="la receta científica: al final" />
    </Lienzo>
  );
};

// C. Las proteínas del pecorino se pegan con el calor y forman grumos; si el agua está muy caliente, la salsa se rompe
export const Proteinas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const junta = interpolate(t, [T.calor, T.grumos + 0.4], [0, 1], clamp);
  const temp = interpolate(t, [T.calor, T.caliente + 0.5], [0.3, 0.95], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pecorino, T.almidon], [1, 1.05])}>
        <g transform={`translate(${sacudida(t, T.rompe).dx} 0)`}>
          <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.pecorino)}>
            proteínas del pecorino
          </Texto>
          {Array.from({ length: 8 }, (_, i) => {
            const bx = 200 + (i % 4) * 200;
            const by = 820 + Math.floor(i / 4) * 220;
            const cx = 540 + (bx - 540) * (1 - junta) * 1 + (i % 4 - 1.5) * 50 * junta;
            const cy = 930 + (by - 930) * (1 - junta) + (Math.floor(i / 4) - 0.5) * 50 * junta;
            return (
              <path
                key={i}
                d={`M ${cx - 60} ${cy} q 30 -40 60 0 t 60 0`}
                stroke={C.yellow}
                strokeWidth={14}
                fill="none"
                strokeLinecap="round"
                opacity={aparece(t, T.proteinas + i * 0.06)}
              />
            );
          })}
          <Texto x={540} y={1150} size={38} color={C.yellow} op={aparece(t, T.chicle)}>
            ¡grumos como chicle!
          </Texto>
        </g>
        <g opacity={aparece(t, T.calor)}>
          <rect x={930} y={720} width={40} height={420} rx={20} fill="#2A2440" />
          <rect x={930} y={720 + 420 * (1 - temp)} width={40} height={420 * temp} rx={20} fill="#FF5A3D" filter="url(#brillo)" />
          <circle cx={950} cy={1160} r={40} fill="#FF5A3D" />
        </g>
        <g opacity={aparece(t, T.rompe)}>
          <Cruz x={540} y={1320} s={44} />
          <Texto x={540} y={1430} size={34} color="#FF6A6A">
            demasiado caliente: la salsa se rompe
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.grumos} x={540} y={930} tam={70} color={C.yellow} />
    </>
  );
};

// D. El almidón de la pasta evita que se junten, pero el agua de la olla casi nunca trae suficiente
export const Almidon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.almidon, T.m2025], [1, 1.05])}>
      <Texto x={540} y={660} size={42} color={C.cyan} op={aparece(t, T.almidon)}>
        almidón
      </Texto>
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} opacity={aparece(t, T.almidon + 0.2)}>
          <path d={`M ${180 + (i % 3) * 270} ${790 + Math.floor(i / 3) * 170} q 30 -40 60 0 t 60 0`} stroke={C.yellow} strokeWidth={14} fill="none" strokeLinecap="round" />
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={190 + (i % 3) * 270 + k * 50} cy={840 + Math.floor(i / 3) * 170} r={10} fill={C.cyan} opacity={aparece(t, T.almidon + 0.5 + k * 0.1)} />
          ))}
        </g>
      ))}
      <Visto x={540} y={1100} s={36} op={aparece(t, T.junten)} />
      <g opacity={aparece(t, T.olla)}>
        <Medidor x={200} y={1290} w={680} valor={0.25 * aparece(t, T.olla + 0.3)} color={C.cyan} etiqueta="almidón en el agua de la olla" />
        <Texto x={540} y={1420} size={34} color="#FF6A6A" op={aparece(t, T.suficiente)}>
          casi nunca es suficiente
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. En 2025, unos físicos italianos ganaron el Ig Nobel por estudiarlo
export const Premio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.m2025, T.sureceta], [1, 1.05])}>
        <Cifra x={540} y={720} texto="2025" op={aparece(t, T.m2025)} w={420} />
        <g opacity={aparece(t, T.ig)} transform={`translate(540 1080)`}>
          <path d="M -110 -160 L 110 -160 Q 110 -20 0 20 Q -110 -20 -110 -160 Z" fill="#F0C040" filter="url(#brillo)" />
          <rect x={-20} y={20} width={40} height={90} fill="#F0C040" />
          <rect x={-90} y={110} width={180} height={40} rx={10} fill="#C89A20" />
        </g>
        <Texto x={540} y={1330} size={44} color={C.yellow} op={aparece(t, T.ig)}>
          premio Ig Nobel
        </Texto>
        <Texto x={540} y={1420} size={32} color={C.white} op={aparece(t, T.ig + 0.4)}>
          físicos italianos
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.ig} x={540} y={980} n={28} color={C.yellow} semilla="ignobel" />
    </>
  );
};

// F. La receta: almidón de maíz en agua, calentar hasta espesar, mezclar con el queso y luego con la pasta
export const Receta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pasos: [string, number][] = [
    ["1. almidón de maíz + agua", T.disolver],
    ["2. calentar hasta que espese", T.calentarlo],
    ["3. mezclar con el queso", T.mezclarlo],
    ["4. y luego con la pasta", T.pasta2],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sureceta, T.eso], [1, 1.06])}>
        <Texto x={540} y={660} size={48} color={C.yellow} op={aparece(t, T.sureceta)}>
          la receta científica
        </Texto>
        {pasos.map(([txt, d], i) => (
          <g key={txt} opacity={aparece(t, d)}>
            <rect x={120} y={740 + i * 170} width={840} height={130} rx={28} fill={C.card} stroke={C.yellow} strokeWidth={3} />
            <Texto x={170} y={820 + i * 170} size={38} color={C.white} anchor="start">
              {txt}
            </Texto>
            {i < 3 ? <Flecha x1={540} y1={875 + i * 170} x2={540} y2={905 + i * 170} op={aparece(t, pasos[i + 1][1] - 0.2)} grosor={5} /> : null}
          </g>
        ))}
      </Lienzo>
      <Onda t={t} d={T.pasta2} x={540} y={1300} r={300} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso esta salsa se agrumó (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
