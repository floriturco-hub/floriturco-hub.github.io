import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hormigaagriculto/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Hormigas cortadoras (Atta): cultivan un hongo; bacterias con antibióticos contra Escovopsis.
export const T = {
  selvas: 2.33, // selvas
  cortan: 3.93, // cortan
  filas: 5.46, // filas
  final: 7.20, // final
  cortadoras: 9.96, // cortadoras
  comen: 12.14, // comen
  camaras: 13.67, // cámaras
  mastican: 14.98, // mastican
  siembran: 17.24, // siembran
  colonia: 20.07, // colonia
  millones: 22.69, // millones
  agricultura: 25.75, // agricultura
  ya: 26.76, // ¿Y
  plaga: 29.24, // plaga
  parasito: 30.25, // parásito
  bacterias: 32.87, // bacterias
  fumigan: 34.84, // fumigan
  eso: 36.22, // eso
  fin: 38.26, // FIN
};

const SELVA = "#1E4A2A";
const TIERRA = "#5A3A22";
const HONGO = "#F0E4C8";

// Hormiga con un trozo de hoja
const Hormiga: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly hoja?: boolean }> = ({ x, y, t, s = 1, hoja = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 0, 1].map((k) => (
      <line key={k} x1={k * 14} y1={0} x2={k * 18 + 6 * Math.sin(t * 12 + k)} y2={22} stroke="#2A0A0A" strokeWidth={4} />
    ))}
    <ellipse cx={-26} cy={0} rx={18} ry={12} fill="#8A2A1A" />
    <ellipse cx={0} cy={0} rx={12} ry={9} fill="#8A2A1A" />
    <circle cx={22} cy={-2} r={12} fill="#8A2A1A" />
    {hoja && <path d="M 22 -10 L 10 -70 Q 40 -90 60 -50 Z" fill="#5ABA3A" />}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
    <rect x={-60} y={1150} width={1200} height={370} fill={TIERRA} />
    <ellipse cx={540} cy={1330} rx={220} ry={130} fill="#3A2210" />
    <ellipse cx={540} cy={1340} rx={170} ry={90} fill={HONGO} />
    {Array.from({ length: 5 }, (_, i) => (
      <Hormiga key={i} x={((t * 60 + i * 230) % 1200) - 60} y={1130} t={t} s={0.9} />
    ))}
    <Texto x={540} y={880} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿hormigas que cultivan comida?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.selvas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color="#5ABA3A" />
    </>
  );
};

// B. Selvas de América: hormigas cortan hojas y las cargan en filas larguísimas + bucle abierto (antibiótico)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.selvas, T.cortadoras], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
      <path d="M -60 1300 Q 300 1150 540 1250 T 1140 1150" stroke="#4A3A22" strokeWidth={60} fill="none" />
      {Array.from({ length: 10 }, (_, i) => {
        const k = ((t * 0.08 + i / 10) % 1);
        const x = -60 + k * 1200;
        const y = 1300 - 150 * Math.sin(k * Math.PI) + (k > 0.5 ? -100 * (k - 0.5) : 0);
        return <g key={i} opacity={aparece(t, T.filas)}><Hormiga x={x} y={y - 10} t={t} s={0.8} /></g>;
      })}
      <Tarjeta x={290} y={700} w={500} h={100} op={aparece(t, T.selvas)}>
        <Texto x={540} y={766} size={44} color={C.yellow}>
          selvas de América
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.cortadoras} texto="el antibiótico que usan: al final" />
    </Lienzo>
  );
};

// C. Hormigas cortadoras (arrieras): no se comen las hojas
export const Hojas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cortadoras, T.camaras], [1, 1.06])}>
      <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
      <Hormiga x={540} y={1100} t={t} s={4} />
      <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.cortadoras)}>
        <Texto x={540} y={666} size={42} color={C.yellow}>
          hormigas cortadoras o arrieras
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.comen)}>
        <Cruz x={800} y={820} s={60} op={1} />
        <Texto x={540} y={1400} size={40} color={C.white}>
          no se comen las hojas
        </Texto>
      </g>
    </Lienzo>
  );
};

