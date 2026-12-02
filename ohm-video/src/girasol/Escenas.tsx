import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/girasol/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Estudio de Science (2016). Este a la izquierda, oeste a la derecha.
export const T = {
  sol: 1.18, // Sol
  joven: 2.66, // joven
  final: 3.46, // final
  adultos: 4.70, // adultos
  plantas: 6.42, // plantas
  oeste: 8.96, // oeste
  siguiendo: 9.52, // siguiendo
  noche: 10.96, // noche
  reloj: 13.54, // reloj
  lado: 14.80, // lado
  dia: 16.18, // día
  otro: 16.86, // otro
  madura: 18.70, // madura
  fijo: 21.64, // fijo
  por2: 23.28, // Por
  estudio: 24.40, // estudio
  science: 26.34, // Science
  calientan: 29.12, // calientan
  manana: 30.28, // mañana
  cinco: 31.28, // cinco
  abejas: 32.86, // abejas
  el2: 33.60, // El
  fin: 35.54, // FIN
};

const PETALO = "#F6C83A";

// Girasol: mira = ángulo de la cabeza (-1 este .. 1 oeste); s = tamaño
const Girasol: React.FC<{ readonly x: number; readonly base: number; readonly alto: number; readonly mira: number; readonly s?: number }> = ({ x, base, alto, mira, s = 1 }) => {
  const hx = x + mira * 30 * s;
  const hy = base - alto;
  return (
    <g>
      <path d={`M ${x} ${base} Q ${x + mira * 10} ${base - alto * 0.5} ${hx} ${hy}`} stroke="#3D8A3A" strokeWidth={14 * s} fill="none" />
      <ellipse cx={x - 40 * s} cy={base - alto * 0.4} rx={46 * s} ry={20 * s} fill="#3DAA4A" transform={`rotate(-30 ${x - 40 * s} ${base - alto * 0.4})`} />
      <g transform={`translate(${hx} ${hy}) scale(${(1 - Math.abs(mira) * 0.45) * s} ${s})`}>
        {new Array(14).fill(0).map((_, i) => (
          <ellipse key={i} cx={0} cy={-62} rx={18} ry={36} fill={PETALO} transform={`rotate(${i * 25.7})`} />
        ))}
        <circle r={44} fill="#5A3A1A" />
        <circle r={30} fill="#3A2410" />
      </g>
    </g>
  );
};

const Cielo: React.FC<{ readonly solX: number; readonly solY: number; readonly t: number; readonly noche?: number }> = ({ solX, solY, t, noche = 0 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={700} fill="#4A8AD8" opacity={0.3 * (1 - noche)} />
    <g opacity={1 - noche}>
      <Rayos x={solX} y={solY} t={t} id="rgs" largo={300} op={0.3} />
      <circle cx={solX} cy={solY} r={60} fill="#FFC23A" filter="url(#brillo)" />
    </g>
    <g opacity={noche}>
      <circle cx={860} cy={660} r={50} fill="#F2F0E0" filter="url(#brillo)" />
      <circle cx={882} cy={646} r={44} fill="#0E0B22" />
    </g>
    <rect x={-60} y={1300} width={1200} height={220} fill="#5A3A1A" />
    <Texto x={80} y={1400} size={30} color={C.white} anchor="start">
      este
    </Texto>
    <Texto x={1000} y={1400} size={30} color={C.white} anchor="end">
      oeste
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const m = Math.sin(t * 0.8);
  return (
    <>
      <Cielo solX={540 + 380 * m} solY={700 - 60 * Math.cos(t * 0.8)} t={t} />
      <Girasol x={540} base={1300} alto={420} mira={m} s={1.3} />
      <Texto x={860} y={1000} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿el girasol sigue al Sol?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.joven], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={PETALO} />
    </>
  );
};

// B. Solo cuando es joven + bucle abierto (por qué los adultos miran al este)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.joven, T.plantas], [1, 1.05])}>
        <Cielo solX={540} solY={680} t={t} />
        <Girasol x={300} base={1300} alto={260} mira={Math.sin(t * 1.2)} s={0.8} />
        <Girasol x={760} base={1300} alto={440} mira={-1} s={1.3} />
        <Texto x={300} y={1460} size={34} color={C.white} op={aparece(t, T.joven)}>
          joven
        </Texto>
        <Texto x={760} y={1460} size={34} color={C.white} op={aparece(t, T.adultos)}>
          adulto
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.plantas} texto="por qué los adultos miran al este: al final" />
      </Lienzo>
    </>
  );
};

