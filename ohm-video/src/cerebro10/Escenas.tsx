import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cerebro10/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). El cerebro: ~2 % del peso corporal y ~20 % del gasto energético en reposo.
export const T = {
  cerebro: 1.54, // cerebro
  peliculas: 2.70, // películas
  superpoderes: 5.68, // superpoderes
  final: 7.02, // final
  mito: 10.22, // mito
  escaneres: 10.96, // escáneres
  ver: 16.06, // ver
  moverte: 17.02, // moverte
  hablar: 17.90, // hablar
  recordar: 18.50, // recordar
  pesa: 20.32, // pesa
  gasta: 22.64, // gasta
  desperdicio: 27.70, // desperdicio
  lesion: 29.32, // lesión
  dormido: 32.28, // dormido
  repasa: 34.16, // repasa
  suenos: 36.38, // sueños
  emociones: 38.52, // emociones
  no: 39.34, // No
  fin: 40.68, // FIN
};

const ROSA = "#E8A0B8";
const Z = {
  ver: { x: 190, y: 10, c: "#6AC8FF" },
  mover: { x: 10, y: -120, c: "#3DFFA6" },
  hablar: { x: -170, y: 30, c: C.yellow },
  recordar: { x: 20, y: 70, c: "#FF8AD8" },
  emocion: { x: -40, y: 110, c: "#FF6A6A" },
};

const Cerebro: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly zonas?: Record<string, number>; readonly todo?: number; readonly op?: number }> = ({ x, y, s = 1, zonas = {}, todo = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -260 30 Q -280 -120 -150 -170 Q -60 -230 40 -200 Q 170 -220 240 -120 Q 300 -20 250 80 Q 230 160 120 170 Q 40 200 -40 170 Q -170 190 -230 120 Q -270 90 -260 30 Z" fill={ROSA} />
    <path d="M -200 -60 Q -150 -110 -100 -70 Q -50 -120 0 -80 Q 60 -130 110 -80 Q 170 -110 200 -40 M -220 40 Q -160 0 -110 40 Q -60 -10 -10 40 Q 50 0 100 40 Q 160 10 220 50 M -160 120 Q -100 90 -50 120 Q 20 90 80 125" stroke="#C87A98" strokeWidth={10} fill="none" strokeLinecap="round" />
    {Object.entries(Z).map(([k, z]) => (
      <circle key={k} cx={z.x} cy={z.y} r={95} fill={z.c} opacity={Math.max(zonas[k] ?? 0, todo) * 0.55} filter="url(#brillo)" />
    ))}
    <path d="M 120 170 Q 150 230 130 290 L 90 290 Q 100 230 70 180 Z" fill="#D88AA8" />
  </g>
);

// Un 10 % encendido: una cuña del cerebro
const Diez: React.FC<{ readonly op: number }> = ({ op }) => <path d="M 540 1000 L 540 780 A 240 240 0 0 1 680 830 Z" fill={C.yellow} opacity={op * 0.7} filter="url(#brillo)" />;

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Cerebro x={540} y={1000} s={1.25} />
    <Diez op={1} />
    <Texto x={540} y={1330} size={56} color={C.yellow}>
      ¿10 %?
    </Texto>
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿solo usas el 10 % del cerebro?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.peliculas], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Películas y anuncios: si usaras el resto tendrías superpoderes + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sp = aparece(t, T.superpoderes);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.peliculas, T.mito], [1, 1.05])}>
        <rect x={250} y={620} width={580} height={820} rx={20} fill="#1A1430" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.peliculas)} />
        <Texto x={540} y={700} size={40} color={C.yellow} op={aparece(t, T.peliculas)}>
          EN CINES
        </Texto>
        <Cerebro x={540} y={1030} s={0.85} todo={sp} />
        <Texto x={540} y={1360} size={44} color={C.white} op={sp}>
          ¡SUPERPODERES!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.mito} texto="qué hace mientras duermes: al final" />
      </Lienzo>
      <Particulas t={t} d={T.superpoderes} x={540} y={1030} n={22} semilla="sp" velocidad={320} gravedad={0} vida={0.8} duracion={0.3} colores={[C.yellow, "#FFFFFF"]} />
    </>
  );
};

