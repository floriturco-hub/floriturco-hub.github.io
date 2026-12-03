import { interpolate } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/riohierve/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Shanay-Timpishka (Amazonía peruana): tramos de más de 90 °C, calor geotérmico sin volcán
// cercano; Andrés Ruzo lo estudió desde 2011.
export const T = {
  selva: 2.54, // selva
  cocina: 4.95, // cocina
  final: 7.13, // final
  llama: 9.46, // llama
  noventa: 13.02, // noventa
  leyenda: 16.33, // leyenda
  ruzo: 19.05, // Ruzo
  ranas: 21.38, // Ranas
  raro: 25.53, // raro
  volcan: 26.84, // volcán
  yp: 29.16, // ¿Y
  lluvia: 30.55, // lluvia
  calienta: 33.45, // calienta
  subir: 35.93, // subir
  eso: 37.60, // eso
  fin: 39.05, // FIN
};

const SELVA = "#1E4A2A";
const AGUA = "#4AA8B8";

// Vapor: columnas de bolitas blancas que suben y se desvanecen
const Vapor: React.FC<{ readonly t: number; readonly x0: number; readonly y: number; readonly ancho: number; readonly op?: number }> = ({ t, x0, y, ancho, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 14 }, (_, i) => {
      const f = (t * 0.5 + i * 0.137) % 1;
      return <circle key={i} cx={x0 + ((i * 97) % ancho) + 20 * Math.sin(t * 2 + i)} cy={y - f * 260} r={18 + f * 30} fill="#FFFFFF" opacity={0.35 * (1 - f)} />;
    })}
  </g>
);

// Río de la selva visto de lado, con orillas de árboles y vapor
const Rio: React.FC<{ readonly t: number; readonly calor?: number }> = ({ t, calor = 1 }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={SELVA} />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i}>
        <rect x={-30 + i * 135} y={700} width={22} height={260} fill="#3A2A1A" />
        <circle cx={-19 + i * 135} cy={700} r={80 + (i % 3) * 14} fill={["#2E6A3A", "#3A7A40", "#28603A"][i % 3]} />
      </g>
    ))}
    <path d={`M -60 980 Q 300 ${960 + 10 * Math.sin(t * 2)} 540 990 T 1140 975 L 1140 1300 L -60 1300 Z`} fill={AGUA} />
    <rect x={-60} y={1300} width={1200} height={220} fill="#2A3A1A" />
    {Array.from({ length: 8 }, (_, i) => {
      const f = (t * 1.3 + i * 0.21) % 1;
      return <circle key={i} cx={80 + i * 130} cy={1150 - f * 140} r={8 + 6 * f} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={calor * (1 - f)} />;
    })}
    <Vapor t={t} x0={20} y={1000} ancho={1040} op={calor} />
  </>
);

// Termómetro vertical con relleno 0..1
const Termometro: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly op?: number }> = ({ x, y, v, op = 1 }) => (
  <g opacity={op}>
    <rect x={x - 26} y={y - 300} width={52} height={320} rx={26} fill="#1A1A2A" stroke={C.white} strokeWidth={4} />
    <rect x={x - 14} y={y + 10 - 290 * v} width={28} height={290 * v} rx={14} fill={C.red} />
    <circle cx={x} cy={y + 40} r={46} fill={C.red} stroke={C.white} strokeWidth={4} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Rio t={t} />
    <Termometro x={900} y={900} v={0.85 + 0.05 * Math.sin(t * 3)} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un río que hierve de verdad?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.selva], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En la selva del Perú, un río que cocina a los animales + bucle abierto (de dónde sale el calor)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.selva, T.llama], [1, 1.05])}>
      <Rio t={t} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.selva)}>
        selva del Perú
      </Texto>
      <Tarjeta x={240} y={1340} w={600} h={100} op={aparece(t, T.cocina)}>
        <Texto x={540} y={1406} size={42} color={C.orange}>
          cocina lo que cae
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.llama} texto="de dónde sale el calor: al final" />
    </Lienzo>
  );
};

