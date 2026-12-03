import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/fuegogriego/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Fuego griego bizantino (desde ~672, atribuido a Calínico): proyectado con sifones desde dromones;
// probablemente a base de petróleo crudo y resinas. Se apagaba con arena, vinagre u orina. Secreto de Estado que se perdió.
export const T = {
  trescientos: 2.91, // trescientos
  bizantino: 4.44, // bizantino
  final: 7.78, // final
  llamaba: 10.69, // llamaba
  tubos: 14.33, // tubos
  flotando: 17.53, // flotando
  extendia: 20.73, // extendía
  petroleo: 22.62, // petróleo
  arena: 27.67, // arena
  yp: 29.60, // ¿Y
  formula: 31.20, // fórmula
  pocas: 34.33, // pocas
  cayo: 37.34, // cayó
  eso: 39.93, // eso
  fin: 42.26, // FIN
};

const FONDO = "#1E2230";
const MAR = "#1E4A6A";

// Llamas sobre el agua entre x0 y x1
const Llamas: React.FC<{ readonly x0: number; readonly x1: number; readonly y: number; readonly t: number; readonly op?: number }> = ({ x0, x1, y, t, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: Math.max(1, Math.floor((x1 - x0) / 50)) }, (_, i) => {
      const x = x0 + i * 50;
      const h = 70 + 30 * Math.sin(t * 9 + i * 1.7);
      return (
        <g key={i}>
          <path d={`M ${x - 26} ${y} Q ${x - 10} ${y - h * 0.6} ${x} ${y - h} Q ${x + 10} ${y - h * 0.6} ${x + 26} ${y} Z`} fill="#F07A2A" />
          <path d={`M ${x - 12} ${y} Q ${x} ${y - h * 0.4} ${x} ${y - h * 0.6} Q ${x + 6} ${y - h * 0.4} ${x + 12} ${y} Z`} fill="#FFD060" />
        </g>
      );
    })}
  </g>
);

