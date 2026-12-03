import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/chocolateblanco/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). El licor/pasta de cacao se separa en sólidos (marrones, amargos, con teobromina y cafeína)
// y manteca de cacao (grasa amarillo pálido). Chocolate blanco: ≥20 % manteca de cacao + leche + azúcar, sin sólidos de cacao
// no grasos (Codex/FDA). La teobromina, tóxica para perros, está en los sólidos: el blanco tiene trazas.
export const T = {
  llamamos: 2.40, // llamamos
  cacao: 4.66, // cacao
  final: 5.96, // final
  grano: 9.09, // grano
  pasta: 11.35, // pasta
  amargo: 13.74, // amargo
  manteca: 14.62, // manteca
  negro: 17.53, // negro
  solo: 20.29, // solo
  azucar: 21.67, // azúcar
  dulce: 24.40, // dulce
  yp: 26.62, // ¿Y
  teobromina: 28.95, // teobromina
  casi: 31.56, // casi
  eso: 35.42, // eso
  fin: 38.33, // FIN
};

const FONDO = "#2A1E18";
const MARRON = "#5A3420";
const CREMA = "#F2E6C8";

// Tableta de chocolate
const Tableta: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly s?: number; readonly op?: number; readonly etiqueta?: string }> = ({ x, y, color, s = 1, op = 1, etiqueta }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-110} y={-150} width={220} height={300} rx={12} fill={color} stroke="#00000040" strokeWidth={4} />
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={-96 + (i % 2) * 100} y={-136 + Math.floor(i / 2) * 70} width={92} height={62} rx={6} fill="#FFFFFF" opacity={0.08} />
    ))}
    {etiqueta && (
      <Texto x={0} y={200} size={36} color={C.white}>
        {etiqueta}
      </Texto>
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Tableta x={540} y={1080} color={CREMA} s={1.4 + 0.02 * Math.sin(t * 3)} />
    <Texto x={860} y={800} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el chocolate blanco es chocolate?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.llamamos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Lo llamamos chocolate, pero no tiene nada de cacao en polvo + bucle abierto (por qué es menos peligroso para perros)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.llamamos, T.grano], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Tableta x={340} y={1060} color={CREMA} />
        <g opacity={aparece(t, T.cacao - 0.6)}>
          <circle cx={760} cy={1060} r={120} fill={MARRON} />
          <Texto x={760} y={1240} size={36} color={C.white}>
            cacao en polvo
          </Texto>
        </g>
        <g opacity={aparece(t, T.cacao)}>
          <path d="M 680 980 L 840 1140 M 840 980 L 680 1140" stroke={C.red} strokeWidth={18} strokeLinecap="round" />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.grano} texto="por qué es menos peligroso para perros: al final" />
      </Lienzo>
      <Destello t={t} d={T.cacao} x={760} y={1060} tam={130} color={C.red} />
    </>
  );
};

// C. El grano tiene dos partes: la pasta (color marrón, sabor amargo) y la manteca de cacao (grasa clara)
export const Partes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sep = interpolate(t, [T.pasta - 0.4, T.pasta + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.grano, T.negro], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <ellipse cx={540 - 220 * sep} cy={1060} rx={130 - 20 * sep} ry={180 - 40 * sep} fill={MARRON} opacity={aparece(t, T.grano)} />
        <ellipse cx={540 + 220 * sep} cy={1060} rx={110 * sep} ry={140 * sep} fill="#F0D890" />
        <Texto x={320} y={1300} size={40} color={C.white} op={aparece(t, T.pasta)}>
          pasta
        </Texto>
        <Texto x={760} y={1300} size={40} color={C.white} op={aparece(t, T.manteca)}>
          manteca
        </Texto>
        {t >= T.amargo && (
          <Emoji x={320} y={1400} s={70}>
            😖
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.grano)}>
          {t < T.pasta ? "el grano tiene dos partes" : t < T.manteca ? "pasta: marrón y amarga" : "manteca: una grasa clara"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.pasta + 0.6} x={540} y={1060} r={300} color={C.orange} />
    </>
  );
};

// D. El negro y el de leche llevan las dos; el blanco solo la manteca con azúcar y leche: blanco, dulce, casi sin sabor a cacao
export const Recetas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.negro, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Tableta x={220} y={1020} color="#3A2014" s={0.75} op={aparece(t, T.negro - 0.3)} etiqueta="negro" />
        <Tableta x={540} y={1020} color="#8A5A3A" s={0.75} op={aparece(t, T.negro + 0.4)} etiqueta="con leche" />
        <Tableta x={860} y={1020} color={CREMA} s={0.75} op={aparece(t, T.solo - 0.3)} etiqueta="blanco" />
        {[220, 540].map((x, i) => (
          <g key={x} opacity={aparece(t, T.negro + 0.8 + i * 0.3)}>
            <circle cx={x - 40} cy={1250} r={24} fill={MARRON} />
            <circle cx={x + 40} cy={1250} r={24} fill="#F0D890" />
          </g>
        ))}
        <g opacity={aparece(t, T.solo + 0.4)}>
          <circle cx={860} cy={1250} r={24} fill="#F0D890" />
          <Emoji x={860} y={1320} s={50} op={aparece(t, T.azucar)}>
            🥛
          </Emoji>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.negro)}>
          {t < T.solo ? "negro y con leche: las dos partes" : t < T.dulce ? "el blanco: solo manteca, azúcar y leche" : "más dulce, casi sin sabor a cacao"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.solo} x={860} y={1020} tam={140} color={C.white} />
    </>
  );
};

// E. ¿Y los perros? Los intoxica la teobromina, que está en la pasta; el blanco casi no tiene (aunque grasa y azúcar tampoco les sientan bien)
export const Perros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={300} y={1060} s={200}>
          🐶
        </Emoji>
        {t >= T.teobromina && (
          <g>
            <circle cx={760} cy={960} r={90} fill={MARRON} />
            <Texto x={760} y={1100} size={36} color={C.red}>
              teobromina
            </Texto>
          </g>
        )}
        {t >= T.casi && <Tableta x={760} y={1260} color={CREMA} s={0.45} />}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.teobromina ? "¿y los perros?" : t < T.casi ? "les intoxica la teobromina" : "el blanco casi no tiene"}
        </Texto>
        <Tarjeta x={190} y={1390} w={700} h={100} op={aparece(t, T.casi + 1)}>
          <Texto x={540} y={1456} size={40} color={C.yellow}>
            ⚠️ igual no es bueno para ellos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.teobromina} x={760} y={960} color={C.red} />
    </>
  );
};

// F. Cierre: por eso el chocolate blanco no es del todo chocolate (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
