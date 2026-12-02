import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/espinaca/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Sin personajes de dibujos animados.
export const T = {
  fuerza: 0.86, // fuerza
  dibujos: 1.96, // dibujos
  fuertes: 3.88, // fuertes
  final: 4.86, // final
  mito: 5.84, // mito
  hierro: 8.22, // hierro
  cree: 9.90, // cree
  absorbe: 11.26, // absorbe
  oxalico: 13.80, // oxálico
  carne: 14.84, // carne
  lentejas: 15.78, // lentejas
  mariscos: 16.62, // mariscos
  aprovecha: 18.22, // aprovecha
  historia: 19.40, // historia
  coma: 22.08, // coma
  multiplico: 23.04, // multiplicó
  pero: 25.54, // Pero
  falsa: 26.98, // falsa
  investigador: 27.70, // investigador
  encontro: 30.04, // encontró
  tiras: 32.42, // tiras
  vitamina: 34.14, // vitamina
  la2: 35.24, // La
  fin: 37.10, // FIN
};

const HOJA = "#2E8A3A";

const Espinaca: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M 0 160 Q -10 40 0 -20" stroke="#7ACC6A" strokeWidth={14} fill="none" />
    <path d="M 0 -200 C 140 -170 150 20 0 40 C -150 20 -140 -170 0 -200 Z" fill={HOJA} />
    <path d="M 0 -190 L 0 30" stroke="#5AAE4A" strokeWidth={6} />
    {[-140, -90, -40].map((y) => (
      <g key={y}>
        <path d={`M 0 ${y} q 50 -20 90 -10`} stroke="#5AAE4A" strokeWidth={4} fill="none" />
        <path d={`M 0 ${y} q -50 -20 -90 -10`} stroke="#5AAE4A" strokeWidth={4} fill="none" />
      </g>
    ))}
  </g>
);

const Brazo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly flex?: number }> = ({ x, y, s = 1, flex = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 60 Q -60 40 0 30 L 20 -10 Q -60 0 -150 0 Z" fill="#E8B48E" />
    <g transform={`rotate(${-70 * flex} 10 10)`}>
      <path d="M 0 30 Q 90 30 130 10 L 130 -30 Q 80 -30 10 -10 Z" fill="#E8B48E" />
      <circle cx={150} cy={-10} r={34} fill="#E8B48E" />
    </g>
    <ellipse cx={-50} cy={-6} rx={60 * (0.6 + 0.4 * flex)} ry={34 * (0.6 + 0.6 * flex)} fill="#F0C29A" />
  </g>
);

// Átomo de hierro; preso = encerrado por el ácido oxálico
const Fe: React.FC<{ readonly x: number; readonly y: number; readonly preso?: number }> = ({ x, y, preso = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={30} fill="#C86A3A" filter="url(#brillo)" />
    <text x={0} y={10} textAnchor="middle" fontSize={26} fontWeight={800} fill="#FFFFFF" fontFamily="sans-serif">
      Fe
    </text>
    <circle r={44} fill="none" stroke="#C8C8E8" strokeWidth={6} strokeDasharray="10 6" opacity={preso} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Espinaca x={300} y={1020} s={1.2} r={-10} />
    <Brazo x={760} y={1060} s={1.2} flex={0.5 + 0.5 * Math.sin(t * 3)} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la espinaca te da fuerza?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dibujos], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#5AAE4A" />
    </>
  );
};

// B. En los dibujos animados la comían para ponerse fuertes + bucle abierto (el mito del mito)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dibujos, T.hierro], [1, 1.05])}>
        <g transform="translate(330 1020)">
          <rect x={-110} y={-150} width={220} height={300} rx={18} fill="#8A90A4" />
          <rect x={-110} y={-60} width={220} height={120} fill={HOJA} />
          <ellipse cx={0} cy={-150} rx={110} ry={20} fill="#C8CED8" />
        </g>
        <Brazo x={760} y={1060} s={1.3} flex={aparece(t, T.fuertes)} />
        <Particulas t={t} d={T.fuertes} x={720} y={1000} n={30} semilla="fu" velocidad={300} gravedad={200} vida={0.8} duracion={0.2} colores={[C.yellow, "#FFFFFF"]} />
        <BucleAbierto t={t} d={T.final} hasta={T.hierro} texto="el mito del mito: al final" />
      </Lienzo>
    </>
  );
};

