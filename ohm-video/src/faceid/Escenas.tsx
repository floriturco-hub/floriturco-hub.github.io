import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/faceid/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Reconocimiento facial con luz estructurada: >30.000 puntos infrarrojos y cámara IR.
export const T = {
  oscuras: 0.87, // oscuras
  celular: 1.96, // celular
  desbloquea: 2.40, // desbloquea
  luz: 4.87, // luz
  final: 5.67, // final
  proyector: 9.96, // proyector
  treinta: 11.20, // treinta
  infrarroja: 12.58, // infrarroja
  invisible: 13.60, // invisible
  camara2: 14.95, // cámara
  deforman: 18.18, // deforman
  nariz: 18.98, // nariz
  frente: 20.44, // frente
  mapa: 22.11, // mapa
  dimensiones: 22.76, // dimensiones
  visible: 24.87, // visible
  oscuras2: 25.96, // oscuras
  compara: 27.89, // compara
  guardaste: 29.24, // guardaste
  foto2: 30.91, // foto
  plana: 32.22, // plana
  coincide: 35.13, // coincide
  asi: 35.96, // Así
  fin: 37.67, // FIN
};

const IR = "#FF4A6A";

const Celular: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly abierto?: number; readonly op?: number }> = ({ x, y, s = 1, abierto = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-120} y={-230} width={240} height={460} rx={36} fill="#1A1630" stroke="#8C88A8" strokeWidth={8} />
    <rect x={-40} y={-215} width={80} height={20} rx={10} fill="#0A0A14" />
    <rect x={-50} y={-30} width={100} height={80} rx={14} fill={abierto > 0.5 ? "#3DFFA6" : C.grey} />
    <path d={`M -32 -30 L -32 -70 Q -32 -110 0 -110 Q 32 -110 32 ${-70 - 30 * abierto}`} stroke={abierto > 0.5 ? "#3DFFA6" : C.grey} strokeWidth={14} fill="none" transform={`translate(${abierto > 0.5 ? 20 : 0} 0)`} />
  </g>
);

// Cara con malla de puntos; relieve 0..1 (0 = foto plana)
const CaraPuntos: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly relieve?: number; readonly puntos?: number; readonly malla?: number; readonly op?: number; readonly cara?: number }> = ({
  x, y, s = 1, relieve = 1, puntos = 1, malla = 0, op = 1, cara = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={170} ry={220} fill="#E8B48E" opacity={cara} />
    <path d="M 0 -40 L -20 50 L 20 50" stroke="#C8906A" strokeWidth={8} fill="none" opacity={cara} />
    {new Array(11).fill(0).map((_, i) =>
      new Array(13).fill(0).map((__, j) => {
        const px = -150 + i * 30;
        const py = -180 + j * 30;
        if ((px * px) / (170 * 170) + (py * py) / (220 * 220) > 1) return null;
        const bulto = relieve * 18 * Math.exp(-(px * px) / 4000) * (py > -60 && py < 60 ? 1 : 0.4);
        return <circle key={`${i}-${j}`} cx={px + bulto * 0.4} cy={py + bulto} r={5} fill={IR} opacity={puntos * (0.5 + 0.5 * random(`p${i}${j}`))} />;
      }),
    )}
    <g opacity={malla}>
      {new Array(7).fill(0).map((_, k) => (
        <path key={k} d={`M -160 ${-180 + k * 60} Q 0 ${-180 + k * 60 + 30 * relieve} 160 ${-180 + k * 60}`} stroke={C.cyan} strokeWidth={3} fill="none" />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#000000" opacity={0.5} />
    <Celular x={540} y={1030} s={1.4} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo te reconoce a oscuras?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.celular], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={IR} />
    </>
  );
};

// B. Se desbloquea con tu cara en un cuarto sin luz + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.celular, T.proyector], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#000000" opacity={0.5} />
        <Celular x={540} y={1030} s={1.3} abierto={aparece(t, T.desbloquea)} />
        <Texto x={540} y={1420} size={36} color={C.grey} op={aparece(t, T.luz)}>
          en un cuarto sin luz
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.proyector} texto="por qué una foto no lo engaña: al final" />
      </Lienzo>
      <Destello t={t} d={T.desbloquea} x={540} y={1040} tam={80} color="#3DFFA6" />
    </>
  );
};

