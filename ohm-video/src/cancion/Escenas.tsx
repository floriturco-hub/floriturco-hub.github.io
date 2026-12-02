import { interpolate } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cancion/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Gusanos de oído y chicle: Beaman et al., Universidad de Reading (2015).
export const T = {
  cancion: 0.80, // canción
  pedazo: 2.25, // pedazo
  cabeza: 4.25, // cabeza
  dia: 5.27, // día
  final: 6.11, // final
  gusano: 8.51, // gusano
  mundo: 10.95, // mundo
  ritmo: 12.65, // ritmo
  melodia: 13.74, // melodía
  repetitivo: 15.05, // repetitivo
  sorpresa: 16.29, // sorpresa
  completa: 18.33, // completa
  trocito: 19.16, // trocito
  terminar: 21.82, // terminar
  pendiente: 23.13, // pendiente
  entera: 25.75, // entera
  chicle2: 27.56, // chicle
  estudio: 29.38, // estudio
  masticar: 31.02, // masticar
  reduce: 32.00, // reduce
  musculos: 34.33, // músculos
  cantar: 35.38, // cantar
  asi: 36.47, // Así
  fin: 37.96, // FIN
};

const NOTA = "#FF8AD8";

const Nota: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string; readonly op?: number }> = ({ x, y, s = 1, color = NOTA, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={26} ry={20} fill={color} transform="rotate(-20)" />
    <rect x={20} y={-90} width={9} height={90} fill={color} />
    <path d="M 29 -90 Q 60 -70 50 -40" stroke={color} strokeWidth={9} fill="none" />
  </g>
);

const NotasGirando: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly t: number; readonly op?: number }> = ({ x, y, r, t, op = 1 }) => (
  <g opacity={op}>
    {[0, 1, 2, 3].map((i) => {
      const a = t * 1.6 + (i / 4) * Math.PI * 2;
      return <Nota key={i} x={x + Math.cos(a) * r} y={y + Math.sin(a) * r * 0.45} s={0.9} color={i % 2 ? NOTA : C.yellow} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Persona x={540} y={1250} s={1.6} />
    <NotasGirando x={540} y={980} r={260} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no sale esta canción?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pedazo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={NOTA} />
    </>
  );
};

// B. Un pedazo de canción se repite en tu cabeza todo el día + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pedazo, T.gusano], [1, 1.05])}>
      <Persona x={540} y={1260} s={1.3} />
      <path d="M 300 980 A 240 110 0 1 1 780 980" stroke={C.yellow} strokeWidth={8} fill="none" strokeDasharray="20 14" strokeDashoffset={-t * 80} opacity={aparece(t, T.cabeza)} />
      <NotasGirando x={540} y={980} r={240} t={t} op={aparece(t, T.pedazo)} />
      <Texto x={540} y={1440} size={40} color={C.white} op={aparece(t, T.dia)}>
        ¡todo el día!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.gusano} texto="el truco del chicle: al final" />
    </Lienzo>
  );
};

