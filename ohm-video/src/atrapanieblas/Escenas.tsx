import { interpolate, random } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/atrapanieblas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Atrapanieblas en Atacama (camanchaca); cerveza con agua de niebla en Peña Blanca (Coquimbo).
export const T = {
  niebla: 0.91, // niebla
  atacama: 2.62, // Atacama
  llueve: 4.73, // llueve
  aire: 7.49, // aire
  final: 8.29, // final
  mar: 10.98, // mar
  camanchaca: 13.46, // camanchaca
  atrapanieblas: 15.64, // atrapanieblas
  mallas: 17.24, // mallas
  viento: 18.91, // viento
  atraviesa: 20.47, // atraviesa
  chocan: 21.82, // chocan
  juntan: 23.13, // juntan
  escurren: 25.31, // escurren
  canaleta: 26.18, // canaleta
  litros: 29.53, // litros
  electricidad: 31.89, // electricidad
  fabrican2: 33.02, // fabrican
  cerveza: 35.27, // cerveza
  asi: 37.20, // Así
  fin: 39.05, // FIN
};

const ARENA = "#D8A868";

const Niebla: React.FC<{ readonly t: number; readonly op?: number; readonly y?: number }> = ({ t, op = 1, y = 900 }) => (
  <g opacity={op}>
    {new Array(10).fill(0).map((_, i) => {
      const x = ((random(`n${i}`) * 1200 + t * 60) % 1300) - 100;
      return <ellipse key={i} cx={x} cy={y + random(`ny${i}`) * 300} rx={160} ry={50} fill="#E8EEF4" opacity={0.35} />;
    })}
  </g>
);

const Malla: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly gotas?: number; readonly t: number; readonly op?: number }> = ({ x, y, w = 600, h = 360, gotas = 0, t, op = 1 }) => (
  <g opacity={op}>
    <rect x={x - w / 2 - 20} y={y - h / 2 - 20} width={16} height={h + 260} fill="#6A5A4A" />
    <rect x={x + w / 2 + 4} y={y - h / 2 - 20} width={16} height={h + 260} fill="#6A5A4A" />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="#3A6A4A" opacity={0.4} />
    {new Array(16).fill(0).map((_, i) => (
      <line key={`v${i}`} x1={x - w / 2 + (i * w) / 15} y1={y - h / 2} x2={x - w / 2 + (i * w) / 15} y2={y + h / 2} stroke="#5A9A6A" strokeWidth={3} />
    ))}
    {new Array(10).fill(0).map((_, i) => (
      <line key={`h${i}`} x1={x - w / 2} y1={y - h / 2 + (i * h) / 9} x2={x + w / 2} y2={y - h / 2 + (i * h) / 9} stroke="#5A9A6A" strokeWidth={3} />
    ))}
    <rect x={x - w / 2} y={y + h / 2} width={w} height={24} rx={8} fill="#8C88A8" />
    {new Array(12).fill(0).map((_, i) => {
      const u = (t * 0.6 + random(`g${i}`)) % 1;
      return <circle key={i} cx={x - w / 2 + 20 + random(`gx${i}`) * (w - 40)} cy={y - h / 2 + u * h} r={6 + 6 * u} fill="#6AC8FF" opacity={gotas} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={1240} width={1200} height={300} fill={ARENA} />
    <Malla x={540} y={1000} gotas={1} t={t} />
    <Niebla t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿agua sacada de la niebla?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.atacama], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#E8EEF4" />
    </>
  );
};

// B. En Atacama casi nunca llueve, pero sacan agua del aire + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.atacama, T.mar], [1, 1.05])}>
      <rect x={-60} y={1100} width={1200} height={440} fill={ARENA} opacity={aparece(t, T.atacama - 0.2)} />
      <circle cx={800} cy={760} r={80} fill={C.yellow} opacity={aparece(t, T.atacama)} />
      <Tarjeta x={190} y={620} w={500} h={100} op={aparece(t, T.atacama)}>
        <Texto x={440} y={685} size={40} color={ARENA}>
          Atacama, Chile
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.llueve)} transform="translate(300 950)">
        <path d="M 0 -60 Q 40 0 30 30 Q 20 60 0 60 Q -20 60 -30 30 Q -40 0 0 -60 Z" fill="#6AC8FF" />
        <Cruz x={0} y={0} s={50} />
      </g>
      <Texto x={540} y={1300} size={34} color="#1A1630" op={aparece(t, T.aire)}>
        y aun así, sacan agua del aire
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.mar} texto="qué fabrican con ella: al final" />
    </Lienzo>
  );
};

