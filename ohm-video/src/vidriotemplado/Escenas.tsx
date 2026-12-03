import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vidriotemplado/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Vidrio templado: se calienta a ~620-650 °C y se enfría con chorros de aire; superficie en compresión,
// núcleo en tracción; ~4-5 veces más resistente que el recocido. Al romperse, la energía almacenada lo fragmenta en «dados».
// Parabrisas: vidrio laminado (dos láminas con PVB en medio).
export const T = {
  ventana: 2.07, // ventana
  cuchillas: 4.07, // cuchillas
  miles: 5.31, // miles
  final: 6.91, // final
  templado: 10.54, // templado
  seiscientos: 12.51, // seiscientos
  golpe: 14.33, // golpe
  superficie: 15.20, // superficie
  centro: 17.31, // centro
  aprieta: 19.20, // aprieta
  comprimido: 21.16, // comprimido
  cinco: 23.05, // cinco
  energia: 25.89, // energía
  trocitos: 29.64, // trocitos
  yp: 31.64, // ¿Y
  laminado: 33.34, // laminado
  plastico: 35.05, // plástico
  pieza: 36.87, // pieza
  eso: 38.62, // eso
  fin: 40.07, // FIN
};

const FONDO = "#1C2230";
const VIDRIO = "#9AD0E8";

// Vidrio roto en cubitos dentro del rectángulo; `cae` 0..1 los hace caer
const Cubitos: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly cae?: number }> = ({ x, y, w, h, cae = 0 }) => {
  const n = 12;
  const m = Math.round((n * h) / w);
  return (
    <g>
      {Array.from({ length: n * m }, (_, i) => {
        const cx = x + (i % n) * (w / n);
        const cy = y + Math.floor(i / n) * (h / m);
        const d = cae * (200 + ((i * 37) % 300));
        return <rect key={i} x={cx + 2 + cae * (((i * 13) % 40) - 20)} y={cy + 2 + d} width={w / n - 4} height={h / m - 4} fill={VIDRIO} opacity={0.75 * (1 - cae * 0.4)} transform={`rotate(${cae * ((i * 23) % 60)} ${cx} ${cy + d})`} />;
      })}
    </g>
  );
};

// Ventana de auto (marco + vidrio)
const Ventana: React.FC<{ readonly t: number; readonly rota?: number }> = ({ rota = 0 }) => (
  <g>
    <path d="M 160 1260 L 220 880 Q 240 840 300 840 L 880 840 L 920 1260 Z" fill="#3A3A44" />
    {rota < 0.01 ? (
      <path d="M 200 1240 L 250 900 Q 260 870 300 870 L 860 870 L 890 1240 Z" fill={VIDRIO} opacity={0.6} />
    ) : (
      <Cubitos x={220} y={880} w={660} h={360} cae={rota} />
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Ventana t={t} rota={0.15 + 0.05 * Math.sin(t * 2)} />
    <Texto x={540} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se rompe en cubitos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ventana], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. La ventana lateral de un auto no se rompe en cuchillas, sino en miles de cubitos + bucle abierto (por qué el parabrisas no)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rompe = T.miles - 0.3;
  const dx = sacudida(t, rompe, 16, 0.4).dx;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ventana, T.templado], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform={`translate(${dx} 0)`}>
          <Ventana t={t} rota={interpolate(t, [rompe, rompe + 1.2], [0, 1], clamp) * (t >= rompe ? 1 : 0) + (t >= rompe ? 0.02 : 0)} />
        </g>
        {t >= T.cuchillas - 0.3 && t < rompe && (
          <g>
            <path d="M 400 1000 L 470 1180 L 430 1180 Z M 640 950 L 700 1150 L 650 1120 Z" fill={VIDRIO} stroke={C.red} strokeWidth={4} />
            <path d="M 360 960 L 740 1200 M 740 960 L 360 1200" stroke={C.red} strokeWidth={14} strokeLinecap="round" />
          </g>
        )}
        <BucleAbierto t={t} d={T.final} hasta={T.templado} texto="por qué el parabrisas no: al final" />
      </Lienzo>
      <Particulas t={t} d={rompe} x={540} y={1060} color={C.cyan} />
    </>
  );
};

