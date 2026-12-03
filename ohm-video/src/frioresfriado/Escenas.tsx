import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/frioresfriado/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Resfriados causados por virus (rinovirus, etc.). Estacionalidad: más tiempo en interiores, aire
// frío y seco. Huang et al. (J Allergy Clin Immunol, 2022): el frío reduce la liberación de vesículas extracelulares antivirales en la nariz.
export const T = {
  abuela: 1.82, // abuela
  final: 5.16, // final
  virus: 9.31, // virus
  nieve: 12.87, // nieve
  invierno: 16.80, // invierno
  cerrados: 19.86, // cerrados
  saltan: 21.89, // saltan
  seco: 25.24, // seco
  yp: 28.73, // ¿Y
  estudio: 29.89, // estudio
  nariz: 32.51, // nariz
  celulas: 34.69, // células
  eso: 38.33, // eso
  fin: 40.58, // FIN
};

const FONDO = "#1E2838";

// Virus estilizado
const Virus: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly op?: number; readonly t?: number }> = ({ x, y, r = 40, op = 1, t = 0 }) => (
  <g opacity={op} transform={`rotate(${t * 40} ${x} ${y})`}>
    <circle cx={x} cy={y} r={r} fill="#7AC86A" />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <circle key={i} cx={x + Math.cos(a) * r * 1.3} cy={y + Math.sin(a) * r * 1.3} r={r * 0.22} fill="#C8E05A" />;
    })}
  </g>
);

// Copos de nieve cayendo
const Nieve: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 24 }, (_, i) => (
      <circle key={i} cx={((i * 97) % 1100) + 20 * Math.sin(t + i)} cy={560 + ((t * 80 + i * 61) % 960)} r={6 + (i % 3) * 3} fill="#FFFFFF" opacity={0.7} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Nieve t={t} />
    <Emoji x={540} y={1060} s={280}>
      🤧
    </Emoji>
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el frío te resfría?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.abuela], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. La abuela decía «abrígate o te resfrías» + bucle abierto (por qué tenía algo de razón)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.abuela, T.virus], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Emoji x={320} y={1060} s={260}>
        👵
      </Emoji>
      <Emoji x={760} y={1080} s={220} op={aparece(t, T.abuela + 1)}>
        🧣
      </Emoji>
      <Tarjeta x={190} y={1330} w={700} h={100} op={aparece(t, T.abuela + 0.6)}>
        <Texto x={540} y={1396} size={42} color={C.white}>
          «¡abrígate o te resfrías!»
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.virus} texto="por qué tenía algo de razón: al final" />
    </Lienzo>
  );
};

// C. Los causan virus, no el frío: sin virus puedes salir mojado a la nieve; pero son más comunes en invierno
export const Virus2: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.virus, T.cerrados], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.nieve ? (
          <g>
            <Virus x={540} y={1060} r={110} t={t} op={aparece(t, T.virus)} />
          </g>
        ) : (
          <g>
            <Nieve t={t} />
            <Persona x={540} y={1300} s={2} color="#5A7AB0" />
            <Emoji x={540} y={880} s={110} op={aparece(t, T.nieve + 0.6)}>
              {t < T.invierno ? "😄" : "📅"}
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.virus)}>
          {t < T.nieve ? "los causan virus, no el frío" : t < T.invierno ? "sin virus, no te resfrías" : "pero son más comunes en invierno"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.virus} x={540} y={1060} tam={140} color="#7AC86A" />
    </>
  );
};

// D. Pasamos más tiempo juntos en lugares cerrados y los virus saltan; el aire frío y seco ayuda a algunos virus
export const Invierno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cerrados, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={140} y={760} width={800} height={620} rx={20} fill="#2A3448" stroke="#5A6A8A" strokeWidth={8} />
        {[260, 440, 620, 800].map((x, i) => (
          <Persona key={x} x={x} y={1320} s={1.3} color={["#B06A5A", "#5A8AB0", "#8A6AB0", "#6AB08A"][i]} />
        ))}
        {t >= T.saltan &&
          [0, 1, 2].map((i) => {
            const k = ((t - T.saltan) * 0.6 + i / 3) % 1;
            return <Virus key={i} x={260 + k * 540} y={1060 - Math.sin(k * Math.PI) * 140} r={22} t={t} />;
          })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.cerrados)}>
          {t < T.saltan ? "más tiempo juntos y encerrados" : t < T.seco ? "los virus saltan de uno a otro" : "y el aire frío y seco les ayuda"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.saltan} x={540} y={1060} r={300} color="#7AC86A" />
    </>
  );
};

// E. ¿Y la abuela? Estudio de 2022: el frío en la nariz debilita sus defensas (menos partículas que atrapan virus)
export const Nariz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const frio = aparece(t, T.nariz);
  const n = t < T.celulas ? 10 : Math.round(interpolate(t, [T.celulas, T.celulas + 1.5], [10, 3], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={540} y={1000} s={300} op={aparece(t, T.estudio)}>
          👃
        </Emoji>
        <rect x={160} y={760} width={760} height={600} rx={40} fill="#6AC8F0" opacity={0.15 * frio} />
        {Array.from({ length: n }, (_, i) => (
          <circle key={i} cx={300 + ((i * 53) % 480)} cy={1220 + ((i * 29) % 80)} r={16} fill={C.yellow} opacity={aparece(t, T.celulas - 1)} />
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.estudio ? "¿y la abuela?" : t < T.nariz ? "un estudio de 2022" : t < T.celulas ? "el frío debilita la nariz" : "menos partículas antivirus"}
        </Texto>
        <Tarjeta x={240} y={1400} w={600} h={100} op={aparece(t, T.celulas + 1.6)}>
          <Texto x={540} y={1466} size={44} color={C.yellow}>
            tenía algo de razón
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.celulas} x={540} y={1240} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso el frío te resfría, un poco (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
