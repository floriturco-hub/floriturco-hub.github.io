import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/fotosluna/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Exposición corta en las fotos del programa Apolo.
export const T = {
  estrellas: 0.58, // estrellas
  fotos: 1.82, // fotos
  negro: 4.22, // negro
  final: 5.80, // final
  celular: 6.92, // celular
  montaje: 9.88, // montaje
  sencilla: 11.80, // sencilla
  dia: 13.46, // día
  trajes: 14.64, // trajes
  sol: 16.04, // sol
  aire: 17.34, // aire
  quemadas: 19.26, // quemadas
  exposicion: 21.18, // exposición
  fraccion: 22.78, // fracción
  debil: 25.16, // débil
  grabada: 27.32, // grabada
  estacion: 29.70, // Estación
  prueba2: 31.10, // prueba
  noche: 32.00, // noche
  iluminada: 33.72, // iluminada
  negro2: 35.56, // negro
  eso: 36.46, // eso
  fin: 37.62, // FIN
};

// Foto lunar: suelo gris iluminado, astronauta, cielo negro; estrellas = 0..1
const FotoLuna: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly estrellas?: number; readonly brillo?: number }> = ({ x, y, s = 1, estrellas = 0, brillo = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-380} y={-300} width={760} height={600} fill="#000000" stroke="#E9EEF5" strokeWidth={10} />
    {new Array(40).fill(0).map((_, i) => (
      <circle key={i} cx={-360 + random(`fs${i}`) * 720} cy={-280 + random(`ft${i}`) * 330} r={2 + random(`fu${i}`) * 3} fill="#FFFFFF" opacity={estrellas} />
    ))}
    <path d="M -375 80 Q -100 40 100 70 Q 260 90 375 60 L 375 295 L -375 295 Z" fill={brillo > 0.5 ? "#E8E6DE" : "#B8B6AE"} />
    <ellipse cx={-180} cy={170} rx={60} ry={14} fill="#8A887E" />
    <ellipse cx={200} cy={220} rx={40} ry={10} fill="#8A887E" />
    <Persona x={60} y={150} s={0.9} color="#F8F8F2" />
    <circle cx={60} cy={20} r={26} fill="#C8A040" opacity={0.8} />
  </g>
);

const Celular: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-280} width={300} height={560} rx={36} fill="#1A1E2A" stroke="#5A6070" strokeWidth={8} />
    <rect x={-130} y={-240} width={260} height={480} rx={16} fill="#000000" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={-110 + i * 60} y={-20 - (i % 2) * 60} width={40} height={240 + (i % 2) * 60} fill="#2A2F3A" />
        <circle cx={-90 + i * 60} cy={-40 - (i % 2) * 60} r={10} fill={C.yellow} filter="url(#brillo)" opacity={0.8 + 0.2 * Math.sin(t * 3 + i)} />
      </g>
    ))}
    <circle cx={0} cy={250} r={20} fill="none" stroke="#5A6070" strokeWidth={4} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <FotoLuna x={540} y={1040 + 4 * Math.sin(t * 2)} s={1.15} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no hay estrellas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.fotos], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFFFFF" />
    </>
  );
};

// B. En las fotos de la Luna el cielo sale negro y vacío + bucle abierto (la prueba con tu celular)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fotos, T.montaje], [1, 1.05])}>
        <FotoLuna x={540} y={1040} s={1.1} />
        <Texto x={540} y={760} size={40} color={C.white} op={aparece(t, T.negro)}>
          cielo negro y vacío
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.montaje} texto="la prueba con tu celular: al final" />
      </Lienzo>
    </>
  );
};

// C. Hay quien dice que es un montaje; la explicación es más sencilla
export const Montaje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.montaje, T.dia], [1, 1.05])}>
        <FotoLuna x={540} y={1040} s={1} />
        <g opacity={aparece(t, T.montaje) * (1 - aparece(t, T.sencilla))} transform="rotate(-12 540 1000)">
          <rect x={300} y={940} width={480} height={120} rx={16} fill="none" stroke={C.red} strokeWidth={10} />
          <text x={540} y={1022} textAnchor="middle" fontSize={56} fontWeight={800} fill={C.red} fontFamily="sans-serif">
            ¿MONTAJE?
          </text>
        </g>
        <Texto x={540} y={1440} size={40} color={C.cyan} op={aparece(t, T.sencilla)}>
          la explicación es más sencilla
        </Texto>
      </Lienzo>
    </>
  );
};

