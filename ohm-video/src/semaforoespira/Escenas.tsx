import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/semaforoespira/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Detector de espira inductiva bajo el asfalto.
export const T = {
  llegaste: 1.12, // llegaste
  cruces: 2.42, // cruces
  auto: 4.44, // auto
  final: 5.14, // final
  motos: 6.80, // motos
  asfalto: 8.78, // asfalto
  espira: 9.56, // espira
  rectangulo: 11.76, // rectángulo
  lineas: 12.94, // líneas
  corriente: 16.06, // corriente
  campo: 17.12, // campo
  detiene: 19.18, // detiene
  metal: 20.22, // metal
  nota: 22.50, // nota
  avisa: 23.04, // avisa
  motos2: 24.70, // motos
  menos: 26.00, // menos
  detecta: 29.78, // detecta
  conviene: 30.90, // conviene
  lineas2: 32.28, // líneas
  asi: 33.04, // Así
  fin: 34.70, // FIN
};

const VERDE = "#3DDC84";

const Semaforo: React.FC<{ readonly x: number; readonly y: number; readonly verde: number; readonly s?: number }> = ({ x, y, verde, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={60} width={20} height={300} fill="#5A6070" />
    <rect x={-50} y={-140} width={100} height={220} rx={20} fill="#2A2F3A" />
    <circle cx={0} cy={-90} r={30} fill={C.red} opacity={0.25 + 0.75 * (1 - verde)} filter={verde < 0.5 ? "url(#brillo)" : undefined} />
    <circle cx={0} cy={-20} r={30} fill={C.yellow} opacity={0.2} />
    <circle cx={0} cy={50} r={30} fill={VERDE} opacity={0.25 + 0.75 * verde} filter={verde > 0.5 ? "url(#brillo)" : undefined} />
  </g>
);

// Calle vista desde arriba con la espira (líneas cortadas)
const Calle: React.FC<{ readonly corte?: number; readonly t?: number; readonly pulso?: number; readonly campo?: number }> = ({ corte = 0, t = 0, pulso = 0, campo = 0 }) => (
  <g>
    <rect x={240} y={560} width={600} height={960} fill="#3A3F4C" />
    {[560, 740, 900, 1060, 1220, 1380].map((y0) => (
      <rect key={y0} x={530} y={y0} width={20} height={y0 === 560 ? 36 : 100} fill="#F2F2F2" opacity={0.6} />
    ))}
    <rect x={300} y={1080} width={200} height={300} fill="none" stroke="#1A1E26" strokeWidth={8} />
    <rect x={300} y={1080} width={200} height={300} fill="none" stroke="#C8A060" strokeWidth={10} opacity={corte} />
    {pulso > 0 ? <rect x={300} y={1080} width={200} height={300} fill="none" stroke={C.cyan} strokeWidth={10} strokeDasharray="40 260" strokeDashoffset={-t * 600} opacity={pulso} filter="url(#brillo)" /> : null}
    {campo > 0
      ? [0, 1, 2].map((k) => {
          const u = ((t * 0.8 + k / 3) % 1);
          return <rect key={k} x={300 - u * 60} y={1080 - u * 60} width={200 + u * 120} height={300 + u * 120} rx={20 + u * 40} fill="none" stroke={C.purpleLight} strokeWidth={4 * (1 - u)} opacity={campo * (1 - u)} />;
        })
      : null}
  </g>
);

const Auto: React.FC<{ readonly x: number; readonly y: number; readonly color?: string }> = ({ x, y, color = C.red }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-70} y={-120} width={140} height={240} rx={30} fill={color} />
    <rect x={-56} y={-80} width={112} height={60} rx={12} fill="#BFE8FF" opacity={0.8} />
    <rect x={-56} y={40} width={112} height={44} rx={12} fill="#BFE8FF" opacity={0.6} />
  </g>
);

