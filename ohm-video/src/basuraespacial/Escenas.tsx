import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/basuraespacial/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Basura espacial (cifras de la ESA): ~40.000 objetos rastreados, >1 millón >1 cm; síndrome de Kessler.
export const T = {
  tierra: 2.47, // Tierra
  satelites: 3.27, // satélites
  millones: 5.75, // millones
  final: 7.64, // final
  radares: 11.24, // radares
  cuarenta: 12.22, // cuarenta
  millon: 16.95, // millón
  fragmentos: 17.38, // fragmentos
  todo: 19.60, // Todo
  veintiocho: 20.73, // veintiocho
  bala: 24.40, // bala
  mota: 26.55, // mota
  ventana: 28.51, // ventana
  yp: 30.28, // ¿Y
  kessler: 32.44, // Kessler
  choque: 33.38, // choque
  cadena: 36.98, // cadena
  inservibles: 38.91, // inservibles
  eso: 40.07, // eso
  fin: 42.18, // FIN
};

const ESPACIO = "#0A1028";

// Tierra con nube de basura (`n` puntos)
const Nube: React.FC<{ readonly t: number; readonly n: number; readonly r?: number }> = ({ t, n, r = 200 }) => (
  <g>
    <circle cx={540} cy={1040} r={r} fill="#2A5AA8" />
    <path d={`M ${540 - r * 0.5} ${1040 - r * 0.4} q 60 -30 120 10 q 30 80 -40 110 q -70 -30 -80 -120 Z`} fill="#4A8A4A" />
    {Array.from({ length: n }, (_, i) => {
      const rr = r + 30 + ((i * 37) % 200);
      const a = t * (0.2 + (i % 5) * 0.05) + i * 0.7;
      const inc = 0.3 + ((i * 13) % 10) / 14;
      return <circle key={i} cx={540 + rr * Math.cos(a)} cy={1040 + rr * Math.sin(a) * inc} r={i % 9 === 0 ? 6 : 3} fill={i % 9 === 0 ? "#E8E8F0" : "#A8A8B8"} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
    <Nube t={t} n={160} />
    <Texto x={540} y={1060} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cuánta basura hay arriba?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.tierra], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color={C.white} />
    </>
  );
};

// B. Satélites muertos, partes de cohetes y millones de pedacitos + bucle abierto (el peligro)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tierra, T.radares], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
      <Nube t={t} n={Math.round(interpolate(t, [T.satelites, T.millones + 0.6], [10, 200], clamp))} />
      <BucleAbierto t={t} d={T.final} hasta={T.radares} texto="el peligro que más asusta: al final" />
    </Lienzo>
  );
};

// C. Radares: ~40.000 objetos mayores que una pelota de tenis; más de un millón de fragmentos de más de 1 cm
export const Cuenta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.radares, T.todo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        <g opacity={aparece(t, T.radares)} transform="translate(200 1350)">
          <path d="M -80 0 A 80 80 0 0 1 80 0 Z" fill="#8A94A4" />
          <line x1={0} y1={0} x2={60 * Math.cos(-Math.PI / 2 + Math.sin(t))} y2={60 * Math.sin(-Math.PI / 2 + Math.sin(t))} stroke={C.cyan} strokeWidth={6} />
          <rect x={-10} y={0} width={20} height={60} fill="#5A6478" />
        </g>
        <g opacity={aparece(t, T.cuarenta)}>
          <Cifra x={540} y={800} texto="~40.000" sub="objetos rastreados" color={C.yellow} />
          <circle cx={880} cy={760} r={36} fill="#D8F040" />
        </g>
        <g opacity={aparece(t, T.millon)}>
          <Cifra x={600} y={1120} texto="+1.000.000" sub="fragmentos de más de 1 cm" color={C.cyan} />
        </g>
        <g opacity={aparece(t, T.fragmentos)}>
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={i} cx={360 + ((i * 97) % 600)} cy={1230 + ((i * 53) % 220)} r={3} fill="#A8A8B8" />
          ))}
        </g>
      </Lienzo>
      <Destello t={t} d={T.millon} x={600} y={1080} tam={90} color={C.cyan} />
    </>
  );
};

// D. Todo a ~28.000 km/h, diez veces más que una bala: una mota de pintura astilló una ventana de la EEI
export const Velocidad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpe = aparece(t, T.ventana);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.todo, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        <g opacity={aparece(t, T.veintiocho)}>
          <Cifra x={540} y={760} texto="28.000 km/h" color={C.yellow} />
        </g>
        <g opacity={aparece(t, T.bala) * (1 - aparece(t, T.mota))}>
          <rect x={200} y={940} width={60} height={20} rx={10} fill="#C8A040" />
          <Texto x={540} y={960} size={38} color={C.white}>
            ×10 una bala
          </Texto>
        </g>
        <g opacity={aparece(t, T.mota)} transform={`translate(${sacudida(t, T.ventana).dx} 0)`}>
          <circle cx={540} cy={1200} r={170} fill="#5AA0E0" opacity={0.35} stroke={C.white} strokeWidth={14} />
          <circle cx={interpolate(t, [T.mota, T.ventana], [100, 540], clamp)} cy={interpolate(t, [T.mota, T.ventana], [950, 1200], clamp)} r={6} fill={C.white} opacity={1 - golpe} />
          <g opacity={golpe}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI * 2;
              return <line key={i} x1={540} y1={1200} x2={540 + 50 * Math.cos(a)} y2={1200 + 50 * Math.sin(a)} stroke={C.white} strokeWidth={3} />;
            })}
          </g>
          <Texto x={540} y={1440} size={34} color={C.white}>
            ventana de la Estación Espacial
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.ventana} x={540} y={1200} tam={70} color={C.white} />
    </>
  );
};

// E. ¿Y el peligro? Síndrome de Kessler: un choque crea fragmentos que provocan más choques en cadena; órbitas inservibles
export const Kessler: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cad = interpolate(t, [T.cadena - 1, T.inservibles + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        <Nube t={t} n={Math.round(40 + 260 * cad)} r={180} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y el peligro?
        </Texto>
        <Tarjeta x={190} y={720} w={700} h={100} op={aparece(t, T.kessler)}>
          <Texto x={540} y={786} size={42} color="#FF6A5A">
            síndrome de Kessler
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.inservibles)}>
          órbitas inservibles
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.choque} x={760} y={980} tam={60} color="#FF6A5A" />
      <Onda t={t} d={T.choque} x={760} y={980} r={160} color="#FF6A5A" />
      <Particulas t={t} d={T.cadena} x={540} y={1040} n={30} color="#E8E8F0" semilla="kessler" />
    </>
  );
};

// F. Cierre: por eso preocupa tanto la basura de arriba (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
