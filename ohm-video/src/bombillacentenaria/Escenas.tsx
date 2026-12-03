import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bombillacentenaria/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Centennial Light, estación de bomberos n.º 6 de Livermore (California), encendida desde 1901;
// fabricada por Shelby Electric, filamento de carbono; hoy ~4 W. Cártel Phoebus (1924-1939): límite de 1000 horas.
export const T = {
  cuartel: 1.89, // cuartel
  novecientos: 5.38, // novecientos
  final: 7.13, // final
  mano: 11.05, // mano
  grueso: 13.31, // grueso
  vela: 16.58, // vela
  encender: 18.73, // Encender
  temperatura: 22.62, // temperatura
  suave: 24.73, // suave
  siglo: 27.27, // siglo
  yp: 28.02, // ¿Y
  veinticuatro: 30.11, // veinticuatro
  phoebus: 32.95, // Phoebus
  horas: 35.78, // horas
  eso: 36.73, // eso
  fin: 38.76, // FIN
};

const FONDO = "#1E1C24";

// Bombilla antigua colgante con filamento grueso
const Bombilla: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly luz?: number; readonly t?: number; readonly grueso?: number }> = ({ x, y, s = 1, luz = 0.6, t = 0, grueso = 8 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={-400} x2={0} y2={-150} stroke="#3A3A3A" strokeWidth={6} />
    <rect x={-34} y={-160} width={68} height={50} fill="#B08A4A" />
    {luz > 0 && <circle cx={0} cy={-10} r={180} fill="#FFB050" opacity={0.25 * luz * (0.92 + 0.08 * Math.sin(t * 7))} />}
    <path d="M -34 -110 Q -110 -60 -90 30 Q -60 120 0 140 Q 60 120 90 30 Q 110 -60 34 -110 Z" fill={`rgba(255,200,120,${0.25 + 0.4 * luz})`} stroke="#D8C8A8" strokeWidth={4} />
    <path d="M -20 -100 L -20 -10 Q 0 60 20 -10 L 20 -100" stroke={luz > 0 ? "#FFE0A0" : "#5A4A3A"} strokeWidth={grueso} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Bombilla x={460} y={1060} s={1.4} luz={0.7} t={t} />
    <Texto x={860} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué nunca se funde?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cuartel], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Un cuartel de bomberos de California: una bombilla que brilla desde 1901 + bucle abierto (quién decidió que duren menos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const anio = Math.round(interpolate(t, [T.novecientos, T.mano], [1901, 2026], clamp));
  return (
    <Lienzo zoom={interpolate(t, [T.cuartel, T.mano], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Emoji x={240} y={1240} s={170} op={aparece(t, T.cuartel)}>
        🚒
      </Emoji>
      <Bombilla x={620} y={1060} s={1.1} luz={0.7} t={t} />
      <Texto x={540} y={1400} size={70} color={C.yellow} op={aparece(t, T.novecientos)}>
        {t < T.final ? "1901" : `1901 → ${anio}`}
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.mano} texto="quién hizo que las tuyas duren menos: al final" />
    </Lienzo>
  );
};

// C. Hecha a mano, filamento de carbono mucho más grueso; hoy da poca luz, como una vela, y casi nunca se apaga
export const Filamento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mano, T.encender], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.vela ? (
          <g>
            <Bombilla x={340} y={1100} s={1} luz={0.7} t={t} grueso={interpolate(t, [T.grueso, T.grueso + 0.8], [8, 22], clamp)} />
            <Bombilla x={760} y={1100} s={1} luz={0.7} t={t} grueso={3} />
            <Texto x={340} y={1360} size={36} color={C.yellow} op={aparece(t, T.grueso)}>
              1901
            </Texto>
            <Texto x={760} y={1360} size={36} color={C.grey} op={aparece(t, T.grueso)}>
              moderna
            </Texto>
          </g>
        ) : (
          <g>
            <Bombilla x={340} y={1100} s={1} luz={0.35} t={t} grueso={22} />
            <Emoji x={760} y={1100} s={200}>
              🕯️
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.mano)}>
          {t < T.grueso ? "fabricada a mano" : t < T.vela ? "filamento de carbono, mucho más grueso" : "hoy da la luz de una vela"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.grueso + 0.8} x={340} y={1060} tam={110} color={C.yellow} />
    </>
  );
};

// D. Encender y apagar castiga el filamento por los cambios bruscos de temperatura; trabajando suave, ha durado un siglo
export const Desgaste: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const parpadea = t < T.suave ? (Math.floor((t - T.encender) * 2.5) % 2 === 0 ? 1 : 0) : 0.5;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.encender, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Bombilla x={340} y={1100} s={1} luz={parpadea} t={t} grueso={14} />
        <Medidor x={620} y={1000} w={360} valor={t < T.suave ? 0.5 + 0.45 * parpadea : 0.55} color={t < T.suave ? C.red : C.yellow} etiqueta="temperatura" op={aparece(t, T.temperatura - 1)} />
        {t >= T.siglo && (
          <Texto x={800} y={1220} size={70} color={C.yellow}>
            +100 años
          </Texto>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.encender)}>
          {t < T.temperatura ? "encender y apagar la castiga" : t < T.suave ? "por los cambios de temperatura" : t < T.siglo ? "suave y sin interrupciones..." : "...ha durado más de un siglo"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.siglo} x={800} y={1210} r={220} color={C.yellow} />
    </>
  );
};

// E. ¿Y quién decidió? En 1924 los grandes fabricantes formaron el cártel Phoebus: bombillas de solo 1000 horas
export const Phoebus: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {[0, 1, 2, 3].map((i) => (
          <Emoji key={i} x={200 + i * 230} y={980} s={120} op={aparece(t, T.veinticuatro + i * 0.25)}>
            🏭
          </Emoji>
        ))}
        {t >= T.phoebus && (
          <Emoji x={540} y={1180} s={120}>
            🤝
          </Emoji>
        )}
        <Texto x={540} y={820} size={56} color={C.white} op={aparece(t, T.veinticuatro)}>
          1924
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.veinticuatro ? "¿y quién decidió?" : t < T.phoebus ? "los grandes fabricantes" : "el cártel Phoebus"}
        </Texto>
        <Tarjeta x={190} y={1390} w={700} h={100} op={aparece(t, T.horas - 0.6)}>
          <Texto x={540} y={1456} size={44} color={C.red}>
            💡 solo 1000 horas
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.horas} x={540} y={1440} color={C.red} />
    </>
  );
};

// F. Cierre: por eso esta bombilla nunca se funde (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
