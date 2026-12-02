import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/concretoromano/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Seymour, Masic et al., Science Advances 2023 (MIT): clastos de cal y autorreparación.
export const T = {
  anos: 1.09, // años
  panteon: 2.51, // Panteón
  roma: 2.98, // Roma
  varilla: 4.87, // varilla
  pie: 6.51, // pie
  final: 8.95, // final
  superpoder: 9.67, // superpoder
  romanos: 10.98, // romanos
  cal: 11.93, // cal
  ceniza: 12.47, // ceniza
  minerales: 16.29, // minerales
  misterio: 19.10, // misterio
  trocitos: 21.60, // trocitos
  mal: 24.07, // mal
  superpoder2: 25.24, // superpoder
  y2023: 26.40, // 2023
  mit: 28.14, // MIT
  reparan: 30.55, // reparan
  grieta: 32.11, // grieta
  agua: 32.95, // agua
  disuelve: 33.93, // disuelve
  rellena: 34.62, // rellena
  endurece: 35.89, // endurece
  eso: 37.38, // eso
  fin: 39.13, // FIN
};

const PIEDRA = "#C8BCA8";

const Panteon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly corte?: number; readonly op?: number }> = ({ x, y, s = 1, corte = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -300 0 A 300 300 0 0 1 300 0 Z" fill={PIEDRA} />
    <path d="M -260 0 A 260 260 0 0 1 260 0 Z" fill="#1A1630" opacity={corte} />
    <rect x={-40} y={-300} width={80} height={20} fill="#1A1630" opacity={0.6} />
    <rect x={-340} y={0} width={680} height={60} fill="#B8AC98" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <rect key={i} x={-320 + i * 100} y={60} width={40} height={200} fill="#D8CCB8" />
    ))}
    <path d="M -360 60 L 0 -40 L 360 60 Z" fill="#B8AC98" opacity={1 - corte} />
  </g>
);

const Bloque: React.FC<{ readonly x: number; readonly y: number; readonly grieta?: number; readonly relleno?: number; readonly op?: number }> = ({ x, y, grieta = 0, relleno = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <rect x={-320} y={-200} width={640} height={400} rx={20} fill="#A89C88" />
    {new Array(12).fill(0).map((_, i) => (
      <circle key={i} cx={-280 + random(`c${i}`) * 560} cy={-170 + random(`cy${i}`) * 340} r={14 + random(`cr${i}`) * 16} fill="#F4F0E8" />
    ))}
    <path d={`M -40 -200 L ${10 * grieta} -100 L ${-20 * grieta} 0 L ${20 * grieta} 100 L 0 200`} stroke="#1A1630" strokeWidth={4 + 24 * grieta} fill="none" opacity={grieta > 0 ? 1 : 0} />
    <path d={`M -40 -200 L ${10 * grieta} -100 L ${-20 * grieta} 0 L ${20 * grieta} 100 L 0 200`} stroke="#F4F0E8" strokeWidth={(4 + 24 * grieta) * relleno} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Panteon x={540} y={1100} s={1.2} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué dura dos mil años?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.panteon], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={PIEDRA} />
    </>
  );
};

// B. La cúpula del Panteón de Roma, de concreto sin varillas, sigue en pie casi dos mil años después + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.panteon, T.romanos], [1, 1.05])}>
      <Panteon x={540} y={1100} s={1.1} corte={aparece(t, T.varilla)} />
      <Tarjeta x={240} y={600} w={600} h={100} op={aparece(t, T.panteon - 0.1)}>
        <Texto x={540} y={665} size={40} color={C.white}>
          Panteón de Roma
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.varilla)}>
        <line x1={380} y1={980} x2={700} y2={840} stroke="#8C5A3A" strokeWidth={10} />
        <Cruz x={540} y={910} s={50} />
      </g>
      <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.pie)}>
        en pie casi 2.000 años
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.romanos} texto="su superpoder: al final" />
    </Lienzo>
  );
};

// C. Mezclaban cal, ceniza volcánica y agua: la ceniza reacciona con la cal y forma minerales resistentes
export const Mezcla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ings: [string, string, number][] = [
    ["cal", "#F4F0E8", T.cal],
    ["ceniza volcánica", "#5A5A6A", T.ceniza],
    ["agua", "#6AC8FF", T.ceniza + 0.6],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.romanos, T.misterio], [1, 1.05])}>
        {ings.map(([txt, col, d], i) => (
          <g key={txt} opacity={aparece(t, d)}>
            <circle cx={220 + i * 320} cy={800} r={80} fill={col} />
            <Texto x={220 + i * 320} y={930} size={28} color={C.white}>
              {txt}
            </Texto>
          </g>
        ))}
        <g opacity={aparece(t, T.minerales)}>
          {new Array(10).fill(0).map((_, i) => (
            <polygon key={i} points={`${200 + i * 70},1200 ${230 + i * 70},1130 ${260 + i * 70},1200 ${230 + i * 70},1270`} fill="#C8E8F0" stroke="#8AB8C8" strokeWidth={3} />
          ))}
          <Texto x={540} y={1360} size={34} color={C.cyan}>
            minerales muy resistentes
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.minerales} x={540} y={1200} tam={70} color={C.cyan} />
    </>
  );
};

// D. El misterio: trocitos blancos de cal que parecían una mezcla mal hecha
export const Misterio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.misterio, T.superpoder2], [1, 1.05])}>
      <Texto x={540} y={680} size={38} color={C.yellow} op={aparece(t, T.misterio)}>
        un misterio…
      </Texto>
      <Bloque x={540} y={1030} op={aparece(t, T.trocitos - 0.2)} />
      <Texto x={540} y={1360} size={32} color={C.white} op={aparece(t, T.trocitos)}>
        trocitos blancos de cal
      </Texto>
      <Texto x={540} y={1430} size={30} color={C.grey} op={aparece(t, T.mal)}>
        ¿una mezcla mal hecha?
      </Texto>
    </Lienzo>
  );
};

// E. 2023, MIT: esos trocitos lo reparan; el agua disuelve la cal, rellena la grieta y se endurece
export const Repara: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = interpolate(t, [T.grieta - 0.2, T.grieta + 0.5], [0, 1], clamp);
  const r = interpolate(t, [T.rellena, T.endurece + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.superpoder2, T.eso], [1, 1.06])}>
        <Cifra x={540} y={720} texto="2023" sub="estudio del MIT" op={aparece(t, T.y2023 - 0.2)} w={420} />
        <Bloque x={540} y={1100} grieta={g} relleno={r} />
        {[0, 1, 2].map((i) => {
          const u = (t * 1.2 + i / 3) % 1;
          return <circle key={i} cx={-10 + 540 + 20 * Math.sin(u * 6)} cy={900 + u * 400} r={10} fill="#6AC8FF" opacity={aparece(t, T.agua) * (1 - r)} />;
        })}
        <Texto x={540} y={1380} size={32} color="#6AC8FF" op={aparece(t, T.disuelve) * (1 - aparece(t, T.endurece))}>
          la cal se disuelve y rellena
        </Texto>
        <Visto x={540} y={1400} s={40} op={aparece(t, T.endurece)} />
      </Lienzo>
      <Onda t={t} d={T.endurece} x={540} y={1100} r={320} color="#F4F0E8" />
    </>
  );
};

// F. Cierre: por eso dura dos mil años (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
