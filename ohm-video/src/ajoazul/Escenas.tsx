import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ajoazul/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Enverdecimiento del ajo: los tiosulfinatos (de la aliina) reaccionan con aminoácidos y forman
// pirroles que se unen en pigmentos tipo pirrolo (como porfirinas) que absorben el rojo. Ajo Laba (腊八蒜), norte de China.
export const T = {
  vinagre: 3.42, // vinagre
  final: 6.62, // final
  moho: 9.02, // moho
  azufre: 11.93, // azufre
  acido: 13.89, // ácido
  aminoacidos: 15.86, // aminoácidos
  anillos: 19.93, // anillos
  roja: 22.33, // roja
  azul: 24.51, // azul
  pigmentos: 27.64, // pigmentos
  problema: 29.89, // problema
  yp: 30.69, // ¿Y
  china: 33.09, // China
  jade: 35.64, // jade
  eso: 37.71, // eso
  fin: 39.13, // FIN
};

const FONDO = "#1E2A2A";
const VERDE = "#3AB89A";

// Diente de ajo; `c` 0 blanco .. 1 verde-azul
const Diente: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: number; readonly rot?: number }> = ({ x, y, s = 1, c = 0, rot = 0 }) => {
  const r = Math.round(248 - (248 - 58) * c);
  const g = Math.round(244 - (244 - 184) * c);
  const b = Math.round(230 - (230 - 154) * c);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
      <path d="M 0 -70 C 40 -40 50 30 30 60 L -30 60 C -50 30 -40 -40 0 -70 Z" fill={`rgb(${r},${g},${b})`} stroke="#D8D0B8" strokeWidth={3} />
    </g>
  );
};

// Frasco de vinagre con dientes
const Frasco: React.FC<{ readonly c: number; readonly t: number }> = ({ c, t }) => (
  <g>
    <rect x={340} y={860} width={400} height={500} rx={40} fill="#FFFFFF" fillOpacity={0.15} stroke="#E8F0F8" strokeWidth={6} />
    <rect x={346} y={940} width={388} height={414} rx={36} fill="#E8D8A0" opacity={0.35} />
    <rect x={360} y={820} width={360} height={50} rx={10} fill="#C83A2A" />
    {Array.from({ length: 9 }, (_, i) => (
      <Diente key={i} x={420 + (i % 3) * 120} y={1020 + Math.floor(i / 3) * 110 + 4 * Math.sin(t + i)} s={0.9} c={c} rot={i * 25} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Frasco c={0.5 + 0.5 * Math.sin(t)} t={t} />
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el ajo se pone azul?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.vinagre], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En vinagre, los dientes se vuelven verdes o azules + bucle abierto (quién lo hace a propósito)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.vinagre, T.moho], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Frasco c={interpolate(t, [T.vinagre + 0.6, T.vinagre + 2.4], [0, 1], clamp)} t={t} />
      <BucleAbierto t={t} d={T.final} hasta={T.moho} texto="quién lo hace a propósito: al final" />
    </Lienzo>
  );
};

// C. No es moho: compuestos de azufre que, al cortarlo o con el ácido, reaccionan con sus aminoácidos
export const Azufre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.moho, T.anillos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.azufre ? (
          <g>
            <Diente x={540} y={1100} s={3} c={0.8} />
            <Cruz x={820} y={860} s={60} op={aparece(t, T.moho)} />
          </g>
        ) : (
          <g>
            <circle cx={360} cy={1080} r={70} fill={C.yellow} opacity={aparece(t, T.azufre)} />
            <Texto x={360} y={1096} size={52} color="#3A2A1A" op={aparece(t, T.azufre)}>
              S
            </Texto>
            <circle cx={720} cy={1080} r={70} fill={C.cyan} opacity={aparece(t, T.aminoacidos - 0.4)} />
            <Texto x={720} y={1096} size={36} color="#1A2A3A" op={aparece(t, T.aminoacidos - 0.4)}>
              NH₂
            </Texto>
            <path d="M 450 1080 L 630 1080" stroke={C.white} strokeWidth={6} strokeDasharray="12 8" opacity={aparece(t, T.aminoacidos)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.moho)}>
          {t < T.azufre ? "no es moho ni está podrido" : t < T.acido ? "compuestos de azufre" : "+ el ácido del vinagre"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.aminoacidos)}>
          <Texto x={540} y={1466} size={42} color={C.cyan}>
            reaccionan con aminoácidos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.aminoacidos} x={540} y={1080} tam={110} color={C.white} />
    </>
  );
};

// D. Se enganchan como anillos que absorben la luz roja: vemos verde o azul; tipo de molécula de muchos pigmentos; comestible
export const Anillos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.anillos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {[0, 1, 2, 3].map((i) => {
          const x = 300 + i * 160;
          return (
            <polygon key={i} points={Array.from({ length: 5 }, (_, k) => `${x + 60 * Math.cos((k / 5) * Math.PI * 2 - Math.PI / 2)},${960 + 60 * Math.sin((k / 5) * Math.PI * 2 - Math.PI / 2)}`).join(" ")} fill="none" stroke={VERDE} strokeWidth={8} opacity={aparece(t, T.anillos + i * 0.3)} />
          );
        })}
        {t > T.roja - 0.6 && (
          <g>
            <line x1={-40} y1={1200} x2={540} y2={1200} stroke="#FF3A3A" strokeWidth={10} />
            <line x1={-40} y1={1240} x2={1120} y2={1240} stroke={VERDE} strokeWidth={10} opacity={aparece(t, T.azul - 0.8)} />
            <line x1={-40} y1={1280} x2={1120} y2={1280} stroke="#3A6AD8" strokeWidth={10} opacity={aparece(t, T.azul - 0.8)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.anillos)}>
          {t < T.roja ? "moléculas en anillos" : t < T.pigmentos ? "absorben la luz roja" : "como muchos pigmentos naturales"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.problema - 0.6)}>
          <Texto x={540} y={1466} size={42} color={"#3AE87A"}>
            se puede comer sin problema
          </Texto>
        </Tarjeta>
        <Visto x={900} y={1100} s={60} op={aparece(t, T.problema)} />
      </Lienzo>
      <Destello t={t} d={T.roja} x={540} y={1200} tam={110} color="#FF3A3A" />
    </>
  );
};

// E. ¿Y quién lo hace a propósito? En el norte de China, el ajo Laba, verde jade, para el Año Nuevo chino
export const Laba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A0E0E" />
        {Array.from({ length: 3 }, (_, i) => (
          <g key={i} transform={`translate(${220 + i * 320} ${760 + 10 * Math.sin(t * 2 + i)})`}>
            <line x1={0} y1={-200} x2={0} y2={-60} stroke={C.yellow} strokeWidth={4} />
            <ellipse cx={0} cy={0} rx={60} ry={70} fill="#E83A2A" />
          </g>
        ))}
        <Frasco c={1} t={t} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp) * (1 - aparece(t, T.china - 0.3))}>
          ¿y quién lo hace a propósito?
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.china)}>
          <Texto x={540} y={1466} size={42} color={VERDE}>
            ajo Laba, verde jade
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.jade} x={540} y={1100} r={320} color={VERDE} />
    </>
  );
};

// F. Cierre: por eso el ajo se pone azul (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