// D. De día, el suelo y los trajes brillan con el sol, sin aire que lo suavice
export const Brillo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dia, T.quemadas], [1, 1.05])}>
        <FotoLuna x={540} y={1060} s={1} brillo={aparece(t, T.trajes)} />
        <circle cx={880} cy={700} r={80} fill={C.yellow} filter="url(#brillo)" opacity={aparece(t, T.sol)} />
        <Texto x={420} y={700} size={36} color={C.white} op={aparece(t, T.trajes)}>
          suelo y trajes: ¡brillan!
        </Texto>
        <Texto x={540} y={1440} size={34} color={C.grey} op={aparece(t, T.aire)}>
          sin nubes ni aire
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Exposición muy corta para no quemar la foto: la luz débil de las estrellas no queda grabada
export const Exposicion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const obt = Math.max(0, Math.sin((t - T.exposicion) * 8));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.quemadas, T.estacion], [1, 1.05])}>
        <g transform="translate(540 1000)">
          <rect x={-220} y={-150} width={440} height={300} rx={30} fill="#3A4050" />
          <circle r={110} fill="#1A1E2A" stroke="#8A90A4" strokeWidth={12} />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path key={a} d={`M 0 0 L ${100 * Math.cos((a * Math.PI) / 180)} ${100 * Math.sin((a * Math.PI) / 180)} L ${100 * Math.cos(((a + 60) * Math.PI) / 180)} ${100 * Math.sin(((a + 60) * Math.PI) / 180)} Z`} fill="#5A6070" transform={`scale(${1 - 0.8 * obt * aparece(t, T.exposicion)})`} />
          ))}
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.exposicion)}>
          exposición muy corta
        </Texto>
        <Texto x={540} y={1260} size={36} color={C.yellow} op={aparece(t, T.fraccion)}>
          una fracción de segundo
        </Texto>
        {new Array(8).fill(0).map((_, i) => (
          <circle key={i} cx={200 + i * 100} cy={1360 + 10 * Math.sin(i)} r={6} fill="#FFFFFF" opacity={0.8 * aparece(t, T.debil) * (1 - aparece(t, T.grabada))} />
        ))}
        <Texto x={540} y={1440} size={32} color={C.grey} op={aparece(t, T.grabada)}>
          las estrellas no alcanzan a quedar
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Pasa lo mismo en muchas fotos desde la Estación Espacial
export const Estacion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estacion, T.prueba2], [1, 1.05])}>
        <rect x={160} y={760} width={760} height={560} fill="#000000" stroke="#E9EEF5" strokeWidth={10} />
        <path d="M 165 1200 Q 540 1040 915 1200 L 915 1315 L 165 1315 Z" fill="#2F7FE0" />
        <ellipse cx={420} cy={1240} rx={100} ry={24} fill="#3DBE6A" />
        <g transform={`translate(700 ${900 + 6 * Math.sin(t)})`}>
          <rect x={-20} y={-20} width={40} height={40} fill="#E9EEF5" />
          <rect x={-130} y={-12} width={100} height={24} fill="#3A6AA8" />
          <rect x={30} y={-12} width={100} height={24} fill="#3A6AA8" />
        </g>
        <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.estacion)}>
          igual desde la Estación Espacial
        </Texto>
      </Lienzo>
    </>
  );
};

// G. La prueba: fotografía de noche una calle bien iluminada; el cielo saldrá negro
export const Prueba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.prueba2, T.eso], [1, 1.06])}>
        <Celular x={540} y={1060} s={1} t={t} />
        <Texto x={540} y={680} size={44} color={C.yellow} op={aparece(t, T.prueba2)}>
          la prueba
        </Texto>
        <Texto x={540} y={1440} size={38} color={C.white} op={aparece(t, T.negro2)}>
          el cielo sale negro
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.iluminada} x={540} y={1000} tam={120} color="#FFFFFF" />
      <Particulas t={t} d={T.negro2} x={540} y={900} n={18} semilla="fl" velocidad={220} gravedad={0} vida={0.8} duracion={0.3} colores={[C.yellow, "#FFFFFF"]} />
      <Onda t={t} d={T.negro2} x={540} y={1060} r={300} color={C.yellow} />
    </>
  );
};

// H. Cierre: por eso no hay estrellas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
