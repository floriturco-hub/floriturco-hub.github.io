import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/murcielagos/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Zorros voladores (Pteropodidae).
export const T = {
  ciegos: 1.02, // ciegos
  dicho: 2.44, // dicho
  final: 5.08, // final
  noche: 7.36, // noche
  ninguna: 8.16, // Ninguna
  ojos: 11.16, // ojos
  eco: 14.36, // eco
  chillidos: 15.24, // chillidos
  rebotan: 18.28, // rebotan
  insecto: 20.16, // insecto
  reemplaza: 21.80, // reemplaza
  combinan: 23.28, // combinan
  ultravioleta: 25.72, // ultravioleta
  mejor2: 28.72, // mejor
  zorros: 29.84, // zorros
  fruta: 32.50, // fruta
  enormes: 35.02, // enormes
  poca: 36.62, // poca
  murcielagos2: 37.62, // murciélagos
  fin: 39.20, // FIN
};

const ALA = "#3A2A48";

const Murcielago: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly ojo?: number; readonly color?: string }> = ({ x, y, s = 1, t = 0, ojo = 1, color = ALA }) => {
  const a = 18 * Math.sin(t * 9);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`rotate(${-a})`}>
        <path d="M -30 -10 Q -140 -110 -260 -40 Q -220 -10 -200 30 Q -170 0 -140 40 Q -110 10 -80 50 Q -60 20 -30 30 Z" fill={color} />
      </g>
      <g transform={`rotate(${a})`}>
        <path d="M 30 -10 Q 140 -110 260 -40 Q 220 -10 200 30 Q 170 0 140 40 Q 110 10 80 50 Q 60 20 30 30 Z" fill={color} />
      </g>
      <ellipse cx={0} cy={10} rx={40} ry={60} fill={color} />
      <circle cx={0} cy={-50} r={36} fill={color} />
      <path d="M -30 -70 L -36 -120 L -10 -80 Z M 30 -70 L 36 -120 L 10 -80 Z" fill={color} />
      <circle cx={-13} cy={-54} r={8 * ojo} fill={C.yellow} />
      <circle cx={13} cy={-54} r={8 * ojo} fill={C.yellow} />
    </g>
  );
};

const Polilla: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={-14} cy={0} rx={18} ry={10 + 4 * Math.sin(t * 20)} fill="#C8B890" />
    <ellipse cx={14} cy={0} rx={18} ry={10 + 4 * Math.sin(t * 20)} fill="#C8B890" />
    <ellipse cx={0} cy={0} rx={5} ry={14} fill="#6A5A40" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <circle cx={800} cy={720} r={90} fill="#F2F0D8" opacity={0.9} filter="url(#brillo)" />
    <Murcielago x={500} y={1060 + 20 * Math.sin(t * 1.5)} s={1.4} t={t} />
    <Texto x={860} y={1000} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿los murciélagos son ciegos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dicho], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.purpleLight} />
    </>
  );
};

// B. El dicho «más ciego que un murciélago» + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dicho, T.ninguna], [1, 1.05])}>
        <Murcielago x={540} y={1150} s={1.1} t={t} ojo={0.2} />
        <Tarjeta x={140} y={760} w={800} h={120} op={aparece(t, T.dicho)}>
          <Texto x={540} y={835} size={42} color={C.white}>
            «más ciego que un murciélago»
          </Texto>
        </Tarjeta>
        <BucleAbierto t={t} d={T.final} hasta={T.ninguna} texto="el murciélago que ve mejor que tú: al final" />
      </Lienzo>
    </>
  );
};

// C. Ninguna especie es ciega: todos tienen ojos que funcionan
export const Ojos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const brilla = aparece(t, T.ojos);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ninguna, T.eco], [1, 1.06])}>
        <g transform="translate(540 1050) scale(2.2)">
          <circle cx={0} cy={0} r={110} fill={ALA} />
          <path d="M -80 -60 L -110 -200 L -20 -100 Z M 80 -60 L 110 -200 L 20 -100 Z" fill={ALA} />
          <circle cx={-40} cy={-10} r={22} fill={C.yellow} filter={brilla > 0.5 ? "url(#brillo)" : undefined} />
          <circle cx={40} cy={-10} r={22} fill={C.yellow} filter={brilla > 0.5 ? "url(#brillo)" : undefined} />
          <circle cx={-40} cy={-10} r={9} fill="#1A1A1A" />
          <circle cx={40} cy={-10} r={9} fill="#1A1A1A" />
          <path d="M -20 40 Q 0 60 20 40" stroke="#E8788A" strokeWidth={6} fill="none" />
        </g>
        <Texto x={540} y={660} size={44} color={C.white} op={aparece(t, T.ninguna)}>
          ninguna especie es ciega
        </Texto>
        <Visto x={860} y={1380} s={50} op={aparece(t, T.ojos + 0.3)} />
      </Lienzo>
      <Destello t={t} d={T.ojos} x={450} y={1020} tam={70} color={C.yellow} />
      <Destello t={t} d={T.ojos + 0.15} x={630} y={1020} tam={70} color={C.yellow} />
    </>
  );
};

