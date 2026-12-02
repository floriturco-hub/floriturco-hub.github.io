import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/libroviejo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Strlič et al., UCL (2009): análisis de COV del papel antiguo; vainillina de la lignina.
export const T = {
  libro: 0.66, // libro
  decadas: 2.69, // décadas
  biblioteca: 4.58, // biblioteca
  final: 5.82, // final
  madera: 10.04, // madera
  celulosa: 10.69, // celulosa
  lignina: 11.46, // lignina
  luz: 13.31, // luz
  humedad: 14.54, // humedad
  descomponen: 15.05, // descomponen
  gases: 18.69, // gases
  almendra: 21.16, // almendra
  hierba: 22.36, // hierba
  tostado: 23.75, // tostado
  londres: 24.66, // Londres
  danado: 27.86, // dañado
  tocarlo: 29.45, // tocarlo
  vainilla2: 30.44, // vainilla
  pariente: 32.22, // pariente
  vainillina: 33.27, // vainillina
  suelta: 37.82, // suelta
  asi: 38.58, // Así
  fin: 40.00, // FIN
};

const AMARILLO = "#E8D8A8";
const AROMA = "#F8E0A0";

const Libro: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -280 -20 Q -140 -70 0 -10 L 0 180 Q -140 120 -280 170 Z" fill={AMARILLO} />
    <path d="M 280 -20 Q 140 -70 0 -10 L 0 180 Q 140 120 280 170 Z" fill="#D8C898" />
    <path d="M -290 170 Q -140 125 0 190 Q 140 125 290 170 L 290 190 Q 140 145 0 210 Q -140 145 -290 190 Z" fill="#7A3A2A" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <line x1={-240} y1={20 + i * 34} x2={-40} y2={32 + i * 34} stroke="#A8987A" strokeWidth={6} />
        <line x1={40} y1={32 + i * 34} x2={240} y2={20 + i * 34} stroke="#A8987A" strokeWidth={6} />
      </g>
    ))}
  </g>
);

const Aroma: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly op?: number }> = ({ x, y, t, op = 1 }) => (
  <g opacity={op}>
    {[0, 1, 2].map((i) => {
      const u = (t * 0.5 + i / 3) % 1;
      return <path key={i} d={`M ${x - 100 + i * 100} ${y - u * 220} q 25 -25 0 -50 q -25 -25 0 -50`} stroke={AROMA} strokeWidth={8} fill="none" opacity={1 - u} />;
    })}
  </g>
);

// Cadena de moléculas; rota = fracción de enlaces rotos
const Cadena: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly rota?: number; readonly op?: number }> = ({ x, y, color, rota = 0, op = 1 }) => (
  <g opacity={op}>
    {new Array(8).fill(0).map((_, i) => {
      const roto = i / 8 < rota && i % 2 === 1;
      return (
        <g key={i} transform={`translate(${x + i * 85 + (roto ? 20 : 0)} ${y + (roto ? -30 * rota : 0)})`}>
          <polygon points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15" fill="none" stroke={color} strokeWidth={6} />
          {i < 7 && !roto ? <line x1={26} y1={0} x2={59} y2={0} stroke={color} strokeWidth={6} /> : null}
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Libro x={540} y={1080} s={1.2} />
    <Aroma x={540} y={1000} t={t} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿a qué huele un libro viejo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.decadas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AROMA} />
    </>
  );
};

// B. Un libro de hace décadas suelta ese olor dulce a biblioteca + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.decadas, T.madera], [1, 1.05])}>
      <g opacity={aparece(t, T.biblioteca - 0.3)}>
        {[0, 1].map((f) => (
          <g key={f}>
            <rect x={140} y={700 + f * 200} width={800} height={14} fill="#5A3A20" />
            {new Array(14).fill(0).map((_, i) => (
              <rect key={i} x={150 + i * 56} y={600 + f * 200} width={46} height={100} fill={["#7A3A2A", "#3A5A7A", "#5A7A3A", "#8A6A2A"][i % 4]} />
            ))}
          </g>
        ))}
      </g>
      <Libro x={540} y={1180} s={0.9} />
      <Aroma x={540} y={1110} t={t} op={aparece(t, T.decadas)} />
      <BucleAbierto t={t} d={T.final} hasta={T.madera} texto="el ingrediente que huele a vainilla: al final" />
    </Lienzo>
  );
};

// C. El papel es fibra de madera, con celulosa y lignina
export const Papel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.madera, T.luz], [1, 1.05])}>
      <g opacity={aparece(t, T.madera)} transform="translate(540 800)">
        <rect x={-30} y={0} width={60} height={160} fill="#6A4A2A" />
        <circle cx={0} cy={-40} r={110} fill="#3A7A3A" />
      </g>
      <Cadena x={240} y={1080} color="#F4F0E8" op={aparece(t, T.celulosa)} />
      <Texto x={540} y={1160} size={32} color="#F4F0E8" op={aparece(t, T.celulosa)}>
        celulosa
      </Texto>
      <Cadena x={240} y={1270} color="#C8A060" op={aparece(t, T.lignina)} />
      <Texto x={540} y={1350} size={32} color="#C8A060" op={aparece(t, T.lignina)}>
        lignina
      </Texto>
    </Lienzo>
  );
};

