import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Burbuja } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/chicheneco/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Eco «chirp» de El Castillo (Chichén Itzá): reflexiones de cada escalón con retraso creciente
// forman un tono que baja, parecido al canto del quetzal (Lubman 1998; Declercq 2004).
export const T = {
  aplaudes: 2.18, // aplaudes
  escalinata: 2.98, // escalinata
  pajaro: 7.20, // pájaro
  final: 8.29, // final
  rebota: 10.47, // rebota
  arriba: 12.95, // arriba
  tarda: 15.09, // tarda
  cientos: 17.02, // Cientos
  tono: 20.87, // tono
  bajando: 24.76, // bajando
  chirrido: 26.69, // chirrido
  quetzal: 28.66, // quetzal
  yp: 31.05, // ¿Y
  nadie: 32.36, // Nadie
  acusticos: 33.82, // acústicos
  eso: 36.36, // eso
  fin: 37.89, // FIN
};

const PIEDRA = "#C8B898";
const CIELO = "#7AB8E0";

// Pirámide escalonada de frente
const Piramide: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <rect key={i} x={-380 + i * 36} y={-i * 60} width={760 - i * 72} height={60} fill={i % 2 ? "#B8A888" : PIEDRA} stroke="#8A7A5A" strokeWidth={2} />
    ))}
    <rect x={-60} y={-600} width={120} height={600} fill="#A89878" />
    {Array.from({ length: 18 }, (_, i) => (
      <line key={i} x1={-60} y1={-i * 33} x2={60} y2={-i * 33} stroke="#7A6A4A" strokeWidth={3} />
    ))}
    <rect x={-100} y={-680} width={200} height={90} fill="#B8A888" stroke="#8A7A5A" strokeWidth={2} />
  </g>
);

// Quetzal: verde con pecho rojo y cola larga
const Quetzal: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly op?: number }> = ({ x, y, s = 1, t, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d={`M -20 30 Q -60 ${140 + 10 * Math.sin(t * 3)} -40 260`} stroke="#2A9A5A" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d={`M -4 30 Q -30 ${150 + 10 * Math.sin(t * 3 + 1)} 0 270`} stroke="#1A8A4A" strokeWidth={12} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={0} rx={50} ry={66} fill="#2AAA6A" />
    <ellipse cx={14} cy={24} rx={30} ry={40} fill="#D83A3A" />
    <circle cx={10} cy={-60} r={34} fill="#2AAA6A" />
    <circle cx={22} cy={-66} r={6} fill="#1A1A1A" />
    <path d="M 40 -58 L 58 -52 L 40 -46 Z" fill={C.yellow} />
  </g>
);

// Persona aplaudiendo (manos que se juntan)
const Aplauso: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly op?: number }> = ({ x, y, t, op = 1 }) => {
  const a = Math.abs(Math.sin(t * 5)) * 30;
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <circle cx={0} cy={-120} r={36} fill="#5A3A6A" />
      <path d="M -50 60 Q -56 -50 0 -70 Q 56 -50 50 60 Z" fill="#5A3A6A" />
      <ellipse cx={-14 - a} cy={-80} rx={14} ry={24} fill="#E8B898" />
      <ellipse cx={14 + a} cy={-80} rx={14} ry={24} fill="#E8B898" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1380} width={1200} height={140} fill="#8AA85A" />
    <Piramide x={540} y={1380} s={0.95} />
    <Quetzal x={880} y={760} s={0.7} t={t} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta pirámide canta?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.aplaudes], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Aplaudes frente a la escalinata de Chichén Itzá y el eco suena como un pájaro + bucle abierto (¿a propósito?)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aplaudes, T.rebota], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1380} width={1200} height={140} fill="#8AA85A" />
        <Piramide x={620} y={1380} s={0.8} />
        <Aplauso x={160} y={1420} t={t} op={aparece(t, T.aplaudes)} />
        <Texto x={540} y={650} size={46} color="#1A2A3A" op={aparece(t, T.escalinata)}>
          Chichén Itzá
        </Texto>
        <Burbuja x={300} y={900} r={110} op={aparece(t, T.pajaro)}>
          <Quetzal x={300} y={880} s={0.45} t={t} />
        </Burbuja>
        <BucleAbierto t={t} d={T.final} hasta={T.rebota} texto="si fue a propósito: al final" />
      </Lienzo>
      <Onda t={t} d={T.aplaudes + 0.3} x={160} y={1340} r={260} color={C.white} />
    </>
  );
};