const Moto: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-14} y={-80} width={28} height={160} rx={12} fill="#2A2F3A" />
    <rect x={-50} y={-50} width={100} height={12} rx={6} fill="#8A90A4" />
    <circle cx={0} cy={0} r={26} fill={C.purpleLight} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Calle />
    <Auto x={400} y={1230} />
    <Semaforo x={920} y={820} verde={0} />
    <Texto x={920} y={1280} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo sabe el semáforo que llegaste?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cruces], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.red} />
    </>
  );
};

// B. En muchos cruces, la luz cambia cuando llega un auto + bucle abierto (por qué las motos no lo activan)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const llega = interpolate(t, [T.cruces, T.auto + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cruces, T.asfalto], [1, 1.05])}>
        <Calle />
        <Auto x={400} y={1700 - 470 * llega} />
        <Semaforo x={920} y={820} verde={aparece(t, T.auto + 0.6)} />
        <BucleAbierto t={t} d={T.final} hasta={T.asfalto} texto="por qué las motos no lo activan: al final" />
      </Lienzo>
    </>
  );
};

// C. Bajo el asfalto hay una espira: cable en rectángulo, que se ve como líneas cortadas
export const Espira: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.asfalto, T.corriente], [1, 1.05])}>
        <Calle corte={aparece(t, T.espira)} />
        <Texto x={540} y={640} size={44} color="#C8A060" op={aparece(t, T.espira)}>
          una espira de cable
        </Texto>
        <Texto x={680} y={1240} size={34} color={C.white} op={aparece(t, T.lineas)} anchor="start">
          ← líneas cortadas
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.espira} x={500} y={1080} tam={80} color="#C8A060" />
    </>
  );
};

// D. Una corriente crea un campo magnético; el metal del auto lo altera; el circuito lo nota y avisa
export const Campo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const llega = interpolate(t, [T.detiene - 0.6, T.detiene + 0.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.corriente, T.motos2], [1, 1.04])}>
        <Calle corte={1} t={t} pulso={aparece(t, T.corriente)} campo={aparece(t, T.campo)} />
        <g opacity={llega}>
          <Auto x={400} y={1400 - 170 * llega} />
        </g>
        <Texto x={540} y={640} size={40} color={C.purpleLight} op={aparece(t, T.campo)}>
          campo magnético
        </Texto>
        <Texto x={540} y={710} size={36} color={C.white} op={aparece(t, T.metal)}>
          el metal del auto lo altera
        </Texto>
        <path d="M 500 1100 Q 700 960 900 980" stroke={VERDE} strokeWidth={6} strokeDasharray="14 10" fill="none" opacity={aparece(t, T.avisa)} />
        <Semaforo x={920} y={820} verde={aparece(t, T.avisa + 0.3)} />
      </Lienzo>
      <Onda t={t} d={T.nota} x={400} y={1230} r={220} color={C.purpleLight} />
    </>
  );
};

// E. Las motos tienen mucho menos metal; si no paran sobre el cable, no las detecta
export const Motos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.motos2, T.conviene], [1, 1.05])}>
        <Calle corte={1} t={t} pulso={1} />
        <Moto x={430} y={1420} />
        <Semaforo x={920} y={820} verde={0} />
        <Texto x={540} y={640} size={40} color={C.white} op={aparece(t, T.menos)}>
          mucho menos metal
        </Texto>
        <Cruz x={920} y={1180} s={60} op={aparece(t, T.detecta)} />
        <Texto x={920} y={1290} size={32} color={C.red} op={aparece(t, T.detecta)}>
          no la detecta
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Conviene parar encima de esas líneas
export const Consejo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.conviene, T.lineas2 + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.conviene, T.asi], [1, 1.05])}>
        <Calle corte={1} t={t} pulso={1} campo={sube > 0.9 ? 1 : 0} />
        <Moto x={430 - 30 * sube} y={1420 - 190 * sube} />
        <Semaforo x={920} y={820} verde={sube > 0.95 ? 1 : 0} />
        <Visto x={920} y={1180} s={60} op={sube > 0.95 ? 1 : 0} />
        <Texto x={540} y={640} size={40} color={VERDE} op={aparece(t, T.conviene)}>
          para justo encima de las líneas
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Cierre: así sabe el semáforo que llegaste (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
