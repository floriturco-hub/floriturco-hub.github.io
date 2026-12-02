import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/glutamato/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  dano: 1.00, // daño
  mucha: 1.70, // Mucha
  veneno: 3.34, // veneno
  final: 4.24, // final
  carta: 5.10, // carta
  mito: 5.98, // mito
  monosodico: 7.38, // monosódico
  quimico: 10.10, // químico
  ikeda: 11.58, // Ikeda
  algas: 13.26, // algas
  umami: 14.54, // umami
  tomate: 16.74, // tomate
  parmesano: 17.72, // parmesano
  hongos: 18.72, // hongos
  ciegas: 20.16, // ciegas
  cabeza: 25.22, // cabeza
  normales: 26.12, // normales
  mito2: 27.52, // mito
  medico: 30.10, // médico
  revista: 31.48, // revista
  restaurantes: 33.74, // restaurantes
  asi: 35.36, // Así
  fin: 37.12, // FIN
};

const Frasco: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-140} width={180} height={280} rx={26} fill="#E9F2FF" opacity={0.3} stroke="#FFFFFF" strokeWidth={4} />
    <rect x={-80} y={-40} width={160} height={170} rx={20} fill="#F8F8FF" />
    {new Array(16).fill(0).map((_, i) => (
      <rect key={i} x={-70 + (i % 4) * 36 + random(`fx${i}`) * 10} y={-30 + Math.floor(i / 4) * 40} width={18} height={30} rx={3} fill="#E0E6F0" transform={`rotate(${random(`fr${i}`) * 40 - 20})`} />
    ))}
    <rect x={-100} y={-170} width={200} height={40} rx={12} fill={C.red} />
    <rect x={-70} y={-10} width={140} height={60} rx={10} fill={C.card} />
    <text x={0} y={30} textAnchor="middle" fontSize={30} fontWeight={800} fill={C.yellow} fontFamily="sans-serif">
      GMS
    </text>
  </g>
);

const Tomate: React.FC<{ readonly x: number; readonly y: number; readonly r?: number }> = ({ x, y, r = 70 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#D8342C" />
    <path d={`M ${x - r * 0.4} ${y - r * 0.85} l ${r * 0.4} ${r * 0.25} l ${r * 0.4} ${-r * 0.25} l ${-r * 0.2} ${r * 0.35} l ${-r * 0.4} 0 Z`} fill="#3D9A3A" />
  </g>
);

const Hongo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-20} width={44} height={90} rx={16} fill="#F2E8D8" />
    <path d="M -80 -10 Q 0 -120 80 -10 Z" fill="#A8743A" />
    <circle cx={-30} cy={-50} r={10} fill="#C89A6A" />
    <circle cx={24} cy={-60} r={8} fill="#C89A6A" />
  </g>
);

const Queso: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 50 L 90 50 L 90 -10 L -90 -60 Z" fill="#F6D24A" />
    <path d="M -90 -60 L 90 -10 L 60 -40 L -60 -80 Z" fill="#FFE68A" />
    {[[-40, 10], [30, 20], [0, -20]].map(([a, b], i) => (
      <circle key={i} cx={a} cy={b} r={10} fill="#E0B830" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Frasco x={540} y={1020} s={1.6} />
    <Particulas t={t % 1.6} d={0} x={540} y={740} n={14} semilla={`g${Math.floor(t / 1.6)}`} angulo={-90} apertura={70} velocidad={180} gravedad={300} vida={1.3} duracion={1.4} tam={5} colores={["#FFFFFF"]} brillo={false} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el glutamato te hace daño?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mucha], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Mucha gente lo evita como si fuera veneno + bucle abierto (la carta que creó el mito)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mucha, T.monosodico], [1, 1.05])}>
        <Frasco x={540} y={1060} s={1.4} />
        <g opacity={aparece(t, T.veneno)} transform="translate(540 760)">
          <path d="M 0 -110 L 110 80 L -110 80 Z" fill="none" stroke={C.red} strokeWidth={14} strokeLinejoin="round" />
          <rect x={-9} y={-50} width={18} height={80} rx={8} fill={C.red} />
          <circle cx={0} cy={56} r={10} fill={C.red} />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.monosodico} texto="la carta que creó el mito: al final" />
      </Lienzo>
    </>
  );
};