// D. La luz, el calor y la humedad descomponen esas moléculas con los años
export const Tiempo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rota = interpolate(t, [T.descomponen, T.gases], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.luz, T.gases], [1, 1.05])}>
        <circle cx={250} cy={760} r={60} fill={C.yellow} opacity={aparece(t, T.luz)} />
        <g opacity={aparece(t, T.luz + 0.4)} transform="translate(540 760)">
          <rect x={-18} y={-80} width={36} height={130} rx={18} fill="#2A2448" stroke={C.white} strokeWidth={4} />
          <circle cx={0} cy={70} r={30} fill={C.red} />
        </g>
        <path d="M 830 700 Q 800 760 830 800 Q 860 760 830 700 Z" fill="#6AC8FF" opacity={aparece(t, T.humedad)} />
        <Cadena x={240} y={1080} color="#F4F0E8" rota={rota} />
        <Cadena x={240} y={1250} color="#C8A060" rota={rota} />
        <Texto x={540} y={1400} size={34} color={C.white} op={aparece(t, T.descomponen)}>
          con los años, se rompen
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.descomponen + 0.5} x={540} y={1160} tam={70} color={C.orange} />
    </>
  );
};

// E. Liberan gases: almendra, hierba, pan tostado
export const Gases: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const olores: [string, number, string][] = [
    ["almendra", T.almendra, "#C8925A"],
    ["hierba", T.hierba, "#5AC85A"],
    ["pan tostado", T.tostado, "#D8963A"],
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.gases, T.londres], [1, 1.05])}>
      <Libro x={540} y={1250} s={0.8} />
      <Aroma x={540} y={1180} t={t} op={aparece(t, T.gases)} />
      {olores.map(([txt, d, col], i) => (
        <g key={txt} opacity={aparece(t, d)}>
          <rect x={150 + i * 270} y={700} width={240} height={110} rx={26} fill={C.card} stroke={col} strokeWidth={5} />
          <Texto x={270 + i * 270} y={768} size={32} color={col}>
            {txt}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// F. En Londres analizaron ese olor para saber qué tan dañado está un libro sin tocarlo
export const Londres: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.londres, T.vainilla2], [1, 1.05])}>
        <Tarjeta x={290} y={620} w={500} h={110} op={aparece(t, T.londres - 0.1)}>
          <Texto x={540} y={690} size={48} color={C.yellow}>
            Londres
          </Texto>
        </Tarjeta>
        <Libro x={360} y={1100} s={0.7} />
        <Aroma x={360} y={1040} t={t} />
        <g opacity={aparece(t, T.danado - 0.3)} transform="translate(800 1020)">
          <rect x={-80} y={-60} width={160} height={180} rx={20} fill="#3A3A4A" stroke={C.cyan} strokeWidth={5} />
          <rect x={-60} y={-40} width={120} height={60} rx={8} fill="#1A2A3A" />
          <rect x={-50} y={-30} width={100 * (0.5 + 0.3 * Math.sin(t * 3))} height={40} fill={C.cyan} />
          <rect x={-20} y={120} width={40} height={60} fill="#3A3A4A" />
        </g>
        <Flecha x1={480} y1={1000} x2={700} y2={1000} color={AROMA} op={aparece(t, T.danado)} />
        <Texto x={540} y={1380} size={34} color={C.white} op={aparece(t, T.tocarlo)}>
          ¿qué tan dañado? sin tocarlo
        </Texto>
      </Lienzo>
    </>
  );
};

// G. La lignina es pariente de la vainillina, la molécula de la vainilla; al degradarse, el papel la suelta
export const Vainilla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vainilla2, T.asi], [1, 1.06])}>
        <g opacity={aparece(t, T.pariente - 0.2)} transform="translate(300 850)">
          <polygon points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30" fill="none" stroke="#C8A060" strokeWidth={8} />
          <Texto x={0} y={120} size={30} color="#C8A060">
            lignina
          </Texto>
        </g>
        <Texto x={540} y={860} size={50} color={C.white} op={aparece(t, T.pariente)}>
          ≈
        </Texto>
        <g opacity={aparece(t, T.vainillina - 0.2)} transform="translate(780 850)">
          <polygon points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30" fill="none" stroke={AROMA} strokeWidth={8} />
          <line x1={52} y1={-30} x2={100} y2={-60} stroke={AROMA} strokeWidth={8} />
          <Texto x={0} y={120} size={30} color={AROMA}>
            vainillina
          </Texto>
        </g>
        <Libro x={540} y={1250} s={0.7} />
        <Aroma x={540} y={1190} t={t} op={aparece(t, T.suelta)} />
        <path d="M 760 1150 Q 830 1250 790 1380" stroke="#3A2414" strokeWidth={14} fill="none" strokeLinecap="round" opacity={aparece(t, T.vainillina)} />
      </Lienzo>
      <Particulas t={t} d={T.suelta} x={540} y={1180} n={16} semilla="lv" velocidad={160} gravedad={-120} vida={1} duracion={0.4} colores={[AROMA, "#FFFFFF"]} />
      <Onda t={t} d={T.vainillina} x={780} y={850} r={140} color={AROMA} />
      <Destello t={t} d={T.pariente} x={540} y={850} tam={50} color={C.white} />
    </>
  );
};

// H. Cierre: así huele un libro viejo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
