import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/palomasmisiles/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Proyecto Pigeon / Orcon (B. F. Skinner, 1940-1944): tres palomas en el morro de una bomba
// planeadora Pelican picoteaban la imagen del objetivo; el NDRC lo canceló en 1944 en favor de guiado electrónico.
export const T = {
  segunda: 2.18, // Segunda
  final: 6.62, // final
  skinner: 9.67, // Skinner
  picotear: 11.49, // picotear
  comida: 14.26, // comida
  tres: 16.11, // tres
  pantallas: 18.33, // pantallas
  movia: 21.02, // movía
  sensores: 23.89, // sensores
  aletas: 24.87, // aletas
  pruebas: 27.16, // pruebas
  yp: 29.87, // ¿Y
  militares: 31.56, // militares
  electronicos: 34.76, // electrónicos
  eso: 36.04, // eso
  fin: 38.26, // FIN
};

const FONDO = "#1E2A3A";

const Paloma: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly pica?: number }> = ({ x, y, s = 1, pica = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={110} ry={70} fill="#8A8EA0" />
    <path d="M 60 -20 Q 160 -10 150 50 Q 80 30 60 20 Z" fill="#6A6E80" />
    <g transform={`rotate(${pica * 30} -70 -40)`}>
      <circle cx={-90} cy={-60} r={44} fill="#7A7E90" />
      <circle cx={-100} cy={-70} r={7} fill="#E8783A" />
      <path d="M -132 -60 L -160 -52 L -132 -46 Z" fill="#C8A87A" />
      <path d="M -70 -30 Q -90 -10 -60 0" stroke="#5AA88A" strokeWidth={10} fill="none" />
    </g>
    <path d="M -20 60 L -20 100 M 20 60 L 20 100" stroke="#E8784A" strokeWidth={8} />
  </g>
);

const Pantalla: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly bx: number; readonly op?: number }> = ({ x, y, w, bx, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-w * 0.4} width={w} height={w * 0.8} rx={10} fill="#2A5A7A" stroke="#1A1A1A" strokeWidth={6} />
    <path d={`M ${bx - w * 0.15} 0 L ${bx + w * 0.15} 0 L ${bx + w * 0.1} ${w * 0.08} L ${bx - w * 0.1} ${w * 0.08} Z`} fill="#3A3A3A" />
    <rect x={bx - 4} y={-w * 0.12} width={8} height={w * 0.12} fill="#3A3A3A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#8AB8D8" />
    <g transform={`translate(${540 + 30 * Math.sin(t)} 1060) rotate(20)`}>
      <path d="M -300 -60 L 200 -60 Q 340 0 200 60 L -300 60 Z" fill="#6A7A6A" />
      <path d="M -300 -60 L -380 -140 L -340 0 L -380 140 L -300 60 Z" fill="#5A6A5A" />
      <circle cx={180} cy={0} r={46} fill="#C8E8F8" stroke="#3A3A3A" strokeWidth={6} />
      <circle cx={180} cy={-6} r={18} fill="#8A8EA0" />
    </g>
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿palomas guiando misiles?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.segunda], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Segunda Guerra Mundial: un psicólogo entrenó palomas para pilotar bombas + bucle abierto (por qué no se usaron)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.segunda, T.skinner], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={190} y={620} w={700} h={110} op={aparece(t, T.segunda)}>
        <Texto x={540} y={694} size={44} color={C.yellow}>
          Segunda Guerra Mundial
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.skinner} texto="por qué nunca se usaron: al final" />
    </Lienzo>
  );
};

// C. Skinner enseñó a palomas a picotear la imagen de un barco en una pantalla a cambio de comida
export const Skinner: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pica = t > T.picotear ? Math.abs(Math.sin(t * 6)) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.skinner, T.tres], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Persona x={180} y={1300} s={1.2} color="#5A5A6A" op={aparece(t, T.skinner)} />
        <Pantalla x={720} y={980} w={360} bx={0} op={aparece(t, T.picotear - 0.6)} />
        <Paloma x={560} y={1220} s={1} pica={pica} />
        <g opacity={aparece(t, T.comida)}>
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={760 + (i % 3) * 30} cy={1300 + Math.floor(i / 3) * 20} r={10} fill="#E8C878" />
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.skinner)}>
          {t < T.picotear ? "el psicólogo Skinner" : t < T.comida ? "picotear el barco en pantalla" : "a cambio de comida"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.picotear} x={720} y={980} tam={110} color={C.yellow} />
    </>
  );
};

// D. Tres palomas en la punta de la bomba; si el barco se movía, picoteaban ahí y los sensores giraban las aletas; funcionaba
export const Bomba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const bx = t > T.movia ? interpolate(t, [T.movia, T.movia + 0.8], [0, 60], clamp) * (t > T.aletas + 0.6 ? interpolate(t, [T.aletas + 0.6, T.aletas + 1.6], [1, 0], clamp) : 1) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tres, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <path d="M 120 780 L 760 780 Q 1000 1060 760 1340 L 120 1340 Z" fill="#5A6A5A" stroke="#3A4A3A" strokeWidth={8} />
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={aparece(t, T.tres + i * 0.2)}>
            <Pantalla x={780} y={880 + i * 180} w={180} bx={bx * 0.5} op={aparece(t, T.pantallas)} />
            <Paloma x={540} y={920 + i * 180} s={0.55} pica={t > T.movia ? Math.abs(Math.sin(t * 6 + i)) : 0} />
          </g>
        ))}
        <path d={`M 120 780 L 40 ${720 - 60 * Math.sign(bx)} L 120 840 Z`} fill="#4A5A4A" opacity={aparece(t, T.aletas)} />
        <rect x={200} y={1040} width={140} height={60} rx={8} fill={C.cyan} opacity={aparece(t, T.sensores)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.tres)}>
          {t < T.movia ? "tres palomas en la punta" : t < T.sensores ? "picoteaban hacia el barco" : t < T.pruebas ? "los sensores giraban las aletas" : "¡y funcionaba!"}
        </Texto>
        <Visto x={540} y={1440} s={50} op={aparece(t, T.pruebas)} />
      </Lienzo>
      <Destello t={t} d={T.sensores} x={270} y={1070} tam={110} color={C.cyan} />
    </>
  );
};

// E. ¿Y por qué no se usaron? No se lo tomaron en serio y llegaron los sistemas electrónicos
export const Cancelado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.militares)}>
          <Persona x={300} y={1260} s={1.4} color="#4A5A3A" />
          <Texto x={300} y={880} size={60} color={C.orange}>
            ja, ja
          </Texto>
        </g>
        <g opacity={aparece(t, T.electronicos - 0.4)} transform="translate(720 1080)">
          <rect x={-150} y={-120} width={300} height={240} rx={14} fill="#2A3A2A" stroke={C.cyan} strokeWidth={6} />
          {Array.from({ length: 4 }, (_, i) => (
            <path key={i} d={`M -120 ${-80 + i * 50} L 120 ${-80 + i * 50}`} stroke={C.cyan} strokeWidth={4} strokeDasharray="10 10" />
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.militares ? "¿y por qué no se usaron?" : t < T.electronicos - 0.4 ? "no se lo tomaron en serio" : "llegó la electrónica"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.electronicos} x={720} y={1080} r={260} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso hubo palomas guiando misiles (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