// C. Gusano de oído: le pasa a casi todos; ritmo pegajoso, melodía sencilla, repetitiva, con sorpresa
export const Gusano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rasgos: [string, number, string][] = [
    ["ritmo pegajoso", T.ritmo, C.yellow],
    ["melodía sencilla", T.melodia, C.cyan],
    ["algo repetitivo", T.repetitivo, NOTA],
    ["con alguna sorpresa", T.sorpresa, C.orange],
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.gusano, T.completa], [1, 1.05])}>
      <Tarjeta x={190} y={600} w={700} h={110} op={aparece(t, T.gusano - 0.1)}>
        <Texto x={540} y={670} size={46} color={NOTA}>
          gusano de oído
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.gusano)} transform="translate(540 850)">
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={-120 + i * 55} cy={10 * Math.sin(t * 5 + i)} r={36} fill="#9ADA6A" />
        ))}
        <circle cx={130} cy={10 * Math.sin(t * 5 + 5)} r={44} fill="#9ADA6A" />
        <circle cx={142} cy={-8 + 10 * Math.sin(t * 5 + 5)} r={8} fill="#1A1A1A" />
        <path d="M 100 -40 Q 130 -90 170 -40" stroke="#2A2448" strokeWidth={10} fill="none" />
      </g>
      {rasgos.map(([txt, d, col], i) => (
        <g key={i} opacity={aparece(t, d)}>
          <rect x={220} y={980 + i * 115} width={640} height={92} rx={22} fill={C.card} stroke={col} strokeWidth={4} />
          <Texto x={540} y={1040 + i * 115} size={36} color={col}>
            {txt}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// D. Es solo un trocito que el cerebro repite porque quedó sin terminar; ayuda escucharla entera
export const Trocito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lleno = interpolate(t, [T.entera, T.entera + 1.2], [0, 1], clamp);
  const cursor = t < T.entera ? 380 + ((t * 120) % 140) : 220 + 640 * lleno;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.completa, T.chicle2], [1, 1.05])}>
        <Texto x={540} y={680} size={36} color={C.white} op={aparece(t, T.completa)}>
          casi nunca es la canción completa
        </Texto>
        <rect x={220} y={820} width={640} height={50} rx={25} fill="#2A2440" />
        <rect x={380} y={820} width={140} height={50} rx={10} fill={NOTA} opacity={aparece(t, T.trocito)} />
        <rect x={220} y={820} width={640 * lleno} height={50} rx={25} fill={C.yellow} opacity={0.8} />
        <rect x={cursor - 4} y={800} width={8} height={90} fill={C.white} opacity={aparece(t, T.trocito)} />
        <Texto x={450} y={940} size={30} color={NOTA} op={aparece(t, T.trocito)}>
          un trocito
        </Texto>
        <g opacity={aparece(t, T.pendiente - 0.2)}>
          <rect x={250} y={1060} width={580} height={130} rx={24} fill={C.card} stroke={C.cardBorder} strokeWidth={2} />
          <rect x={290} y={1095} width={60} height={60} rx={10} fill="none" stroke={C.white} strokeWidth={6} />
          <Visto x={320} y={1125} s={28} op={lleno} />
          <Texto x={380} y={1138} size={34} color={C.white} anchor="start">
            tarea pendiente
          </Texto>
        </g>
        <Texto x={540} y={1330} size={36} color={C.yellow} op={aparece(t, T.entera)}>
          escúchala entera hasta el final
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.entera + 1.2} x={860} y={845} tam={60} color={C.yellow} />
    </>
  );
};

// E. 2015, Inglaterra: masticar chicle reduce las canciones pegadas (ocupa los músculos de cantar por dentro)
export const Chicle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mast = t > T.masticar ? Math.abs(Math.sin(t * 7)) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.chicle2, T.asi], [1, 1.06])}>
        <Cifra x={540} y={720} texto="2015" sub="estudio en Inglaterra" op={aparece(t, T.estudio - 0.2)} w={500} />
        <g transform="translate(540 1100)" opacity={aparece(t, T.masticar - 0.2)}>
          <circle cx={0} cy={-40} r={150} fill="#E8B48E" />
          <path d={`M -70 ${30 + 10 * mast} Q 0 ${70 + 30 * mast} 70 ${30 + 10 * mast}`} stroke="#8A3A3A" strokeWidth={14} fill="none" strokeLinecap="round" />
          <circle cx={60} cy={40 + 20 * mast} r={22} fill={NOTA} />
          <circle cx={-50} cy={-80} r={12} fill="#2A1A10" />
          <circle cx={50} cy={-80} r={12} fill="#2A1A10" />
        </g>
        <Texto x={540} y={1340} size={36} color={C.yellow} op={aparece(t, T.reduce)}>
          masticar chicle las reduce
        </Texto>
        <g opacity={aparece(t, T.cantar)}>
          <Nota x={830} y={980} s={0.9} />
          <Cruz x={840} y={950} s={44} />
        </g>
        <Texto x={540} y={1420} size={30} color={C.white} op={aparece(t, T.musculos)}>
          ocupa los músculos de cantar por dentro
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.reduce} x={540} y={1100} n={16} semilla="ch" velocidad={220} gravedad={0} vida={0.8} duracion={0.3} colores={[NOTA, C.yellow]} />
    </>
  );
};

// F. Cierre: así sale esta canción (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