// C. Un proyector lanza más de 30.000 puntos de luz infrarroja, invisible para ti
export const Puntos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.proyector, T.camara2], [1, 1.05])}>
      <Celular x={200} y={1050} s={0.7} />
      <g opacity={aparece(t, T.treinta)}>
        {[-1, 0, 1].map((k) => (
          <line key={k} x1={230} y1={900} x2={560} y2={1020 + k * 220} stroke={IR} strokeWidth={3} opacity={0.4} />
        ))}
      </g>
      <CaraPuntos x={720} y={1030} s={1} puntos={aparece(t, T.treinta)} />
      <Texto x={540} y={680} size={40} color={IR} op={aparece(t, T.treinta)}>
        +30.000 puntos
      </Texto>
      <Texto x={540} y={760} size={32} color={C.white} op={aparece(t, T.infrarroja)}>
        de luz infrarroja
      </Texto>
      <Texto x={540} y={1410} size={32} color={C.grey} op={aparece(t, T.invisible)}>
        invisible para tus ojos
      </Texto>
    </Lienzo>
  );
};

// D. Una cámara infrarroja ve cómo se deforman los puntos en nariz, pómulos y frente: mapa 3D
export const Mapa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const r = interpolate(t, [T.deforman, T.frente + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.camara2, T.visible], [1, 1.05])}>
        <CaraPuntos x={540} y={1030} s={1.3} relieve={r} malla={aparece(t, T.mapa)} cara={1 - 0.7 * aparece(t, T.mapa)} />
        <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.deforman)}>
          los puntos se deforman
        </Texto>
        <Texto x={540} y={1420} size={38} color={C.cyan} op={aparece(t, T.dimensiones)}>
          mapa en 3D de tu cara
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.dimensiones} x={540} y={1030} tam={90} color={C.cyan} />
    </>
  );
};

// E. Como no usa luz visible, funciona a oscuras
export const Oscuro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.visible, T.compara], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#000000" opacity={0.7 * aparece(t, T.visible)} />
      <CaraPuntos x={540} y={1000} s={1.1} cara={0.15} malla={1} />
      <Texto x={540} y={1380} size={38} color={C.yellow} op={aparece(t, T.oscuras2)}>
        ¡funciona a oscuras!
      </Texto>
    </Lienzo>
  );
};

// F. Un programa compara ese mapa con el que guardaste al configurarlo
export const Compara: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.compara, T.foto2], [1, 1.05])}>
        <CaraPuntos x={300} y={1000} s={0.8} cara={0.2} malla={1} />
        <Texto x={300} y={1250} size={30} color={C.white}>
          ahora
        </Texto>
        <CaraPuntos x={780} y={1000} s={0.8} cara={0.2} malla={1} op={aparece(t, T.guardaste - 0.2)} />
        <Texto x={780} y={1250} size={30} color={C.white} op={aparece(t, T.guardaste)}>
          guardado
        </Texto>
        <Texto x={540} y={1010} size={60} color={C.yellow} op={aparece(t, T.compara)}>
          =
        </Texto>
        <Visto x={540} y={1380} s={46} op={aparece(t, T.guardaste + 0.4)} />
      </Lienzo>
      <Onda t={t} d={T.guardaste + 0.4} x={540} y={1380} r={120} color="#3DFFA6" />
    </>
  );
};

// G. Una foto es plana: los puntos caen sin relieve y el mapa no coincide
export const Foto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.foto2, T.asi], [1, 1.05])}>
      <rect x={300} y={740} width={480} height={580} rx={10} fill="#F4F0E8" opacity={aparece(t, T.foto2 - 0.1)} />
      <CaraPuntos x={540} y={1030} s={1} relieve={0} malla={aparece(t, T.plana)} op={aparece(t, T.foto2 - 0.1)} />
      <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.plana)}>
        una foto es plana
      </Texto>
      <Cruz x={540} y={1030} s={120} op={aparece(t, T.coincide)} />
      <Texto x={540} y={1430} size={36} color={C.red} op={aparece(t, T.coincide)}>
        el mapa no coincide
      </Texto>
    </Lienzo>
  );
};

// H. Cierre: así te reconoce a oscuras (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
