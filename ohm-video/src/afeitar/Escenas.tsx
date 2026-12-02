import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/afeitar/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Estudio de Mildred Trotter (1928).
export const T = {
  pelo: 1.38, // pelo
  creen: 2.40, // creen
  grueso: 5.02, // grueso
  oscuro: 5.82, // oscuro
  final: 6.82, // final
  foliculo: 10.18, // folículo
  piel: 11.42, // piel
  cuchilla: 12.12, // cuchilla
  afuera: 13.76, // afuera
  raiz: 15.06, // raíz
  cuantos: 16.74, // cuántos
  rapido: 18.52, // rápido
  estudio: 19.80, // estudio
  recientes: 23.26, // recientes
  entonces: 24.50, // Entonces
  punta: 28.48, // punta
  afeitarlo: 29.76, // afeitarlo
  recto: 31.16, // recto
  raspa: 32.56, // raspa
  oscuro2: 34.34, // oscuro
  sol: 36.50, // sol
  afeitarte: 37.28, // Afeitarte
  fin: 39.08, // FIN
};

const PIEL = "#E8B48E";

// Corte de piel con pelos; corte = 0..1 (pelos cortados a ras)
const Piel: React.FC<{ readonly corte?: number; readonly raiz?: number; readonly n?: number }> = ({ corte = 0, raiz = 0, n = 5 }) => (
  <g>
    <rect x={-60} y={1000} width={1200} height={520} fill={PIEL} />
    <rect x={-60} y={1000} width={1200} height={40} fill="#D89C76" />
    {new Array(n).fill(0).map((_, i) => {
      const x = 180 + i * 180;
      const alto = 260 * (1 - corte) + 10;
      return (
        <g key={i}>
          <path d={`M ${x - 26} 1300 Q ${x - 40} 1240 ${x - 12} 1160 L ${x + 12} 1160 Q ${x + 40} 1240 ${x + 26} 1300 Z`} fill="#C88A66" />
          <ellipse cx={x} cy={1290} rx={34} ry={26} fill="#A8684A" stroke={C.yellow} strokeWidth={raiz * 6} />
          <rect x={x - 7} y={1000 - alto} width={14} height={alto + 290} rx={7} fill="#3A2A20" />
        </g>
      );
    })}
  </g>
);

const Cuchilla: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-120} y={-30} width={240} height={50} rx={12} fill="#5A6070" />
    <rect x={-110} y={16} width={220} height={8} fill="#E9EEF5" />
    <rect x={-20} y={-200} width={40} height={180} rx={18} fill={C.cyan} />
  </g>
);

const Cara: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <ellipse cx={500} cy={1020} rx={240} ry={290} fill={PIEL} />
    <path d="M 270 900 Q 300 700 520 720 Q 720 720 740 900 Q 640 780 500 800 Q 360 800 270 900 Z" fill="#3A2A20" />
    <circle cx={430} cy={980} r={14} fill="#2A2020" />
    <circle cx={590} cy={980} r={14} fill="#2A2020" />
    {new Array(40).fill(0).map((_, i) => (
      <circle key={i} cx={360 + (i % 10) * 30} cy={1140 + Math.floor(i / 10) * 26} r={4} fill="#3A2A20" opacity={0.7} />
    ))}
    <Cuchilla x={760 + 20 * Math.sin(t * 3)} y={1180} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cara t={t} />
    <Texto x={860} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿afeitarte hace crecer más pelo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.creen], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.cyan} />
    </>
  );
};

// B. Muchos creen que vuelve más grueso y oscuro + bucle abierto (por qué se siente más grueso)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = interpolate(t, [T.grueso - 0.3, T.oscuro + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.creen, T.foliculo], [1, 1.05])}>
        {new Array(5).fill(0).map((_, i) => (
          <rect key={i} x={240 + i * 140 - (4 + 10 * g)} y={900} width={8 + 20 * g} height={360} rx={10} fill={`rgb(${Math.round(160 - 120 * g)},${Math.round(120 - 90 * g)},${Math.round(90 - 70 * g)})`} />
        ))}
        <rect x={160} y={1260} width={760} height={60} rx={14} fill={PIEL} />
        <Texto x={540} y={1420} size={40} color={C.white} op={aparece(t, T.grueso)}>
          ¿más grueso y más oscuro?
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.foliculo} texto="por qué se siente más grueso: al final" />
      </Lienzo>
    </>
  );
};

