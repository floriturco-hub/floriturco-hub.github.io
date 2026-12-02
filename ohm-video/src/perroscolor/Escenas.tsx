import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perroscolor/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Visión dicromática del perro (conos para azul y amarillo).
export const T = {
  gris: 0.96, // gris
  negro: 3.96, // negro
  final: 4.80, // final
  pasto: 6.68, // pasto
  mito: 7.90, // mito
  conos: 10.06, // conos
  rojo: 12.76, // rojo
  azul: 14.10, // azul
  dos: 15.82, // dos
  amarillo: 18.14, // amarillo
  colores: 19.70, // colores
  daltonica: 21.74, // daltónica
  azules: 25.16, // azules
  grisaceo: 28.02, // grisáceo
  cambio: 29.12, // cambio
  luz: 30.82, // luz
  movimiento: 31.96, // movimiento
  confunden2: 33.58, // confunden
  pelota: 34.68, // pelota
  tono: 37.96, // tono
  perro2: 38.76, // perro
  fin: 40.12, // FIN
};

const Perro: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={60} rx={150} ry={90} fill="#C8925A" />
    <circle cx={0} cy={-70} r={110} fill="#D8A26A" />
    <ellipse cx={-100} cy={-90} rx={40} ry={80} fill="#8A5A2A" transform={`rotate(${15 + 5 * Math.sin(t * 3)} -100 -90)`} />
    <ellipse cx={100} cy={-90} rx={40} ry={80} fill="#8A5A2A" transform={`rotate(${-15 - 5 * Math.sin(t * 3)} 100 -90)`} />
    <circle cx={-40} cy={-90} r={16} fill="#1A1A1A" />
    <circle cx={40} cy={-90} r={16} fill="#1A1A1A" />
    <circle cx={-34} cy={-96} r={5} fill="#FFFFFF" />
    <circle cx={46} cy={-96} r={5} fill="#FFFFFF" />
    <ellipse cx={0} cy={-30} rx={50} ry={36} fill="#F2D8B0" />
    <ellipse cx={0} cy={-44} rx={20} ry={14} fill="#1A1A1A" />
    <path d={`M -14 -10 Q 0 ${4 + 4 * Math.sin(t * 6)} 14 -10`} stroke="#1A1A1A" strokeWidth={5} fill="none" />
  </g>
);

// Escena con pasto, cielo y pelota; modo: 0 = como tú, 1 = como un perro (sin rojo/verde)
const Paisaje: React.FC<{ readonly modo: number; readonly t: number; readonly pelota?: number }> = ({ modo, t, pelota = 1 }) => {
  const mezcla = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * modo)).join(",")})`;
  return (
    <g>
      <rect x={-60} y={560} width={1200} height={560} fill={mezcla([90, 160, 230], [110, 140, 220])} />
      <circle cx={860} cy={720} r={70} fill={mezcla([248, 200, 72], [230, 220, 120])} />
      <rect x={-60} y={1120} width={1200} height={400} fill={mezcla([76, 175, 80], [168, 160, 110])} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M ${80 + i * 180} 1120 l 20 -40 l 20 40`} fill={mezcla([56, 142, 60], [148, 140, 96])} />
      ))}
      <circle cx={600 + 10 * Math.sin(t * 2)} cy={1230} r={60} fill={mezcla([224, 53, 43], [150, 138, 100])} opacity={pelota} />
      <path d={`M ${560 + 10 * Math.sin(t * 2)} 1200 Q ${600 + 10 * Math.sin(t * 2)} 1240 ${640 + 10 * Math.sin(t * 2)} 1200`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={pelota * 0.7} />
    </g>
  );
};

const Cono: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly op?: number; readonly texto: string }> = ({ x, y, color, op = 1, texto }) => (
  <g opacity={op}>
    <path d={`M ${x - 40} ${y + 120} L ${x} ${y - 60} L ${x + 40} ${y + 120} Z`} fill={color} />
    <circle cx={x} cy={y + 150} r={30} fill={color} opacity={0.6} />
    <Texto x={x} y={y + 240} size={30} color={color}>
      {texto}
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Perro x={540} y={1060} s={1.3} t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿tu perro ve en gris?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.negro], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Dicen que ven en blanco y negro + bucle abierto (el color que confunden con el pasto)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const gris = aparece(t, T.negro);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.negro, T.mito], [1, 1.05])}>
        <g style={{ filter: `grayscale(${gris})` }}>
          <Paisaje modo={0} t={t} />
        </g>
        <Texto x={540} y={1450} size={40} color={C.white} op={gris}>
          «¿en blanco y negro?»
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.mito} texto="el color que confunden con el pasto: al final" />
      </Lienzo>
    </>
  );
};