// D. Cámaras bajo tierra: mastican las hojas, hacen una pasta y siembran un hongo; la colonia se come el hongo
export const Huerto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hongo = aparece(t, T.siembran);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.camaras, T.millones], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={TIERRA} />
        <ellipse cx={540} cy={1050} rx={420} ry={300} fill="#3A2210" opacity={aparece(t, T.camaras)} />
        <ellipse cx={540} cy={1180} rx={340} ry={110} fill="#4A8A3A" opacity={aparece(t, T.mastican)} />
        {Array.from({ length: 18 }, (_, i) => (
          <circle key={i} cx={260 + (i % 6) * 110} cy={1100 - Math.floor(i / 6) * 70 + 4 * Math.sin(t * 2 + i)} r={34 * hongo} fill={HONGO} />
        ))}
        {[0, 1, 2].map((i) => (
          <Hormiga key={i} x={300 + i * 230} y={1240} t={t} s={0.9} hoja={false} />
        ))}
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.mastican) * (1 - hongo)}>
          mastican las hojas: una pasta
        </Texto>
        <Tarjeta x={290} y={600} w={500} h={100} op={hongo}>
          <Texto x={540} y={666} size={44} color={HONGO}>
            ¡siembran un hongo!
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1440} size={38} color={C.yellow} op={aparece(t, T.colonia)}>
          la colonia se come el hongo
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.siembran} x={540} y={1050} tam={100} color={HONGO} />
    </>
  );
};

// E. Desde hace millones de años, mucho antes de la agricultura humana
export const Millones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.millones, T.ya], [1, 1.05])}>
      <g opacity={aparece(t, T.millones)}>
        <Cifra x={540} y={860} texto="millones de años" sub="cultivando hongos" color={C.yellow} />
      </g>
      <g opacity={aparece(t, T.agricultura)}>
        <line x1={140} y1={1150} x2={940} y2={1150} stroke={C.white} strokeWidth={6} />
        <circle cx={200} cy={1150} r={20} fill="#5ABA3A" />
        <Texto x={200} y={1230} size={30} color="#5ABA3A">
          hormigas
        </Texto>
        <circle cx={900} cy={1150} r={20} fill="#E8B060" />
        <Texto x={900} y={1230} size={30} color="#E8B060">
          humanos
        </Texto>
        <Texto x={900} y={1290} size={26} color={C.white}>
          ~12.000 años
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. ¿Y el antibiótico? Plaga: un hongo parásito. Llevan bacterias que fabrican antibióticos y fumigan el huerto
export const Antibiotico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fum = aparece(t, T.fumigan);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ya, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={TIERRA} />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={260 + (i % 6) * 110} cy={1150 - Math.floor(i / 6) * 70} r={34} fill={HONGO} />
        ))}
        <g opacity={aparece(t, T.plaga) * (1 - fum)}>
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={320 + i * 150} cy={1090 + (i % 2) * 60} r={22 + 4 * Math.sin(t * 4 + i)} fill="#4A6A2A" />
          ))}
          <Texto x={540} y={1300} size={36} color="#8ABA5A" op={aparece(t, T.parasito)}>
            hongo parásito
          </Texto>
        </g>
        <g transform="translate(540 900)" opacity={aparece(t, T.bacterias)}>
          <Hormiga x={0} y={0} t={t} s={2.6} hoja={false} />
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={-60 + i * 16} cy={-28 + 6 * Math.sin(i)} r={6} fill={C.cyan} />
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.ya)}>
          ¿y el antibiótico?
        </Texto>
        <Texto x={540} y={1430} size={38} color={C.cyan} op={aparece(t, T.bacterias)}>
          bacterias que fabrican antibióticos
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.fumigan} x={540} y={1100} r={360} color={C.cyan} />
      <Particulas t={t} d={T.fumigan} x={540} y={1050} n={24} color={C.cyan} semilla="fumiga" />
    </>
  );
};

// G. Cierre: por eso hay hormigas que cultivan comida (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
