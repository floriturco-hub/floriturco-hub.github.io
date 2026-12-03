import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/saturnoflota/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Saturno: densidad media ~0,69 g/cm³ (agua 1); diámetro ecuatorial ~9,4 veces el terrestre; ~96 % H.
// «Ring rain»: material de los anillos cae al planeta; podrían desaparecer en unos 100-300 millones de años (O'Donoghue, NASA, 2018).
export const T = {
  es: 2.54, // es
  ancho: 4.00, // ancho
  final: 6.95, // final
  denso: 10.76, // denso
  hidrogeno: 13.16, // hidrógeno
  ligeros: 15.56, // ligeros
  enorme: 17.16, // enorme
  litro: 20.47, // litro
  banera: 24.51, // bañera
  yp: 26.98, // ¿Y
  cayendo: 28.36, // cayendo
  hielo: 31.13, // hielo
  desaparecer: 33.82, // desaparecer
  eso: 34.87, // eso
  fin: 36.87, // FIN
};

const ESPACIO = "#0A0E1E";

// Saturno con anillos; `anillos` 0..1 opacidad de los anillos
const Saturno: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly anillos?: number; readonly t?: number }> = ({ x, y, r = 150, anillos = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-12)`}>
    <ellipse cx={0} cy={0} rx={r * 2.2} ry={r * 0.5} fill="none" stroke="#D8C08A" strokeWidth={r * 0.22} opacity={0.75 * anillos} />
    <circle cx={0} cy={0} r={r} fill="#E0C080" />
    {[-0.5, -0.15, 0.2, 0.5].map((f, i) => (
      <ellipse key={i} cx={0} cy={f * r} rx={r * Math.sqrt(1 - f * f) * 0.98} ry={r * 0.06} fill="#C8A060" opacity={0.6} />
    ))}
    <path d={`M ${-r * 2.2} 0 A ${r * 2.2} ${r * 0.5} 0 0 0 ${r * 2.2} 0`} fill="none" stroke="#D8C08A" strokeWidth={r * 0.22} opacity={0.75 * anillos} />
  </g>
);

const Banera: React.FC<{ readonly t: number; readonly children?: React.ReactNode }> = ({ t, children }) => (
  <g>
    <rect x={60} y={1080} width={960} height={70} fill="#4A8AC0" opacity={0.9} />
    <path d={`M 60 1080 Q 300 ${1070 + 6 * Math.sin(t * 2)} 540 1080 T 1020 1080`} stroke="#8AC0E8" strokeWidth={6} fill="none" />
    {children}
    <path d="M 40 1060 L 40 1260 Q 40 1340 120 1340 L 960 1340 Q 1040 1340 1040 1260 L 1040 1060" fill="none" stroke="#E8E8F0" strokeWidth={30} />
    <rect x={60} y={1150} width={960} height={175} fill="#4A8AC0" opacity={0.9} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
    <Banera t={t}>
      <Saturno x={540} y={1060 + 8 * Math.sin(t * 1.5)} r={120} t={t} />
    </Banera>
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿Saturno flotaría en el agua?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.es], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Casi 10 veces más ancho que la Tierra, y aun así flotaría + bucle abierto (qué les pasa a sus anillos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.es, T.denso], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        <Saturno x={480} y={1060} r={180} />
        <circle cx={880} cy={1060} r={19} fill="#3A7AC0" opacity={aparece(t, T.ancho - 0.4)} />
        <Texto x={880} y={1140} size={36} color={C.cyan} op={aparece(t, T.ancho - 0.4)}>
          Tierra
        </Texto>
        <Texto x={540} y={1400} size={60} color={C.yellow} op={aparece(t, T.ancho)}>
          ×9,4
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.denso} texto="qué les pasa a sus anillos: al final" />
      </Lienzo>
      <Destello t={t} d={T.ancho} x={880} y={1060} tam={80} color={C.cyan} />
    </>
  );
};

// C. Único planeta menos denso que el agua: hidrógeno y helio, los elementos más ligeros
export const Denso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.denso, T.enorme], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        {t < T.hidrogeno ? (
          <g>
            <Medidor x={240} y={960} w={600} valor={1 / 1.5} color={C.cyan} etiqueta="agua: 1" op={aparece(t, T.denso - 0.6)} />
            <Medidor x={240} y={1140} w={600} valor={0.69 / 1.5} color={C.orange} etiqueta="Saturno: 0,69" op={aparece(t, T.denso)} />
          </g>
        ) : (
          <g>
            {["H", "He"].map((e, i) => (
              <g key={e} opacity={aparece(t, T.hidrogeno + i * 0.6)}>
                <circle cx={360 + i * 360} cy={1060} r={130} fill="#2A3A6A" stroke={C.cyan} strokeWidth={6} />
                <Texto x={360 + i * 360} y={1080} size={100} color={C.white}>
                  {e}
                </Texto>
              </g>
            ))}
            <Emoji x={540} y={1330} s={90} op={aparece(t, T.ligeros)}>
              🪶
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.denso)}>
          {t < T.hidrogeno ? "menos denso que el agua" : t < T.ligeros ? "hidrógeno y helio" : "los elementos más ligeros"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.hidrogeno} x={540} y={1060} r={300} color={C.cyan} />
    </>
  );
};

// D. Enorme, pero el gas está tan poco apretado que un litro de Saturno pesa menos que uno de agua: en una bañera gigante, flotaría
export const Litro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const inc = t >= T.litro + 1.2 ? 1 : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.enorme, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        {t < T.banera ? (
          <g>
            {t < T.litro ? (
              <g>
                <Saturno x={540} y={1060} r={170} />
                {Array.from({ length: 24 }, (_, i) => (
                  <circle key={i} cx={540 + ((i * 53) % 260) - 130} cy={1060 + ((i * 71) % 200) - 100} r={6} fill="#FFFFFF" opacity={aparece(t, T.enorme + 1) * 0.7} />
                ))}
              </g>
            ) : (
              <g>
                <line x1={240} y1={900} x2={840} y2={900} stroke={C.grey} strokeWidth={8} transform={`rotate(${inc * -10} 540 900)`} />
                <path d="M 540 900 L 500 1000 L 580 1000 Z" fill={C.grey} />
                <g transform={`rotate(${inc * -10} 540 900)`}>
                  <rect x={260} y={760} width={120} height={140} rx={10} fill="#E0C080" />
                  <Texto x={320} y={840} size={30} color="#5A3A1A">
                    1 L
                  </Texto>
                  <rect x={700} y={760} width={120} height={140} rx={10} fill="#4A8AC0" />
                  <Texto x={760} y={840} size={30} color={C.white}>
                    1 L
                  </Texto>
                </g>
              </g>
            )}
          </g>
        ) : (
          <Banera t={t}>
            <Saturno x={540} y={interpolate(t, [T.banera, T.banera + 1.5], [800, 1060], clamp) + 8 * Math.sin(t * 1.5)} r={120} />
          </Banera>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.enorme)}>
          {t < T.litro ? "enorme, pero muy poco apretado" : t < T.banera ? "un litro de Saturno pesa menos" : "en una bañera gigante, flotaría"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.banera + 1.5} x={540} y={1080} tam={140} color={C.cyan} />
    </>
  );
};

// E. ¿Y los anillos? Caen poco a poco sobre el planeta como lluvia de hielo: en cientos de millones de años podrían desaparecer
export const Anillos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        <Saturno x={540} y={1060} r={170} anillos={1 - 0.8 * interpolate(t, [T.desaparecer - 0.5, T.eso], [0, 1], clamp)} />
        {t >= T.cayendo &&
          Array.from({ length: 14 }, (_, i) => {
            const k = ((t - T.cayendo) * 0.9 + i * 0.07) % 1;
            const sx = 540 + (i % 2 ? 1 : -1) * (320 - 220 * k);
            const sy = 1060 - 40 + 30 * k + (i % 3) * 10;
            return <circle key={i} cx={sx} cy={sy} r={6} fill="#E8F4FF" opacity={0.9} />;
          })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.cayendo ? "¿y los anillos?" : t < T.hielo ? "están cayendo sobre el planeta" : t < T.desaparecer ? "como una lluvia de hielo" : "podrían desaparecer"}
        </Texto>
        <Tarjeta x={190} y={1390} w={700} h={100} op={aparece(t, T.desaparecer - 1)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            ⏳ cientos de millones de años
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.hielo} x={540} y={1040} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso Saturno flotaría en el agua (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