// C. Las jóvenes giran de este a oeste siguiendo al Sol y de noche vuelven a mirar al este
export const Joven: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dia = interpolate(t, [T.plantas, T.noche - 0.3], [0, 1], clamp);
  const vuelve = interpolate(t, [T.noche - 0.2, T.reloj - 0.2], [0, 1], clamp);
  const mira = -1 + 2 * dia - 2 * vuelve;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.plantas, T.reloj], [1, 1.05])}>
        <Cielo solX={160 + 760 * dia} solY={760 - 160 * Math.sin(dia * Math.PI)} t={t} noche={aparece(t, T.noche - 0.2)} />
        <Girasol x={540} base={1300} alto={360} mira={mira} s={1.1} />
        <Texto x={540} y={1460} size={36} color={C.yellow} op={aparece(t, T.siguiendo) * (1 - aparece(t, T.noche))}>
          sigue al Sol de este a oeste
        </Texto>
        <Texto x={540} y={1460} size={36} color="#BFE8FF" op={aparece(t, T.noche)}>
          de noche vuelve al este
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Un reloj interno: un lado del tallo crece más de día y el otro de noche
export const RelojInterno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fase = aparece(t, T.otro);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.reloj, T.madura], [1, 1.05])}>
        <Reloj x={540} y={720} r={110} frac={(t * 0.4) % 1} color={C.yellow} op={aparece(t, T.reloj)} />
        <Texto x={760} y={730} size={36} color={C.yellow} op={aparece(t, T.reloj)} anchor="start">
          reloj interno
        </Texto>
        {/* tallo ampliado: lado este (izq) y lado oeste (der) */}
        <g transform="translate(540 1150)">
          <rect x={-90} y={-280} width={90} height={500} fill="#3D8A3A" />
          <rect x={0} y={-280} width={90} height={500} fill="#3D8A3A" />
          <rect x={-90} y={-280 - (1 - fase) * 60 * aparece(t, T.dia)} width={90} height={(1 - fase) * 60 * aparece(t, T.dia)} fill="#7ADC6A" filter="url(#brillo)" />
          <rect x={0} y={-280 - fase * 60} width={90} height={fase * 60} fill="#7ADC6A" filter="url(#brillo)" />
          <Texto x={-45} y={260} size={30} color={C.white}>
            de día
          </Texto>
          <Texto x={45} y={260} size={30} color={C.white} op={fase}>
            de noche
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Al madurar y florecer, el tallo deja de crecer y queda fijo mirando al este
export const Adulto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.madura, T.por2], [1, 1.05])}>
        <Cielo solX={540 + 300 * Math.sin(t * 0.8)} solY={680} t={t} />
        {[260, 540, 820].map((x) => (
          <Girasol key={x} x={x} base={1300} alto={460} mira={-1} s={1} />
        ))}
        <Texto x={540} y={1460} size={38} color={PETALO} op={aparece(t, T.fijo)}>
          fijo, mirando al este
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Science (2016): las que miran al este se calientan con el sol de la mañana y reciben 5 veces más abejas
export const Abejas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.min(10, Math.floor(interpolate(t, [T.cinco - 0.4, T.abejas + 0.6], [0, 10.99], clamp)));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.por2, T.el2], [1, 1.04])}>
        <Cifra x={540} y={680} texto="2016" sub="revista Science" op={aparece(t, T.estudio - 0.2)} color={C.yellow} w={420} />
        <Cielo solX={150} solY={900} t={t} />
        <Girasol x={420} base={1300} alto={380} mira={-1} s={1.1} />
        <Particulas t={t} d={T.calientan} x={340} y={920} n={30} semilla="cal" angulo={0} apertura={40} velocidad={200} gravedad={0} vida={1} duracion={1.2} tam={5} colores={["#FFB04A"]} />
        {new Array(n).fill(0).map((_, i) => (
          <g key={i} transform={`translate(${420 + 140 * Math.cos(t * 2 + i)} ${920 + 80 * Math.sin(t * 3 + i * 1.3)})`}>
            <ellipse cx={-5} cy={-8} rx={10} ry={6} fill="#DFF4FF" opacity={0.7} />
            <ellipse cx={5} cy={-8} rx={10} ry={6} fill="#DFF4FF" opacity={0.7} />
            <ellipse rx={12} ry={8} fill="#F2C230" />
            <rect x={-2} y={-8} width={4} height={16} fill="#2A2418" />
          </g>
        ))}
        <Texto x={820} y={1000} size={80} color={PETALO} op={aparece(t, T.cinco)}>
          ×5
        </Texto>
        <Texto x={820} y={1070} size={34} color={C.white} op={aparece(t, T.abejas)}>
          visitas de abejas
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.cinco} x={420} y={920} r={220} color={PETALO} />
    </>
  );
};

// G. Cierre: el girasol adulto no sigue al Sol (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.el2, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
      </Lienzo>
      <Destello t={t} d={T.el2} x={540} y={880} tam={80} color={PETALO} />
    </>
  );
};