// C. El sonido rebota en cada escalón; los de arriba están más lejos y su eco tarda más
export const Escalones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.rebota, T.cientos], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1A2030" />
      <path d={`M 500 1420 ${Array.from({ length: 10 }, (_, i) => `L ${500 + i * 60} ${1420 - i * 70} L ${560 + i * 60} ${1420 - i * 70}`).join(" ")} L 1140 720 L 1140 1420 Z`} fill={PIEDRA} />
      <circle cx={140} cy={1330} r={30} fill={C.white} />
      {Array.from({ length: 10 }, (_, i) => {
        const d = T.rebota + 0.3 + i * (i < 3 ? 0.35 : 0.25);
        const f = interpolate(t, [d, d + 1.2], [0, 1], clamp);
        const x = 500 + i * 60;
        const y = 1390 - i * 70;
        return (
          <g key={i} opacity={(f > 0 ? 1 : 0) * (1 - f * 0.6)}>
            <line x1={140} y1={1330} x2={interpolate(f, [0, 0.5, 1], [140, x, 140], clamp)} y2={interpolate(f, [0, 0.5, 1], [1330, y, 1330], clamp)} stroke={i > 5 ? C.orange : C.cyan} strokeWidth={4} />
            <circle cx={x} cy={y} r={10 * (f > 0.45 && f < 0.6 ? 1 : 0)} fill={C.yellow} />
          </g>
        );
      })}
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.rebota)}>
        rebota en cada escalón
      </Texto>
      <Tarjeta x={140} y={760} w={800} h={100} op={aparece(t, T.tarda)}>
        <Texto x={540} y={826} size={40} color={C.orange}>
          los de arriba tardan más
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. Cientos de ecos, cada uno un instante más tarde, forman un tono que va bajando
export const Tono: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.bajando - 0.6, T.bajando + 1], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.cientos, T.chirrido], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1A2030" />
      <g opacity={aparece(t, T.cientos)}>
        {Array.from({ length: 30 }, (_, i) => (
          <rect key={i} x={120 + i * 28} y={900} width={6} height={60} fill={C.cyan} opacity={interpolate(t, [T.cientos + i * 0.05, T.cientos + i * 0.05 + 0.2], [0, 1], clamp)} />
        ))}
      </g>
      <path
        d={`M 100 1200 ${Array.from({ length: 120 }, (_, i) => {
          const x = 100 + i * 7.3;
          const fr = interpolate(baja, [0, 1], [0.9, 0.9 - (i / 120) * 0.65]);
          return `L ${x} ${1200 + 70 * Math.sin(i * fr * 2.2 + t * 6)}`;
        }).join(" ")}`}
        stroke={C.yellow}
        strokeWidth={6}
        fill="none"
        opacity={aparece(t, T.tono)}
      />
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.cientos)}>
        cientos de ecos
      </Texto>
      <Tarjeta x={190} y={1360} w={700} h={100} op={aparece(t, T.bajando)}>
        <Texto x={540} y={1426} size={42} color={C.yellow}>
          un tono que baja
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// E. El resultado: un chirrido parecido al canto del quetzal, el ave sagrada de los mayas
export const Canto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.chirrido, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1E5A3A" />
        <Quetzal x={540} y={960} s={1.6} t={t} op={aparece(t, T.quetzal)} />
        <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.chirrido)}>
          un chirrido…
        </Texto>
        <Tarjeta x={140} y={1380} w={800} h={100} op={aparece(t, T.quetzal + 0.6)}>
          <Texto x={540} y={1446} size={40} color={C.yellow}>
            el ave sagrada de los mayas
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.quetzal} x={540} y={900} tam={130} color={C.white} />
    </>
  );
};

// F. ¿Y fue a propósito? Nadie lo sabe; algunos acústicos creen que los mayas lo buscaron
export const Proposito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <rect x={-60} y={1380} width={1200} height={140} fill="#8AA85A" />
      <Piramide x={540} y={1380} s={0.8} />
      <Texto x={540} y={650} size={46} color="#1A2A3A" op={aparece(t, T.yp)}>
        ¿fue a propósito?
      </Texto>
      <Texto x={540} y={760} size={110} color={C.yellow} op={aparece(t, T.nadie)}>
        ?
      </Texto>
      <Tarjeta x={140} y={1400} w={800} h={100} op={aparece(t, T.acusticos)}>
        <Texto x={540} y={1466} size={38} color={C.yellow}>
          quizá los mayas lo buscaron
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// G. Cierre: por eso esta pirámide canta (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