// C. Tiene hierro, pero no tanto, y se absorbe poco porque va unido al ácido oxálico
export const Hierro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const preso = aparece(t, T.oxalico);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hierro, T.carne], [1, 1.05])}>
        <Espinaca x={540} y={1060} s={1.6} />
        {[[460, 820], [620, 860], [520, 960], [610, 1000], [450, 1040]].map(([x, y], i) => (
          <g key={i} opacity={aparece(t, T.hierro + i * 0.1)}>
            <Fe x={x} y={y} preso={preso} />
          </g>
        ))}
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.cree)}>
          sí tiene hierro, pero no tanto
        </Texto>
        <Medidor x={240} y={1390} w={600} valor={0.05 + 0.15 * (1 - aparece(t, T.absorbe))} color="#C86A3A" etiqueta="lo que absorbes" op={aparece(t, T.absorbe - 0.3)} />
        <Texto x={540} y={1480} size={32} color="#C8C8E8" op={preso}>
          atrapado por el ácido oxálico
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Carne roja, lentejas y mariscos aportan hierro que se aprovecha mejor
export const Otros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.carne, T.historia], [1, 1.05])}>
        <g opacity={aparece(t, T.carne)}>
          <path d="M 140 1000 Q 160 880 280 880 Q 400 890 380 1000 Q 360 1080 250 1080 Q 150 1080 140 1000 Z" fill="#C83A3A" />
          <path d="M 200 960 Q 260 920 330 960" stroke="#F2D0C0" strokeWidth={10} fill="none" />
        </g>
        <g opacity={aparece(t, T.lentejas)}>
          <ellipse cx={540} cy={1010} rx={120} ry={60} fill="#E9EEF5" />
          {new Array(20).fill(0).map((_, i) => (
            <ellipse key={i} cx={470 + (i % 6) * 26} cy={990 + Math.floor(i / 6) * 16} rx={11} ry={8} fill="#A86A3A" />
          ))}
        </g>
        <g opacity={aparece(t, T.mariscos)}>
          <path d="M 760 1060 Q 760 900 860 900 Q 960 900 960 1060 Z" fill="#E8A0A0" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${790 + i * 40} 1060 L ${820 + i * 20} 920`} stroke="#C87A7A" strokeWidth={5} />
          ))}
        </g>
        <Medidor x={240} y={1250} w={600} valor={0.6} color="#C86A3A" etiqueta="se aprovecha mejor" op={aparece(t, T.aprovecha)} />
      </Lienzo>
    </>
  );
};

// E. La historia: un científico puso mal la coma decimal y multiplicó por diez el hierro
export const Coma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mueve = interpolate(t, [T.coma, T.multiplico + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.historia, T.pero], [1, 1.05])}>
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.historia)}>
          la historia famosa...
        </Texto>
        <text x={540} y={1060} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={800} fontSize={240} fill={mueve > 0.5 ? C.red : C.white}>
          {mueve > 0.5 ? "35" : "3,5"}
        </text>
        <circle cx={mueve > 0.5 ? 700 : 545} cy={1080} r={18} fill={C.yellow} opacity={aparece(t, T.coma)} filter="url(#brillo)" />
        <Texto x={540} y={1260} size={70} color={C.red} op={aparece(t, T.multiplico)}>
          ×10
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.multiplico} x={540} y={1000} r={300} color={C.red} />
    </>
  );
};

// F. Esa historia también es falsa: un investigador la rastreó en 2010 y no halló la coma mal puesta
export const Falsa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.tiras], [1, 1.05])}>
        <text x={540} y={1000} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={800} fontSize={140} fill={C.grey} opacity={0.6}>
          3,5 → 35
        </text>
        <Cruz x={540} y={940} s={200} op={aparece(t, T.falsa)} />
        <Texto x={540} y={640} size={56} color={C.red} op={aparece(t, T.falsa)}>
          ¡también falsa!
        </Texto>
        <g opacity={aparece(t, T.investigador)} transform={`translate(${380 + 120 * Math.sin(t * 1.5)} 1200)`}>
          <circle r={80} fill="#BFE8FF" opacity={0.2} stroke="#E9EEF5" strokeWidth={12} />
          <line x1={56} y1={56} x2={120} y2={120} stroke="#E9EEF5" strokeWidth={18} strokeLinecap="round" />
        </g>
        <Cifra x={760} y={1300} texto="2010" op={aparece(t, T.investigador)} color={C.yellow} w={300} />
      </Lienzo>
    </>
  );
};

// G. En las tiras originales la comían por la vitamina A
export const Tiras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tiras, T.la2], [1, 1.05])}>
        <g opacity={aparece(t, T.tiras)}>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={110 + i * 290} y={760} width={270} height={360} rx={10} fill="#F2E8D0" stroke="#2A2020" strokeWidth={6} />
          ))}
          <Espinaca x={245} y={980} s={0.5} />
          <g transform="translate(540 960)">
            <rect x={-50} y={-70} width={100} height={140} rx={10} fill="#8A90A4" />
            <rect x={-50} y={-30} width={100} height={60} fill={HOJA} />
          </g>
          <Brazo x={830} y={980} s={0.6} flex={1} />
        </g>
        <Tarjeta x={290} y={1180} w={500} h={130} op={aparece(t, T.vitamina)}>
          <Texto x={540} y={1265} size={60} color="#F2A040">
            vitamina A
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.vitamina} x={760} y={1190} tam={90} color="#F2A040" />
    </>
  );
};

// H. Cierre: la espinaca no te da superfuerza (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.la2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