// C. Vidrio templado: se calienta a más de 600 °C y se enfría de golpe; la superficie se endurece primero
export const Templado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const calor = interpolate(t, [T.seiscientos - 0.6, T.seiscientos + 0.6, T.golpe, T.golpe + 0.6], [0, 1, 1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.templado, T.centro], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={240} y={980} width={600} height={160} rx={8} fill={`rgb(${154 + 101 * calor},${208 - 80 * calor},${232 - 180 * calor})`} opacity={0.85} />
        {t >= T.superficie && <rect x={240} y={980} width={600} height={160} rx={8} fill="none" stroke={C.white} strokeWidth={14} />}
        {t >= T.golpe &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const k = ((t - T.golpe) * 1.4 + i / 6) % 1;
            return (
              <g key={i}>
                <line x1={280 + i * 100} y1={860 + 80 * k} x2={280 + i * 100} y2={900 + 80 * k} stroke={C.cyan} strokeWidth={6} opacity={1 - k} />
                <line x1={280 + i * 100} y1={1220 - 80 * k} x2={280 + i * 100} y2={1260 - 80 * k} stroke={C.cyan} strokeWidth={6} opacity={1 - k} />
              </g>
            );
          })}
        <Texto x={540} y={1340} size={60} color={C.orange} op={aparece(t, T.seiscientos) * (t < T.golpe ? 1 : 0.3)}>
          +600 °C
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.templado)}>
          {t < T.seiscientos ? "ese vidrio es templado" : t < T.golpe ? "se calienta a más de 600 grados" : t < T.superficie ? "y se enfría de golpe" : "la superficie se endurece primero"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.golpe} x={540} y={1060} r={320} color={C.cyan} />
    </>
  );
};

// D. El centro se enfría, se encoge y la aprieta: comprimido por fuera, hasta cinco veces más resistente
export const Compresion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.centro, T.energia], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.cinco ? (
          <g>
            <rect x={200} y={960} width={680} height={200} rx={8} fill={VIDRIO} opacity={0.6} />
            <rect x={200} y={1030} width={680} height={60} fill="#E8F4FF" opacity={0.4 + 0.3 * aparece(t, T.centro)} />
            {t >= T.aprieta &&
              [0, 1, 2, 3, 4, 5].map((i) => (
                <g key={i}>
                  <path d={`M ${260 + i * 110} 900 L ${260 + i * 110} 950 M ${245 + i * 110} 935 L ${260 + i * 110} 952 L ${275 + i * 110} 935`} stroke={C.red} strokeWidth={6} fill="none" />
                  <path d={`M ${260 + i * 110} 1220 L ${260 + i * 110} 1170 M ${245 + i * 110} 1185 L ${260 + i * 110} 1168 L ${275 + i * 110} 1185`} stroke={C.red} strokeWidth={6} fill="none" />
                </g>
              ))}
          </g>
        ) : (
          <g>
            <Medidor x={240} y={960} w={600} valor={0.2} color={C.grey} etiqueta="vidrio normal" op={aparece(t, T.cinco - 0.4)} />
            <Medidor x={240} y={1140} w={600} valor={interpolate(t, [T.cinco, T.cinco + 1], [0.2, 1], clamp)} color={C.cyan} etiqueta="templado: ×5" op={aparece(t, T.cinco)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.centro)}>
          {t < T.aprieta ? "el centro se enfría y se encoge" : t < T.comprimido ? "y aprieta la superficie" : t < T.cinco ? "queda comprimido por fuera" : "hasta cinco veces más resistente"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cinco + 1} x={840} y={1160} tam={120} color={C.cyan} />
    </>
  );
};

// E. Guarda mucha energía: al romperse, lo parte entero en trocitos sin filo. ¿Y el parabrisas? Laminado: dos capas con plástico en medio
export const Laminado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rompe = T.energia + 1.6;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.energia, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.yp ? (
          t < rompe ? (
            <rect x={240} y={900} width={600} height={360} fill={VIDRIO} opacity={0.6 + 0.2 * Math.sin(t * 12)} stroke={C.yellow} strokeWidth={6} />
          ) : (
            <Cubitos x={240} y={900} w={600} h={360} cae={interpolate(t, [T.trocitos, T.yp], [0, 0.6], clamp)} />
          )
        ) : (
          <g>
            <rect x={200} y={940} width={680} height={40} fill={VIDRIO} opacity={0.8} />
            <rect x={200} y={980} width={680} height={24} fill="#E8D890" opacity={aparece(t, T.plastico - 0.3)} />
            <rect x={200} y={1004} width={680} height={40} fill={VIDRIO} opacity={0.8} />
            {t >= T.pieza && <path d="M 540 940 L 500 990 L 580 1000 L 520 1044 M 540 940 L 620 1044" stroke="#FFFFFF" strokeWidth={4} fill="none" />}
            <Texto x={540} y={1160} size={40} color={C.white} op={aparece(t, T.plastico)}>
              vidrio · plástico · vidrio
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.energia)}>
          {t < rompe ? "pero guarda mucha energía" : t < T.yp ? "estalla en trocitos sin filo" : t < T.laminado ? "¿y el parabrisas?" : t < T.pieza ? "vidrio laminado: dos capas" : "aunque se raje, sigue entero"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.pieza)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            🚗 no te cae encima
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={rompe} x={540} y={1080} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso se rompe en cubitos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