// C. Desde el mar entra una niebla espesa: la camanchaca
export const Camanchaca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mar, T.atrapanieblas], [1, 1.05])}>
        <rect x={-60} y={1100} width={500} height={440} fill="#2A6AA8" />
        <rect x={440} y={1060} width={700} height={480} fill={ARENA} />
        <Niebla t={t} y={900} op={aparece(t, T.mar)} />
        <Tarjeta x={240} y={640} w={600} h={110} op={aparece(t, T.camanchaca - 0.1)}>
          <Texto x={540} y={710} size={50} color="#E8EEF4">
            camanchaca
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.camanchaca} x={540} y={700} tam={80} color="#E8EEF4" />
    </>
  );
};

// D. Atrapanieblas: grandes mallas de plástico paradas frente al viento; la niebla las atraviesa
export const Mallas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.atrapanieblas, T.chocan], [1, 1.05])}>
      <rect x={-60} y={1240} width={1200} height={300} fill={ARENA} />
      <Malla x={540} y={1000} t={t} op={aparece(t, T.mallas - 0.2)} />
      <Texto x={540} y={680} size={44} color="#5AC87A" op={aparece(t, T.atrapanieblas)}>
        atrapanieblas
      </Texto>
      <Niebla t={t} op={aparece(t, T.atraviesa)} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${-40 + ((t * 200 + i * 300) % 1200)} ${880 + i * 80} q 40 -20 80 0`} stroke="#BFE8FF" strokeWidth={6} fill="none" opacity={aparece(t, T.viento)} />
      ))}
    </Lienzo>
  );
};

// E. Las gotitas chocan con los hilos, se juntan, forman gotas grandes y escurren a una canaleta
export const Gotas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const crece = interpolate(t, [T.juntan, T.escurren], [6, 26], clamp);
  const baja = interpolate(t, [T.escurren, T.canaleta + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.chocan, T.litros], [1, 1.05])}>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={240 + i * 200} y1={640} x2={240 + i * 200} y2={1300} stroke="#5A9A6A" strokeWidth={14} />
        ))}
        <rect x={160} y={1300} width={760} height={40} rx={12} fill="#8C88A8" />
        {new Array(16).fill(0).map((_, i) => {
          const u = (t * 0.9 + random(`c${i}`)) % 1;
          return <circle key={i} cx={100 + u * 900} cy={700 + random(`cy${i}`) * 500} r={6} fill="#E8EEF4" opacity={aparece(t, T.chocan) * (1 - aparece(t, T.juntan))} />;
        })}
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={240 + i * 200} cy={900 + 380 * baja} r={crece} fill="#6AC8FF" opacity={aparece(t, T.juntan)} />
        ))}
        <Texto x={540} y={1420} size={34} color="#6AC8FF" op={aparece(t, T.canaleta)}>
          escurren a una canaleta
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.canaleta + 0.5} x={540} y={1300} n={14} semilla="at" velocidad={160} gravedad={300} vida={0.7} duracion={0.3} colores={["#6AC8FF"]} />
    </>
  );
};

// F. Un atrapanieblas grande junta cientos de litros al día, sin motores ni electricidad
export const Litros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.litros, T.fabrican2], [1, 1.05])}>
      <Cifra x={540} y={800} texto="cientos de litros" sub="al día" op={aparece(t, T.litros - 0.3)} color="#6AC8FF" w={720} />
      <g opacity={aparece(t, T.electricidad)}>
        <path d="M 360 1080 L 330 1170 L 370 1170 L 340 1260" stroke={C.yellow} strokeWidth={12} fill="none" />
        <Cruz x={350} y={1170} s={70} />
        <circle cx={720} cy={1170} r={70} fill="none" stroke="#8C88A8" strokeWidth={14} />
        <Cruz x={720} y={1170} s={70} />
      </g>
      <Texto x={540} y={1360} size={34} color={C.white} op={aparece(t, T.electricidad)}>
        sin motores ni electricidad
      </Texto>
    </Lienzo>
  );
};

// G. En un pueblo de Chile hacen cerveza con agua de niebla
export const Cerveza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fabrican2, T.asi], [1, 1.06])}>
        <g opacity={aparece(t, T.cerveza - 0.2)} transform="translate(540 1050)">
          <path d="M -120 -180 L 120 -180 L 100 200 L -100 200 Z" fill="#E8A030" opacity={0.85} />
          <path d="M -125 -180 Q -60 -240 0 -200 Q 60 -250 125 -180 Z" fill="#FFFFFF" />
          <path d="M 120 -100 Q 220 -80 200 40 Q 190 100 110 90" stroke="#E8E8F0" strokeWidth={18} fill="none" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-40 + i * 40} cy={150 - ((t * 120 + i * 50) % 300)} r={8} fill="#FFFFFF" opacity={0.6} />
          ))}
        </g>
        <Texto x={540} y={1380} size={36} color={C.yellow} op={aparece(t, T.cerveza)}>
          hecha con agua de niebla
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cerveza} x={540} y={870} tam={80} color={C.yellow} />
    </>
  );
};

// H. Cierre: así se saca agua de la niebla (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
