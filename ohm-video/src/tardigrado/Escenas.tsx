import { interpolate } from "remotion";
import { Destello, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tardigrado/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Criptobiosis (tun); FOTON-M3 (2007): 10 días en el espacio; sonda Beresheet (2019).
export const T = {
  resistente: 0.73, // resistente
  milimetro: 2.62, // milímetro
  ocho: 3.71, // ocho
  oso: 5.09, // oso
  final: 6.44, // final
  tardigrado: 8.87, // tardígrado
  musgo: 10.40, // musgo
  jardin: 12.14, // jardín
  secarse: 13.64, // secarse
  encoge: 16.36, // encoge
  detiene: 18.62, // detiene
  absoluto: 21.71, // absoluto
  seis: 22.91, // seis
  radiacion: 25.56, // radiación
  y2007: 26.47, // 2007
  vacio: 28.47, // vacío
  revivieron: 30.18, // revivieron
  luna2: 32.04, // Luna
  y2019: 32.80, // 2019
  israeli: 34.18, // israelí
  estrello: 36.66, // estrelló
  probablemente: 37.82, // Probablemente
  ese: 39.67, // Ese
  fin: 41.67, // FIN
};

const OSO = "#D8C8A8";

// Tardígrado; bola = 0 activo .. 1 encogido (tun)
const Tardigrado: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly bola?: number; readonly t: number; readonly op?: number }> = ({ x, y, s = 1, bola = 0, t, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {[0, 1, 2, 3].map((i) => (
      <g key={i} opacity={1 - bola}>
        <path d={`M ${-120 + i * 80} 40 q ${10 * Math.sin(t * 4 + i)} 40 0 70`} stroke={OSO} strokeWidth={26} strokeLinecap="round" fill="none" />
        {[0, 1, 2].map((k) => (
          <line key={k} x1={-120 + i * 80 - 10 + k * 10} y1={110} x2={-120 + i * 80 - 14 + k * 14} y2={126} stroke="#3A2A1A" strokeWidth={4} />
        ))}
      </g>
    ))}
    <ellipse cx={0} cy={0} rx={200 - 120 * bola} ry={80 + 20 * bola} fill={OSO} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M ${-140 + i * 90} -60 q 0 60 0 120`} stroke="#B8A888" strokeWidth={4} fill="none" opacity={1 - bola} />
    ))}
    <ellipse cx={-190 + 120 * bola} cy={0} rx={40} ry={34} fill={OSO} opacity={1 - bola} />
    <circle cx={-210} cy={-8} r={6} fill="#1A1A1A" opacity={1 - bola} />
    <circle cx={-226} cy={6} r={8} fill="#B8A888" opacity={1 - bola} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#1A3A2A" />
    <Tardigrado x={560} y={1000} s={1.6} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el animal más resistente?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.milimetro], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={OSO} />
    </>
  );
};

// B. Menos de un milímetro, ocho patas, le dicen oso de agua + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.milimetro, T.tardigrado], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1A3A2A" />
      <Tardigrado x={560} y={980} s={1.3} t={t} />
      <g opacity={aparece(t, T.milimetro)}>
        <line x1={240} y1={1200} x2={840} y2={1200} stroke={C.yellow} strokeWidth={6} />
        <Texto x={540} y={1250} size={32} color={C.yellow}>
          menos de 1 mm
        </Texto>
      </g>
      <Texto x={540} y={1330} size={32} color={C.white} op={aparece(t, T.ocho)}>
        8 patas
      </Texto>
      <Texto x={540} y={1410} size={38} color={OSO} op={aparece(t, T.oso)}>
        «oso de agua»
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.tardigrado} texto="los que quedaron en la Luna: al final" />
    </Lienzo>
  );
};

// C. El tardígrado vive en el musgo, en el mar y hasta en tu jardín
export const Hogar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lugares: [string, number, string][] = [
    ["musgo", T.musgo, "#3A8A3A"],
    ["mar", T.musgo + 0.3, "#2A6AB8"],
    ["tu jardín", T.jardin, "#6AAA3A"],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tardigrado, T.secarse], [1, 1.05])}>
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.tardigrado - 0.1)}>
          <Texto x={540} y={670} size={48} color={OSO}>
            tardígrado
          </Texto>
        </Tarjeta>
        {lugares.map(([txt, d, col], i) => (
          <g key={txt} opacity={aparece(t, d)}>
            <circle cx={220 + i * 320} cy={1000} r={130} fill={col} />
            <Tardigrado x={220 + i * 320} y={1000} s={0.35} t={t + i} />
            <Texto x={220 + i * 320} y={1200} size={34} color={C.white}>
              {txt}
            </Texto>
          </g>
        ))}
      </Lienzo>
      <Destello t={t} d={T.jardin} x={860} y={1000} tam={60} color="#6AAA3A" />
    </>
  );
};

// D. Su truco: secarse; se encoge en una bolita y su cuerpo casi se detiene
export const Tun: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const bola = interpolate(t, [T.encoge - 0.2, T.encoge + 0.8], [0, 1], clamp);
  const pts = new Array(40).fill(0).map((_, i) => {
    const k = i % 10;
    const amp = (1 - aparece(t, T.detiene)) * (k === 4 ? -60 : k === 5 ? 40 : 0);
    return `${200 + i * 17},${1350 + amp}`;
  });
  return (
    <Lienzo zoom={interpolate(t, [T.secarse, T.absoluto], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A2418" />
      <Tardigrado x={540} y={960} s={1.3} bola={bola} t={t} />
      <Texto x={540} y={700} size={36} color={C.yellow} op={aparece(t, T.secarse)}>
        se seca casi por completo
      </Texto>
      <polyline points={pts.join(" ")} fill="none" stroke="#3DFFA6" strokeWidth={6} opacity={aparece(t, T.encoge)} />
      <Texto x={540} y={1450} size={30} color={C.grey} op={aparece(t, T.detiene)}>
        su cuerpo casi se detiene
      </Texto>
    </Lienzo>
  );
};

// E. Ha resistido casi el cero absoluto, 6 veces la presión del fondo del mar y mucha radiación
export const Extremos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const items: [string, string, number, string][] = [
    ["−272 °C", "casi el cero absoluto", T.absoluto, "#BFE8FF"],
    ["×6", "la presión del fondo del mar", T.seis, C.cyan],
    ["☢", "mucha radiación", T.radiacion, C.yellow],
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.absoluto, T.y2007], [1, 1.05])}>
      {items.map(([big, txt, d, col], i) => (
        <g key={txt} opacity={aparece(t, d)}>
          <rect x={140} y={700 + i * 220} width={800} height={180} rx={30} fill={C.card} stroke={col} strokeWidth={4} />
          <Texto x={290} y={815 + i * 220} size={56} color={col}>
            {big}
          </Texto>
          <Texto x={460} y={805 + i * 220} size={30} color={C.white} anchor="start">
            {txt}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// F. 2007: diez días en el vacío del espacio; muchos revivieron al mojarlos
export const Espacio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vive = interpolate(t, [T.revivieron - 0.2, T.revivieron + 0.8], [1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y2007, T.luna2], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
        <Cifra x={540} y={760} texto="2007" sub="10 días en el vacío" op={aparece(t, T.y2007 - 0.2)} w={480} />
        <Tardigrado x={540} y={1150} s={0.9} bola={vive} t={t} />
        <path d="M 540 960 Q 580 1010 560 1040 Q 540 1060 520 1040 Q 500 1010 540 960 Z" fill="#6AC8FF" opacity={aparece(t, T.revivieron - 0.4) * vive} transform={`translate(0 ${80 * (1 - vive)})`} />
        <Texto x={540} y={1420} size={34} color="#3DFFA6" op={aparece(t, T.revivieron)}>
          ¡revivieron al mojarlos!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.revivieron + 0.6} x={540} y={1150} tam={80} color="#3DFFA6" />
    </>
  );
};

// G. 2019: una sonda israelí con miles de tardígrados secos se estrelló en la Luna; probablemente el choque los mató
export const Luna: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.israeli, T.estrello + 0.2], [0, 1], clamp);
  const s = sacudida(t, T.estrello + 0.2, 20);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.luna2, T.ese], [1, 1.06])} dx={s.dx} dy={s.dy}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
        <path d="M -60 1250 Q 540 1150 1140 1250 L 1140 1520 L -60 1520 Z" fill="#B8B8C0" />
        <circle cx={300} cy={1300} r={40} fill="#9A9AA8" />
        <circle cx={820} cy={1340} r={60} fill="#9A9AA8" />
        <Cifra x={540} y={720} texto="2019" sub="sonda israelí" op={aparece(t, T.y2019 - 0.2)} w={440} />
        <g transform={`translate(${200 + 340 * cae} ${860 + 340 * cae}) rotate(${40 * cae})`} opacity={1 - aparece(t, T.estrello + 0.4)}>
          <rect x={-40} y={-30} width={80} height={60} fill="#C8C8D8" />
          <line x1={-40} y1={30} x2={-60} y2={60} stroke="#C8C8D8" strokeWidth={6} />
          <line x1={40} y1={30} x2={60} y2={60} stroke="#C8C8D8" strokeWidth={6} />
        </g>
        <Texto x={540} y={1420} size={32} color={C.white} op={aparece(t, T.probablemente)}>
          probablemente el choque los mató
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.estrello + 0.2} x={540} y={1200} n={26} semilla="tl" velocidad={360} gravedad={300} vida={1} duracion={0.3} colores={["#C8C8D8", C.orange]} />
    </>
  );
};

// H. Cierre: ese es el animal más resistente (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ese, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