// Dromón bizantino con sifón en la proa (derecha)
const Barco: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y + 6 * Math.sin(t * 2)}) scale(${s})`}>
    <path d="M -220 0 L 220 0 L 180 60 L -190 60 Z" fill="#7A4A2A" />
    <line x1={0} y1={0} x2={0} y2={-220} stroke="#5A3A1A" strokeWidth={10} />
    <path d="M 0 -210 L 110 -120 L 0 -60 Z" fill="#E8D8B0" />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={-160 + i * 60} y1={40} x2={-180 + i * 60} y2={100} stroke="#5A3A1A" strokeWidth={6} />
    ))}
    <rect x={200} y={-30} width={70} height={22} rx={8} fill="#B08A3A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1240} width={1200} height={280} fill={MAR} />
    <Llamas x0={100} x1={1000} y={1250} t={t} />
    <Texto x={540} y={900} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿fuego que ardía en el agua?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.trescientos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Hace más de 1300 años, el Imperio bizantino tenía un arma que nadie podía apagar + bucle abierto (por qué nadie sabe hacerla)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.trescientos, T.llamaba], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Texto x={540} y={650} size={56} color={C.white} op={aparece(t, T.trescientos)}>
        hace +1300 años
      </Texto>
      <Emoji x={540} y={1000} s={220} op={aparece(t, T.bizantino)}>
        🏛️
      </Emoji>
      <Emoji x={800} y={1180} s={110} op={aparece(t, T.bizantino + 1.2)}>
        🔥
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.llamaba} texto="por qué nadie sabe hacerlo: al final" />
    </Lienzo>
  );
};

// C. El fuego griego: lo lanzaban desde barcos con tubos como lanzallamas; ardía flotando; el agua no lo apagaba, lo extendía
export const Lanzallamas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const chorro = interpolate(t, [T.tubos, T.tubos + 1], [0, 1], clamp);
  const ext = interpolate(t, [T.extendia, T.extendia + 1.2], [520, 1100], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.llamaba, T.petroleo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1240} width={1200} height={280} fill={MAR} />
        <Barco x={260} y={1180} s={0.9} t={t} />
        {chorro > 0 && (
          <path d={`M 500 1160 Q ${500 + 200 * chorro} ${1100} ${500 + 360 * chorro} 1240`} stroke="#F07A2A" strokeWidth={22} fill="none" strokeLinecap="round" />
        )}
        <Llamas x0={680} x1={t < T.extendia ? 900 : ext} y={1250} t={t} op={aparece(t, T.flotando - 0.6)} />
        {t >= T.extendia - 1 && t < T.extendia + 0.6 && (
          <Emoji x={820} y={950} s={90}>
            🪣
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.llamaba)}>
          {t < T.tubos ? "se llamaba fuego griego" : t < T.flotando ? "lo lanzaban con tubos desde barcos" : t < T.extendia - 1 ? "ardía flotando sobre el mar" : "el agua no lo apagaba: lo extendía"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.tubos + 0.8} x={860} y={1240} tam={130} color={C.orange} />
    </>
  );
};

// D. Quizá petróleo, resinas y sustancias pegajosas; solo se apagaba con arena, vinagre u orina
export const Receta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.petroleo, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.arena - 1.4 ? (
          <g>
            {["🛢️", "🌲", "🍯"].map((e, i) => (
              <Emoji key={e} x={240 + i * 300} y={960} s={130} op={aparece(t, T.petroleo + i * 0.8)}>
                {e}
              </Emoji>
            ))}
            <path d="M 300 1180 L 780 1180 L 720 1380 L 360 1380 Z" fill="#3A3A40" stroke="#6A6A70" strokeWidth={6} />
            <ellipse cx={540} cy={1190} rx={230} ry={30} fill="#2A1A0A" opacity={aparece(t, T.petroleo + 1)} />
          </g>
        ) : (
          <g>
            {["🏖️", "🍶", "🚽"].map((e, i) => (
              <Emoji key={e} x={240 + i * 300} y={1080} s={150} op={aparece(t, T.arena + i * 0.4)}>
                {e}
              </Emoji>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.petroleo)}>
          {t < T.arena - 1.4 ? "petróleo, resinas, algo pegajoso" : "solo con arena, vinagre u orina"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.arena} x={540} y={1080} r={320} color={C.yellow} />
    </>
  );
};

// E. ¿Y por qué se perdió? Fórmula secreta de Estado, la conocían pocos y nunca se escribió; cuando cayó el imperio, murió con ellos
export const Secreto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const desvanece = 1 - interpolate(t, [T.cayo, T.cayo + 1.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={340} y={880} width={400} height={300} rx={14} fill="#E8D8B0" opacity={desvanece} />
        <Texto x={540} y={1040} size={110} color="#5A3A2A" op={desvanece}>
          ???
        </Texto>
        <Emoji x={540} y={880} s={100} op={aparece(t, T.formula) * desvanece}>
          🔒
        </Emoji>
        {[0, 1, 2].map((i) => (
          <Emoji key={i} x={300 + i * 240} y={1320} s={90} op={aparece(t, T.pocas + i * 0.2) * desvanece}>
            🧔
          </Emoji>
        ))}
        {t >= T.cayo && (
          <Emoji x={540} y={1080} s={150} op={1 - desvanece}>
            💨
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.formula ? "¿y por qué se perdió?" : t < T.pocas ? "la fórmula era secreto de Estado" : t < T.cayo ? "pocos la sabían y nunca se escribió" : "cayó el imperio y el secreto murió"}
        </Texto>
        <Tarjeta x={290} y={1410} w={500} h={90} op={aparece(t, T.pocas + 1)}>
          <Texto x={540} y={1468} size={40} color={C.yellow}>
            📜 nunca escrita
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.cayo} x={540} y={1030} color={C.grey} />
    </>
  );
};

// F. Cierre: por eso había fuego que ardía en el agua (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