// C. Shanay-Timpishka: más de 90 grados; se creía leyenda hasta que Andrés Ruzo lo midió; animales cocidos
export const Medida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.llama, T.raro], [1, 1.05])}>
        <Rio t={t} />
        <Texto x={540} y={650} size={48} color={C.white} op={aparece(t, T.llama)}>
          Shanay-Timpishka
        </Texto>
        <Termometro x={860} y={1000} v={interpolate(t, [T.noventa - 0.6, T.noventa + 0.6], [0.3, 0.92], clamp)} op={aparece(t, T.noventa - 0.5)} />
        <Cifra x={360} y={900} texto="+90 °C" op={aparece(t, T.noventa)} color={C.red} />
        <Tarjeta x={140} y={1100} w={480} h={100} op={aparece(t, T.ruzo) * (1 - aparece(t, T.ranas))}>
          <Texto x={380} y={1166} size={38} color={C.yellow}>
            {"medido en 2011"}
          </Texto>
        </Tarjeta>
        <Texto x={360} y={1100} size={40} color={C.white} op={aparece(t, T.leyenda) * (1 - aparece(t, T.ruzo))}>
          ¿una leyenda?
        </Texto>
        <g opacity={aparece(t, T.ranas)}>
          <ellipse cx={300} cy={1120 + 6 * Math.sin(t * 5)} rx={44} ry={28} fill="#6AA84A" />
          <circle cx={282} cy={1096} r={10} fill="#FFFFFF" />
          <circle cx={318} cy={1096} r={10} fill="#FFFFFF" />
          <Texto x={300} y={1210} size={36} color={C.orange}>
            cocidos
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.noventa} x={360} y={880} tam={110} color={C.red} />
    </>
  );
};

// D. Lo raro: ningún volcán activo en cientos de kilómetros
export const SinVolcan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.raro, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#16301E" />
      <circle cx={540} cy={1040} r={330} fill="none" stroke={C.white} strokeWidth={3} strokeDasharray="14 12" opacity={aparece(t, T.raro)} />
      <circle cx={540} cy={1040} r={22} fill={AGUA} stroke={C.white} strokeWidth={4} />
      <Texto x={540} y={1110} size={34} color={C.white}>
        río
      </Texto>
      <g opacity={aparece(t, T.volcan)}>
        <path d="M 900 1420 L 980 1290 L 1060 1420 Z" fill="#6A4A3A" />
        <path d="M 966 1312 Q 980 1270 994 1312" fill={C.orange} />
        <Flecha x1={600} y1={1100} x2={930} y2={1350} color={C.grey} grosor={5} brillo={false} />
        <Cruz x={540} y={820} s={70} />
      </g>
      <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.raro)}>
        ningún volcán cerca
      </Texto>
    </Lienzo>
  );
};

// E. ¿Y el calor? La lluvia baja por grietas, se calienta abajo con el calor de la Tierra y vuelve a subir casi hirviendo
export const Ciclo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.lluvia, T.calienta], [0, 1], clamp);
  const sube = interpolate(t, [T.subir - 0.4, T.subir + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={170} fill="#6A8AA8" />
        <rect x={-60} y={730} width={1200} height={790} fill="#5A4030" />
        <rect x={-60} y={1300} width={1200} height={220} fill="#A8381A" opacity={0.3 + 0.7 * aparece(t, T.calienta)} />
        <rect x={420} y={712} width={240} height={26} rx={10} fill={AGUA} />
        <path d="M 200 740 L 240 900 L 210 1050 L 260 1250 L 300 1320" stroke="#2A1A10" strokeWidth={12} fill="none" />
        <path d="M 840 1320 L 800 1150 L 760 1000 L 700 860 L 620 740" stroke="#2A1A10" strokeWidth={12} fill="none" />
        <g opacity={aparece(t, T.lluvia)}>
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1={100 + i * 90} y1={580 + ((t * 300 + i * 40) % 120)} x2={92 + i * 90} y2={606 + ((t * 300 + i * 40) % 120)} stroke="#CFE8FF" strokeWidth={4} />
          ))}
        </g>
        <circle cx={interpolate(baja, [0, 1], [200, 300])} cy={interpolate(baja, [0, 1], [760, 1310])} r={18} fill="#7FD0FF" opacity={aparece(t, T.lluvia) * (1 - sube)} />
        <circle cx={interpolate(sube, [0, 1], [840, 630])} cy={interpolate(sube, [0, 1], [1310, 740])} r={20} fill={C.red} opacity={sube > 0 ? 1 : 0} />
        <Texto x={540} y={1440} size={40} color={C.yellow} op={aparece(t, T.calienta)}>
          calor interno de la Tierra
        </Texto>
        <Texto x={540} y={790} size={36} color={C.white} op={aparece(t, T.yp)}>
          ¿y el calor?
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.subir + 1} x={540} y={720} n={22} color="#FFFFFF" />
    </>
  );
};

// F. Cierre: por eso este río hierve (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