// C. Lo descubrió en 1908 el químico japonés Kikunae Ikeda, estudiando un caldo de algas
export const Ikeda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.monosodico, T.umami], [1, 1.05])}>
        <Cifra x={540} y={680} texto="1908" sub="Kikunae Ikeda, Japón" op={aparece(t, T.quimico - 0.3)} color={C.yellow} w={560} />
        <Persona x={330} y={1300} s={1.2} color={C.purpleLight} op={aparece(t, T.ikeda - 0.2)} />
        <g opacity={aparece(t, T.algas - 0.3)}>
          <path d="M 560 1150 Q 740 1300 920 1150 Z" fill="#E9EEF5" />
          <ellipse cx={740} cy={1150} rx={180} ry={30} fill="#C8A060" />
          {[660, 740, 820].map((x, i) => (
            <path key={x} d={`M ${x} 1150 q 20 -60 -10 -120 q -20 -40 10 -90`} stroke="#3D7A3A" strokeWidth={18} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(t * 2 + i) * 6} ${x} 1150)`} />
          ))}
          {[0, 1].map((i) => (
            <path key={i} d={`M ${700 + i * 80} 1100 q -14 -30 0 -60 q 14 -30 0 -60`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.4 + 0.3 * Math.sin(t * 3 + i)} />
          ))}
          <Texto x={740} y={1260} size={36} color={C.white}>
            caldo de algas
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// D. Es el sabor umami: está en el tomate, el queso parmesano y los hongos
export const Umami: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.umami, T.ciegas], [1, 1.05])}>
        <Tarjeta x={290} y={600} w={500} h={140} op={aparece(t, T.umami - 0.2)}>
          <Texto x={540} y={690} size={76} color={C.orange}>
            umami
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.tomate)}>
          <Tomate x={220} y={1080} r={100} />
        </g>
        <g opacity={aparece(t, T.parmesano)}>
          <Queso x={540} y={1090} s={1.2} />
        </g>
        <g opacity={aparece(t, T.hongos)}>
          <Hongo x={860} y={1080} s={1.4} />
        </g>
        <Texto x={540} y={1300} size={40} color={C.white} op={aparece(t, T.tomate)}>
          de forma natural
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.umami} x={760} y={610} tam={90} color={C.orange} />
    </>
  );
};

// E. En estudios a ciegas no se demuestra que cause dolor de cabeza en cantidades normales
export const Ciegas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ciegas, T.mito2], [1, 1.05])}>
        <Persona x={540} y={1180} s={1.3} color="#5A5478" />
        <rect x={430} y={950} width={220} height={50} rx={20} fill="#1A1A24" opacity={aparece(t, T.ciegas)} />
        {["A", "B"].map((l, i) => (
          <g key={l} opacity={aparece(t, T.ciegas + 0.4 + i * 0.2)}>
            <path d={`M ${200 + i * 560} 1120 L ${300 + i * 560} 1120 L ${290 + i * 560} 1260 L ${210 + i * 560} 1260 Z`} fill="#F2F4F8" />
            <Texto x={250 + i * 560} y={1210} size={50} color="#2A3448">
              {l}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.ciegas)}>
          estudios a ciegas
        </Texto>
        <g opacity={aparece(t, T.cabeza)} transform="translate(540 760)">
          <circle r={60} fill="#E8B48E" />
          <path d="M -30 -40 l 15 20 l -10 10 l 20 25" stroke={C.red} strokeWidth={8} fill="none" />
          <Cruz x={0} y={0} s={90} op={aparece(t, T.cabeza + 0.5)} />
        </g>
        <Texto x={540} y={1420} size={38} color={C.cyan} op={aparece(t, T.normales)}>
          en cantidades normales: sin efecto demostrado
        </Texto>
      </Lienzo>
    </>
  );
};

// F. En 1968, un médico envió una carta a una revista sobre malestares tras comer en restaurantes chinos
export const Carta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mito2, T.asi], [1, 1.05])}>
        <Cifra x={540} y={680} texto="1968" op={aparece(t, T.mito2)} color={C.yellow} w={380} />
        <g opacity={aparece(t, T.medico)} transform={`translate(540 1000) rotate(${-4 + Math.sin(t) * 2})`}>
          <rect x={-260} y={-150} width={520} height={330} rx={16} fill="#F2E8D0" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={-220} y={-100 + i * 50} width={i === 4 ? 260 : 440} height={14} rx={7} fill="#B8A88A" />
          ))}
          <Texto x={0} y={-170} size={34} color={C.white} op={aparece(t, T.revista)}>
            carta a una revista médica
          </Texto>
        </g>
        <g opacity={aparece(t, T.restaurantes)} transform="translate(540 1340)">
          <path d="M -90 -60 L 90 -60 L 70 70 L -70 70 Z" fill="#F2F4F8" />
          <path d="M -90 -60 L -60 -110 M 90 -60 L 60 -110" stroke="#C8CED8" strokeWidth={8} />
          <path d="M -60 -110 Q 0 -150 60 -110" stroke="#C8CED8" strokeWidth={6} fill="none" />
        </g>
      </Lienzo>
      <Onda t={t} d={T.medico} x={540} y={1000} r={320} color={C.yellow} />
    </>
  );
};

// G. Cierre: así nació el miedo al glutamato (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