// C. Es un mito: tú tienes tres tipos de conos (rojo, verde, azul)
export const Conos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mito, T.dos], [1, 1.05])}>
        <Cruz x={540} y={700} s={60} op={aparece(t, T.mito) * (1 - aparece(t, T.conos))} />
        <Texto x={540} y={680} size={48} color={C.red} op={aparece(t, T.mito) * (1 - aparece(t, T.conos - 0.2))}>
          es un mito
        </Texto>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.conos)}>
          tus ojos: 3 tipos de conos
        </Texto>
        <Cono x={300} y={950} color={C.red} texto="rojo" op={aparece(t, T.rojo)} />
        <Cono x={540} y={950} color="#3DDC84" texto="verde" op={aparece(t, T.rojo + 0.3)} />
        <Cono x={780} y={950} color="#4A7AF8" texto="azul" op={aparece(t, T.azul)} />
      </Lienzo>
    </>
  );
};

// D. Los perros tienen dos: azul y amarillo. Ven colores, pero menos (como un daltónico)
export const Dos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dos, T.azules], [1, 1.05])}>
        <Perro x={540} y={850} s={0.6} t={t} />
        <Cono x={380} y={1050} color="#4A7AF8" texto="azul" op={aparece(t, T.dos)} />
        <Cono x={700} y={1050} color={C.yellow} texto="amarillo" op={aparece(t, T.amarillo)} />
        <Texto x={540} y={1450} size={36} color={C.white} op={aparece(t, T.daltonica)}>
          como un daltónico: rojo ≈ verde
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.colores} x={700} y={760} tam={80} color={C.yellow} />
    </>
  );
};

// E. Azules y amarillos bien; el rojo, un café grisáceo
export const Vista: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const modo = interpolate(t, [T.azules, T.grisaceo + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.azules, T.cambio], [1, 1.05])}>
        <Paisaje modo={modo} t={t} />
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.azules)}>
          así ve tu perro
        </Texto>
        <Texto x={540} y={1450} size={36} color="#E8E0C0" op={aparece(t, T.grisaceo)}>
          el rojo: un café grisáceo
        </Texto>
      </Lienzo>
    </>
  );
};

// F. A cambio, ve mejor con poca luz y nota mejor el movimiento
export const Cambio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cambio, T.confunden2], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05030F" opacity={0.6 * aparece(t, T.luz)} />
        <Perro x={360} y={1100} s={0.8} t={t} />
        <circle cx={720 + 120 * Math.sin(t * 3)} cy={980} r={30} fill={C.yellow} opacity={aparece(t, T.movimiento)} />
        {[1, 2, 3].map((i) => (
          <circle key={i} cx={720 + 120 * Math.sin(t * 3 - i * 0.2)} cy={980} r={30 - i * 6} fill={C.yellow} opacity={0.3 * aparece(t, T.movimiento)} />
        ))}
        <Texto x={540} y={680} size={40} color={C.cyan} op={aparece(t, T.luz)}>
          mejor con poca luz
        </Texto>
        <Texto x={540} y={1450} size={38} color={C.yellow} op={aparece(t, T.movimiento)}>
          y notan mejor el movimiento
        </Texto>
      </Lienzo>
    </>
  );
};

// G. ¿El color que confunden? Una pelota roja sobre el pasto: casi del mismo tono
export const Pelota: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const modo = interpolate(t, [T.pelota + 0.4, T.tono], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.confunden2, T.perro2], [1, 1.06])}>
        <Paisaje modo={modo} t={t} />
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.pelota)}>
          pelota roja sobre pasto verde
        </Texto>
        <Texto x={540} y={1450} size={40} color={C.yellow} op={aparece(t, T.tono)}>
          ¡casi del mismo tono!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.tono} x={600} y={1230} r={200} color={C.yellow} />
      <Particulas t={t} d={T.tono} x={600} y={1230} n={18} semilla="pc" velocidad={220} gravedad={300} vida={0.8} duracion={0.2} colores={[C.yellow, "#FFFFFF"]} />
    </>
  );
};

// H. Cierre: tu perro no ve en gris (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.perro2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
