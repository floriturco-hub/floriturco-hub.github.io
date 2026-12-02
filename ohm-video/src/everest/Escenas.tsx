import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/everest/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Everest 8.849 m (2020); rebote isostático por erosión del río Arun (Han et al., Nature Geoscience 2024).
export const T = {
  everest: 0.26, // Everest
  alta: 2.76, // alta
  ocho: 3.93, // ocho
  quieta: 7.71, // quieta
  final: 8.65, // final
  cincuenta: 11.78, // cincuenta
  india: 13.46, // India
  isla: 14.26, // isla
  norte: 15.42, // norte
  asia: 16.51, // Asia
  arrugo: 17.75, // arrugó
  himalaya: 20.22, // Himalaya
  terminado: 22.76, // terminado
  empujando: 24.40, // empujando
  milimetros: 26.33, // milímetros
  rio2: 28.07, // río
  y2024: 28.95, // 2024
  arun: 31.49, // Arun
  canon: 32.58, // cañón
  aligera: 35.49, // aligera
  rebota: 36.15, // rebota
  barco: 37.67, // barco
  everest2: 39.16, // Everest
  fin: 40.73, // FIN
};

const ROCA = "#7A6A7A";
const NIEVE = "#F4F4F8";

const Montana: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly h?: number; readonly op?: number }> = ({ x, y, s = 1, h = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * h})`} opacity={op}>
    <path d="M -380 0 L -120 -300 L -40 -230 L 60 -460 L 200 -260 L 380 0 Z" fill={ROCA} />
    <path d="M 60 -460 L 110 -390 L 80 -380 L 40 -400 L 20 -380 Z" fill={NIEVE} />
    <path d="M -120 -300 L -90 -265 L -140 -270 Z" fill={NIEVE} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Montana x={540} y={1360} s={1.2} h={1 + 0.02 * Math.sin(t * 2)} />
    <Flecha x1={830} y1={980} x2={830} y2={820} color={C.yellow} op={0.6 + 0.4 * Math.sin(t * 3)} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el Everest sigue creciendo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.alta], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={NIEVE} />
    </>
  );
};

// B. La más alta mide 8.849 m, pero la cifra no se queda quieta + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const m = 8849 + (t > T.quieta ? Math.floor((t - T.quieta) * 3) % 3 : 0);
  return (
    <Lienzo zoom={interpolate(t, [T.alta, T.cincuenta], [1, 1.05])}>
      <Montana x={540} y={1400} s={1.1} />
      <Cifra x={540} y={760} texto={`${m.toLocaleString("es")} m`} op={aparece(t, T.ocho - 0.2)} w={520} />
      <BucleAbierto t={t} d={T.final} hasta={T.cincuenta} texto="el río que la empuja hacia arriba: al final" />
    </Lienzo>
  );
};

// C. Hace ~50 millones de años, la India era una isla que viajaba al norte y chocó con Asia
export const Viaje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const y = interpolate(t, [T.norte - 0.3, T.asia + 0.3], [1340, 1010], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cincuenta, T.asia + 0.6], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A4A7A" />
        <path d="M 60 640 L 1020 640 L 1020 900 Q 700 960 540 940 Q 360 960 60 900 Z" fill="#5A8A4A" />
        <Texto x={540} y={760} size={40} color="#E8F0D8">
          Asia
        </Texto>
        <g transform={`translate(540 ${y})`} opacity={aparece(t, T.india - 0.2)}>
          <path d="M -120 -60 L 120 -60 L 60 120 L 0 200 L -60 120 Z" fill="#C8A060" />
          <Texto x={0} y={40} size={34} color="#3A2A10">
            India
          </Texto>
        </g>
        <Flecha x1={820} y1={1350} x2={820} y2={1120} color={C.yellow} op={aparece(t, T.norte)} />
        <Texto x={300} y={1450} size={30} color={C.white} op={aparece(t, T.cincuenta)}>
          hace 50 millones de años
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.asia + 0.3} x={540} y={950} r={220} color={C.yellow} />
    </>
  );
};

// D. La corteza se arrugó y se levantó: nacieron el Himalaya y el Everest
export const Choque: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.arrugo - 0.2, T.himalaya + 0.5], [0, 1], clamp);
  const s = sacudida(t, T.arrugo, 14);
  return (
    <Lienzo zoom={interpolate(t, [T.asia + 0.6, T.terminado], [1, 1.05])} dx={s.dx} dy={s.dy}>
      <rect x={-60} y={1200} width={600} height={160} fill="#C8A060" />
      <rect x={540} y={1200} width={600} height={160} fill="#5A8A4A" />
      <path d={`M 300 1200 Q 400 ${1200 - 200 * k} 540 ${1200 - 380 * k} Q 680 ${1200 - 200 * k} 780 1200 Z`} fill={ROCA} />
      <path d={`M 500 ${1200 - 340 * k} L 540 ${1200 - 380 * k} L 580 ${1200 - 340 * k} Z`} fill={NIEVE} opacity={k} />
      <Flecha x1={120} y1={1280} x2={360} y2={1280} color={C.yellow} op={aparece(t, T.arrugo - 0.3)} />
      <Flecha x1={960} y1={1280} x2={720} y2={1280} color={C.yellow} op={aparece(t, T.arrugo - 0.3)} />
      <Texto x={540} y={1440} size={36} color={C.white} op={aparece(t, T.himalaya)}>
        nacen el Himalaya y el Everest
      </Texto>
    </Lienzo>
  );
};

// E. El choque no ha terminado: la India sigue empujando y el Everest crece milímetros al año
export const Empuja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.terminado, T.rio2], [1, 1.05])}>
        <Montana x={600} y={1360} s={1} h={1 + 0.04 * aparece(t, T.milimetros)} />
        <Flecha x1={60} y1={1280} x2={260} y2={1280} color={C.yellow} op={aparece(t, T.empujando) * (0.6 + 0.4 * Math.sin(t * 5))} />
        <Texto x={240} y={1200} size={30} color={C.yellow} op={aparece(t, T.empujando)}>
          India empuja
        </Texto>
        <Texto x={540} y={700} size={36} color={C.white} op={aparece(t, T.terminado)}>
          el choque no ha terminado
        </Texto>
        <Cifra x={760} y={1300} texto="+mm" sub="cada año" op={aparece(t, T.milimetros - 0.2)} w={300} />
      </Lienzo>
      <Destello t={t} d={T.milimetros} x={660} y={900} tam={60} color={C.yellow} />
    </>
  );
};

// F. 2024: el río Arun cava un cañón y quita tanta roca que la corteza se aligera y rebota, como un barco al descargarlo
export const Arun: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.rebota - 0.2, T.rebota + 0.6], [0, 1], clamp);
  const desc = interpolate(t, [T.barco, T.barco + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rio2, T.everest2], [1, 1.06])}>
        <Cifra x={540} y={700} texto="2024" sub="un estudio" op={aparece(t, T.y2024 - 0.2)} w={340} />
        <g transform={`translate(0 ${-30 * sube})`}>
          <path d="M 80 1180 L 300 900 L 380 1180 Z" fill={ROCA} />
          <path d="M 480 1180 L 660 960 L 840 1180 Z" fill={ROCA} />
          <rect x={60} y={1180} width={820} height={60} fill="#5A4A5A" />
        </g>
        <path d="M 380 1180 Q 430 1260 480 1180" fill="#3A8AE8" opacity={aparece(t, T.arun)} />
        <Texto x={430} y={1300} size={28} color="#6AC8FF" op={aparece(t, T.arun)}>
          río Arun
        </Texto>
        <Flecha x1={430} y1={1170} x2={430} y2={1040} color={C.orange} op={aparece(t, T.canon)} />
        <Texto x={430} y={1010} size={26} color={C.orange} op={aparece(t, T.aligera)}>
          quita roca
        </Texto>
        <g opacity={aparece(t, T.barco - 0.2)} transform={`translate(860 ${1330 - 30 * desc})`}>
          <path d="M -110 0 L 110 0 L 80 50 L -80 50 Z" fill={C.red} />
          <rect x={-60} y={-50} width={50} height={50} fill="#C8A060" opacity={1 - desc} />
          <rect x={0} y={-50} width={50} height={50} fill="#C8A060" opacity={1 - desc} />
        </g>
        <rect x={700} y={1350} width={340} height={70} fill="#3A8AE8" opacity={0.5 * aparece(t, T.barco - 0.2)} />
      </Lienzo>
      <Onda t={t} d={T.rebota} x={500} y={1100} r={260} color={C.yellow} />
    </>
  );
};

// G. Cierre: el Everest sigue creciendo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.everest2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