// C. Es un mito: los escáneres muestran que usas todo: ver, moverte, hablar, recordar
export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const zonas = { ver: aparece(t, T.ver), mover: aparece(t, T.moverte), hablar: aparece(t, T.hablar), recordar: aparece(t, T.recordar) };
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mito, T.pesa], [1, 1.05])}>
        <Tarjeta x={340} y={600} w={400} h={100} op={aparece(t, T.mito - 0.1)}>
          <Texto x={540} y={665} size={48} color={C.red}>
            MITO
          </Texto>
        </Tarjeta>
        <Cerebro x={540} y={1040} s={1.15} zonas={zonas} />
        <line x1={220} y1={760 + 560 * ((t * 0.6) % 1)} x2={860} y2={760 + 560 * ((t * 0.6) % 1)} stroke={C.cyan} strokeWidth={4} opacity={0.6 * aparece(t, T.escaneres)} />
        <Texto x={760} y={1280} size={30} color="#6AC8FF" op={zonas.ver}>
          ver
        </Texto>
        <Texto x={560} y={790} size={30} color="#3DFFA6" op={zonas.mover}>
          moverte
        </Texto>
        <Texto x={300} y={1260} size={30} color={C.yellow} op={zonas.hablar}>
          hablar
        </Texto>
        <Texto x={560} y={1360} size={30} color="#FF8AD8" op={zonas.recordar}>
          recordar
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.recordar} x={560} y={1120} tam={60} color="#FF8AD8" />
    </>
  );
};

// D. Pesa el 2 % del cuerpo, pero gasta el 20 % de la energía: un 90 % sin usar sería un desperdicio
export const Energia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pesa, T.lesion], [1, 1.05])}>
      <Cerebro x={540} y={760} s={0.6} />
      <Medidor x={230} y={1000} w={620} valor={0.02 * aparece(t, T.pesa)} color={ROSA} etiqueta="peso del cuerpo: 2 %" op={aparece(t, T.pesa - 0.1)} />
      <Medidor x={230} y={1140} w={620} valor={0.2 * aparece(t, T.gasta)} color={C.yellow} etiqueta="energía: 20 %" op={aparece(t, T.gasta - 0.1)} />
      <g opacity={aparece(t, T.desperdicio - 0.6)}>
        <Texto x={540} y={1340} size={38} color={C.white}>
          ¿90 % sin usar?
        </Texto>
        <Texto x={540} y={1410} size={36} color={C.red}>
          ¡un desperdicio enorme!
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. Una lesión en casi cualquier parte tiene efectos
export const Lesion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lesion, T.dormido], [1, 1.05])}>
        <Cerebro x={540} y={1020} s={1.1} />
        {[
          [400, 900],
          [700, 950],
          [520, 1110],
        ].map(([x, y], i) => (
          <Cruz key={i} x={x} y={y} s={36} op={aparece(t, T.lesion + i * 0.3)} />
        ))}
        <Texto x={540} y={1380} size={38} color={C.white} op={aparece(t, T.lesion + 0.4)}>
          cualquier zona importa
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.lesion} x={400} y={900} r={160} color={C.red} />
    </>
  );
};

// F. Dormido sigue trabajando: repasa y guarda lo aprendido; en los sueños se encienden vista y emociones
export const Dormido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const zonas = { recordar: aparece(t, T.repasa), ver: aparece(t, T.suenos), emocion: aparece(t, T.emociones) };
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dormido, T.no], [1, 1.06])}>
        <path d="M 800 640 A 70 70 0 1 0 870 740 A 55 55 0 1 1 800 640 Z" fill={C.yellow} opacity={aparece(t, T.dormido - 0.1)} />
        {[0, 1, 2].map((i) => (
          <Texto key={i} x={240 + i * 50} y={760 - i * 50 - 10 * Math.sin(t * 2 + i)} size={40 + i * 10} color={C.white} op={aparece(t, T.dormido)}>
            z
          </Texto>
        ))}
        <Cerebro x={540} y={1060} s={1.1} zonas={zonas} />
        <Texto x={540} y={1390} size={34} color="#FF8AD8" op={zonas.recordar}>
          repasa y guarda lo aprendido
        </Texto>
        <Texto x={540} y={1450} size={32} color="#6AC8FF" op={zonas.emocion}>
          sueños: vista y emociones
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.suenos} x={740} y={1070} tam={60} color="#6AC8FF" />
    </>
  );
};

// G. Cierre: no usas solo el 10 % (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.no, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