// C. El pelo nace en el folículo, bajo la piel; la cuchilla solo corta lo de afuera
export const Foliculo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pasa = interpolate(t, [T.cuchilla, T.afuera + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.foliculo, T.raiz], [1, 1.05])}>
        <Piel corte={pasa} raiz={aparece(t, T.foliculo)} />
        <g opacity={aparece(t, T.cuchilla - 0.3)}>
          <Cuchilla x={-100 + 1300 * pasa} y={970} />
        </g>
        <Texto x={540} y={660} size={44} color={C.yellow} op={aparece(t, T.foliculo)}>
          folículo: bajo la piel
        </Texto>
        <Texto x={540} y={1460} size={36} color="#2A1A10" op={aparece(t, T.afuera)}>
          solo corta lo de afuera
        </Texto>
      </Lienzo>
    </>
  );
};

// D. No toca la raíz: no cambia cuántos pelos ni su velocidad. Comprobado en 1928
export const Raiz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.raiz, T.entonces], [1, 1.05])}>
        <Piel corte={1} raiz={1} />
        <Visto x={900} y={1380} s={50} op={aparece(t, T.raiz + 0.3)} />
        <Texto x={540} y={940} size={38} color={C.white} op={aparece(t, T.cuantos) * (1 - aparece(t, T.estudio - 0.3))}>
          mismos pelos, misma velocidad
        </Texto>
        <Cifra x={540} y={760} texto="1928" sub="ya se comprobó en un estudio" op={aparece(t, T.estudio - 0.3)} color={C.yellow} w={560} />
        <Texto x={540} y={940} size={34} color={C.cyan} op={aparece(t, T.recientes)}>
          y en otros más recientes
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.estudio} x={780} y={700} tam={70} color={C.yellow} />
    </>
  );
};

// E. Sin cortar termina en punta fina; afeitado queda recto y romo: raspa
export const Punta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.entonces, T.oscuro2], [1, 1.05])}>
        <Texto x={540} y={660} size={44} color={C.white} op={aparece(t, T.entonces)}>
          ¿por qué parece más grueso?
        </Texto>
        <g opacity={aparece(t, T.punta - 0.2)}>
          <path d="M 270 1350 L 270 950 Q 300 820 330 950 L 330 1350 Z" fill="#3A2A20" />
          <Texto x={300} y={1420} size={32} color={C.white}>
            punta fina
          </Texto>
        </g>
        <g opacity={aparece(t, T.afeitarlo - 0.2)}>
          <rect x={720} y={1060} width={60} height={290} fill="#3A2A20" />
          <rect x={712} y={1050} width={76} height={14} fill="#5A4A40" />
          <Texto x={750} y={1420} size={32} color={C.yellow}>
            recto y romo
          </Texto>
        </g>
        <g opacity={aparece(t, T.raspa)}>
          <ellipse cx={750} cy={960 + 10 * Math.sin(t * 8)} rx={70} ry={50} fill="#E8B48E" />
          <Texto x={750} y={880} size={40} color={C.red}>
            ¡raspa!
          </Texto>
        </g>
      </Lienzo>
      <Particulas t={t} d={T.raspa} x={750} y={1040} n={16} semilla="ra" velocidad={240} gravedad={0} vida={0.6} duracion={0.2} colores={[C.red, C.yellow]} />
    </>
  );
};

// F. Se ve más oscuro porque es nuevo y no le ha dado el sol
export const Sol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.oscuro2, T.afeitarte], [1, 1.06])}>
        <g opacity={aparece(t, T.sol - 0.3)}>
          <circle cx={300} cy={760} r={80} fill={C.yellow} filter="url(#brillo)" />
          {new Array(8).fill(0).map((_, i) => (
            <line key={i} x1={300 + 100 * Math.cos(i * 0.785 + t)} y1={760 + 100 * Math.sin(i * 0.785 + t)} x2={300 + 140 * Math.cos(i * 0.785 + t)} y2={760 + 140 * Math.sin(i * 0.785 + t)} stroke={C.yellow} strokeWidth={8} />
          ))}
        </g>
        <path d="M 270 1350 L 270 1000 Q 300 900 330 1000 L 330 1350 Z" fill="#9A7A5A" />
        <Texto x={300} y={1420} size={30} color={C.grey}>
          viejo: aclarado
        </Texto>
        <rect x={720} y={1060} width={60} height={290} fill="#2A1A10" />
        <Texto x={750} y={1420} size={30} color={C.white}>
          nuevo: más oscuro
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.sol} x={300} y={760} r={220} color={C.yellow} />
    </>
  );
};

// G. Cierre: afeitarte no hace crecer más pelo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.afeitarte, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Cruz x={860} y={820} s={60} op={aparece(t, T.afeitarte + 1)} />
    </Lienzo>
  );
};
