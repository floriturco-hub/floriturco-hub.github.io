import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/einsteinreprobo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Einstein dominaba cálculo diferencial e integral antes de los 15. En 1895, con 16 años, hizo
// el examen de ingreso al Politécnico de Zúrich: notas excelentes en matemáticas y física, insuficientes en francés y otras.
// En Aarau la escala era 6 = mejor. En 1935, ante un artículo de Ripley's, respondió: «nunca reprobé en matemáticas».
export const T = {
  seguro: 2.18, // Seguro
  final: 6.11, // final
  falso: 9.02, // falso
  quince: 10.54, // quince
  calculo: 12.00, // cálculo
  origenes: 16.00, // orígenes
  dieciseis: 17.09, // dieciséis
  zurich: 21.45, // Zúrich
  excelentes: 22.98, // excelentes
  frances: 26.55, // francés
  seis: 29.24, // seis
  alemania: 32.58, // Alemania
  yp: 33.31, // ¿Y
  revista: 34.76, // revista
  nunca: 36.87, // nunca
  eso: 39.13, // eso
  fin: 41.67, // FIN
};

const FONDO = "#1E2A3A";

// Einstein estilizado: pelo blanco alborotado y bigote
const Genio: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 9 }, (_, i) => {
      const a = Math.PI + (i / 8) * Math.PI;
      return <circle key={i} cx={150 * Math.cos(a)} cy={-30 + 130 * Math.sin(a) + 6 * Math.sin(t * 3 + i)} r={60} fill="#F0F0F0" />;
    })}
    <circle cx={0} cy={0} r={120} fill="#F0C8A0" />
    <circle cx={-42} cy={-20} r={12} fill="#1A1A1A" />
    <circle cx={42} cy={-20} r={12} fill="#1A1A1A" />
    <path d="M -60 50 Q 0 20 60 50 Q 0 80 -60 50 Z" fill="#E0E0E0" />
    <rect x={-90} y={120} width={180} height={140} rx={30} fill="#5A4A3A" />
  </g>
);

// Hoja de examen con notas
const Hoja: React.FC<{ readonly x: number; readonly y: number; readonly filas: readonly [string, string, string][]; readonly op?: number }> = ({ x, y, filas, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={560} height={90 + filas.length * 90} rx={12} fill="#F0ECE0" />
    {filas.map(([m, n, col], i) => (
      <g key={m}>
        <Texto x={200} y={110 + i * 90} size={40} color="#2A2A3A">
          {m}
        </Texto>
        <Texto x={460} y={110 + i * 90} size={52} color={col}>
          {n}
        </Texto>
      </g>
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Genio x={540} y={1060} s={1.3} t={t} />
    <Texto x={540} y={1440} size={56} color={C.red} op={q}>
      ¿matemáticas: 0?
    </Texto>
  </>
);

// A. Gancho: ¿Einstein reprobó matemáticas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.seguro], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Has oído que era malo en matemáticas + bucle abierto (qué respondió él)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.seguro, T.falso], [1, 1.05])}>
      <Inicio t={t} q={1} />
      <BucleAbierto t={t} d={T.final} hasta={T.falso} texto="qué respondió Einstein: al final" />
    </Lienzo>
  );
};

// C. Es falso: antes de los 15 ya dominaba el cálculo, de nivel universitario
export const Calculo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.falso, T.origenes], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1E3A2A" />
        <rect x={100} y={760} width={880} height={520} rx={10} fill="#2A4A3A" stroke="#8A6A4A" strokeWidth={20} />
        <Texto x={540} y={960} size={64} color="#F0F0E8" op={aparece(t, T.calculo - 0.4)}>
          ∫ f(x) dx = F(x) + C
        </Texto>
        <Texto x={540} y={1120} size={52} color="#F0F0E8" op={aparece(t, T.calculo)}>
          d/dx (x²) = 2x
        </Texto>
        <Tarjeta x={290} y={630} w={500} h={100} op={aparece(t, T.falso)}>
          <Texto x={540} y={696} size={52} color={C.red}>
            ¡FALSO!
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1400} size={44} color={C.yellow} op={aparece(t, T.quince)}>
          antes de los 15 años
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.falso} x={540} y={680} tam={120} color={C.red} />
    </>
  );
};

// D. Dos orígenes: el examen de Zúrich a los 16 (bien en matemáticas, mal en francés) y la escala suiza (6 = mejor)
export const Origenes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const suiza = t >= T.seis - 0.8;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.origenes, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {!suiza ? (
          <g>
            <Hoja
              x={260}
              y={820}
              op={aparece(t, T.zurich - 0.6)}
              filas={[
                ["Matemáticas", "✓", C.cyan],
                ["Física", "✓", C.cyan],
                ["Francés", "✗", C.red],
              ]}
            />
            <Texto x={540} y={1420} size={38} color={C.grey} op={aparece(t, T.dieciseis)}>
              16 años, 2 menos de lo normal
            </Texto>
          </g>
        ) : (
          <g>
            <Hoja
              x={260}
              y={800}
              filas={[
                ["Suiza: mejor", "6", C.cyan],
                ["Suiza: peor", "1", C.red],
              ]}
            />
            <Texto x={540} y={1260} size={44} color={C.orange} op={aparece(t, T.alemania - 0.4)}>
              en Alemania, al revés
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.origenes)}>
          {t < T.dieciseis ? "el mito tiene dos orígenes" : !suiza ? "examen de ingreso en Zúrich" : "la escala de notas suiza"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.excelentes} x={720} y={910} tam={100} color={C.cyan} />
    </>
  );
};

// E. ¿Y qué dijo él? Cuando una revista publicó el mito, respondió que nunca había reprobado matemáticas
export const Respuesta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.revista)} transform="translate(620 820)">
          <rect x={0} y={0} width={340} height={440} rx={8} fill="#F0ECE0" />
          <rect x={20} y={20} width={300} height={80} fill={C.red} />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={30} y={140 + i * 44} width={280 - (i % 2) * 60} height={12} fill="#B8B0A0" />
          ))}
          <Cruz x={170} y={260} s={60} op={aparece(t, T.nunca)} />
        </g>
        <Genio x={330} y={1060} s={0.9} t={t} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.revista ? "¿y qué dijo él?" : "«nunca reprobé matemáticas»"}
        </Texto>
        <Visto x={330} y={1380} s={50} op={aparece(t, T.nunca)} />
      </Lienzo>
      <Onda t={t} d={T.nunca} x={330} y={1060} r={260} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso Einstein no reprobó matemáticas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