// D. Ecolocalización: chillidos agudos que rebotan para encontrar insectos
export const Eco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.eco, T.reemplaza], [1, 1.05])}>
        <Murcielago x={280} y={1050} s={0.8} t={t} />
        <Polilla x={820} y={1000 + 30 * Math.sin(t * 2)} t={t} />
        <g opacity={aparece(t, T.chillidos)}>
          {[0, 1, 2].map((i) => {
            const u = (t * 0.9 + i / 3) % 1;
            return <path key={i} d={`M ${380 + u * 380} ${940 + 0} Q ${420 + u * 400} 1000 ${380 + u * 380} 1080`} stroke={C.cyan} strokeWidth={8} fill="none" opacity={1 - u} />;
          })}
        </g>
        <g opacity={aparece(t, T.rebotan)}>
          {[0, 1].map((i) => {
            const u = (t * 0.9 + i / 2 + 0.25) % 1;
            return <path key={i} d={`M ${780 - u * 380} 960 Q ${740 - u * 400} 1000 ${780 - u * 380} 1060`} stroke={C.yellow} strokeWidth={6} fill="none" opacity={1 - u} />;
          })}
        </g>
        <Texto x={540} y={680} size={40} color={C.cyan} op={aparece(t, T.chillidos)}>
          chillidos que tú no oyes
        </Texto>
        <Texto x={540} y={1400} size={40} color={C.yellow} op={aparece(t, T.insecto)}>
          el eco revela cada insecto
        </Texto>
      </Lienzo>
    </>
  );
};

// E. El eco no reemplaza a la vista: la combinan. Algunos ven ultravioleta
export const Combinan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.reemplaza, T.mejor2], [1, 1.05])}>
        <g opacity={aparece(t, T.reemplaza)}>
          <ellipse cx={300} cy={860} rx={110} ry={60} fill="#FFFFFF" />
          <circle cx={300} cy={860} r={40} fill={C.purpleLight} />
          <Texto x={540} y={880} size={80} color={C.white}>
            +
          </Texto>
          <path d="M 760 800 Q 840 780 840 870 Q 840 930 790 940 Q 780 900 760 880 Q 740 840 760 800 Z" fill="#E8B48E" />
          <Texto x={540} y={1000} size={40} color={C.yellow} op={aparece(t, T.combinan)}>
            vista + eco
          </Texto>
        </g>
        <g opacity={aparece(t, T.ultravioleta)} transform="translate(540 1250)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={0} cy={-70} rx={40} ry={70} fill="#B060F0" transform={`rotate(${a})`} />
          ))}
          <circle r={40} fill="#3A1060" />
          {[0, 72, 144, 216, 288].map((a) => (
            <line key={`l${a}`} x1={0} y1={-40} x2={0} y2={-120} stroke="#F2E0FF" strokeWidth={6} transform={`rotate(${a})`} />
          ))}
        </g>
        <Texto x={540} y={1440} size={34} color="#C890FF" op={aparece(t, T.ultravioleta)}>
          algunos ven la luz ultravioleta
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Zorros voladores: grandes, comen fruta, ojos enormes que ven con poca luz
export const Zorro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mejor2, T.murcielagos2], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05030F" opacity={0.5 * aparece(t, T.poca)} />
        <g transform="translate(540 1060)">
          <path d="M -40 -20 Q -260 -200 -440 -40 Q -380 0 -360 60 Q -300 20 -260 80 Q -200 40 -160 100 Q -100 60 -40 60 Z" fill="#5A3A28" />
          <path d="M 40 -20 Q 260 -200 440 -40 Q 380 0 360 60 Q 300 20 260 80 Q 200 40 160 100 Q 100 60 40 60 Z" fill="#5A3A28" />
          <ellipse cx={0} cy={40} rx={70} ry={110} fill="#6A4A30" />
          <ellipse cx={0} cy={-90} rx={60} ry={70} fill="#C87A3A" />
          <path d="M 0 -60 L 60 -40 L 0 -20 Z" fill="#A85A2A" />
          <circle cx={-24} cy={-110} r={18 * (1 + 0.3 * aparece(t, T.enormes))} fill="#2A1A10" />
          <circle cx={24} cy={-110} r={18 * (1 + 0.3 * aparece(t, T.enormes))} fill="#2A1A10" />
          <circle cx={-20} cy={-116} r={6} fill="#FFFFFF" />
          <circle cx={28} cy={-116} r={6} fill="#FFFFFF" />
        </g>
        <g opacity={aparece(t, T.fruta)}>
          <ellipse cx={540} cy={1330} rx={80} ry={60} fill="#F8A030" />
          <path d="M 540 1270 Q 560 1240 590 1250" stroke="#4CAF50" strokeWidth={8} fill="none" />
        </g>
        <Texto x={540} y={680} size={48} color={C.orange} op={aparece(t, T.zorros)}>
          zorro volador
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.poca)}>
          ven muy bien con poca luz
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.enormes} x={565} y={940} tam={80} color={C.yellow} />
      <Particulas t={t} d={T.poca} x={540} y={960} n={20} semilla="zv" velocidad={240} gravedad={0} vida={0.8} duracion={0.3} colores={[C.yellow, "#FFFFFF"]} />
      <Onda t={t} d={T.zorros} x={540} y={1000} r={300} color={C.orange} />
    </>
  );
};

// G. Cierre: los murciélagos no son ciegos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.murcielagos2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
