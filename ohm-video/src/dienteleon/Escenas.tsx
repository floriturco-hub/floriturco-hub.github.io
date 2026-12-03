import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/dienteleon/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Vilano del diente de león: anillo de vórtice separado (Cummins et al., Nature 2018, Edimburgo).
export const T = {
  soplido: 2.62, // soplido
  diente: 4.07, // diente
  kilometros: 6.84, // kilómetros
  final: 8.22, // final
  cada: 11.13, // Cada
  penacho: 12.36, // penacho
  cien: 13.16, // cien
  paraguas: 15.20, // paraguas
  noventa: 17.02, // noventa
  parece: 18.91, // Parece
  cerrada: 21.82, // cerrada
  edimburgo: 24.36, // Edimburgo
  tunel: 26.55, // túnel
  humo: 27.42, // humo
  descrito: 29.56, // descrito
  ya: 30.40, // ¿Y
  pasa: 31.90, // pasa
  remolino: 34.04, // remolino
  quieto: 36.00, // quieto
  frena: 38.18, // frena
  cuatro: 39.20, // cuatro
  eso: 42.22, // eso
  fin: 44.22, // FIN
};

const CIELO = "#3A6AA8";

// Semilla con vilano; `s` escala, `n` filamentos
const Semilla: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly n?: number; readonly op?: number }> = ({ x, y, s = 1, n = 24, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <line x1={0} y1={0} x2={0} y2={120} stroke="#E8E0D0" strokeWidth={3} />
    <ellipse cx={0} cy={135} rx={6} ry={18} fill="#8A6A3A" />
    {Array.from({ length: n }, (_, i) => {
      const a = Math.PI + (i / (n - 1)) * Math.PI;
      return <line key={i} x1={0} y1={0} x2={80 * Math.cos(a)} y2={30 * Math.sin(a) - 10} stroke={C.white} strokeWidth={2} />;
    })}
  </g>
);

const Flor: React.FC<{ readonly x: number; readonly y: number; readonly quedan: number }> = ({ x, y, quedan }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 0 0 Q -20 200 0 420" stroke="#5A8A3A" strokeWidth={12} fill="none" />
    <circle cx={0} cy={0} r={150} fill="#F4F4F4" opacity={0.25 * quedan} />
    {Array.from({ length: 40 }, (_, i) => {
      const a = (i / 40) * Math.PI * 2;
      return i / 40 < quedan ? <line key={i} x1={0} y1={0} x2={150 * Math.cos(a)} y2={150 * Math.sin(a)} stroke={C.white} strokeWidth={3} opacity={0.8} /> : null;
    })}
    <circle cx={0} cy={0} r={20} fill="#8A7A4A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <Flor x={300} y={1100} quedan={0.6} />
    <Semilla x={720 + 20 * Math.sin(t)} y={860 + 15 * Math.cos(t)} s={1.3} />
    <Texto x={720} y={1250} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo vuela tan lejos esta semilla?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.soplido], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Un soplido y salen volando; algunas viajan kilómetros + bucle abierto (anillo de aire)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sopla = interpolate(t, [T.soplido, T.diente + 1], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.soplido, T.cada], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <Flor x={300} y={1100} quedan={1 - sopla * 0.7} />
      {Array.from({ length: 8 }, (_, i) => {
        const k = Math.max(0, sopla - i * 0.05);
        return <Semilla key={i} x={300 + k * (500 + i * 40)} y={1100 - k * (250 + i * 30) + 20 * Math.sin(t * 2 + i)} s={0.5} op={k > 0 ? 1 : 0} />;
      })}
      <Tarjeta x={290} y={1360} w={500} h={100} op={aparece(t, T.kilometros)}>
        <Texto x={540} y={1426} size={42} color={C.yellow}>
          ¡kilómetros!
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.cada} texto="el anillo de aire que la sostiene: al final" />
    </Lienzo>
  );
};

// C. Penacho de ~100 filamentos finísimos, un paraguas casi vacío: más del 90 % es aire
export const Penacho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cada, T.parece], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Semilla x={540} y={900} s={3.2} n={Math.round(interpolate(t, [T.penacho, T.cien + 0.6], [8, 40], clamp))} />
        <g opacity={aparece(t, T.cien)}>
          <Cifra x={540} y={700} texto="~100" sub="filamentos" color={C.white} />
        </g>
        <Texto x={540} y={1430} size={40} color={C.cyan} op={aparece(t, T.paraguas)}>
          un paraguas casi vacío
        </Texto>
        <Tarjeta x={290} y={1250} w={500} h={110} op={aparece(t, T.noventa)}>
          <Texto x={540} y={1322} size={50} color={C.yellow}>
            +90 % aire
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.noventa} x={540} y={1300} tam={80} color={C.yellow} />
    </>
  );
};

// D. Parece un paracaídas, pero no tiene tela cerrada. 2018, Edimburgo: túnel de viento con humo, algo nunca descrito
export const Tunel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tun = aparece(t, T.edimburgo);
  return (
    <Lienzo zoom={interpolate(t, [T.parece, T.ya], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <g opacity={1 - tun}>
        <path d="M 340 900 Q 540 700 740 900 Z" fill="#E25A5A" />
        {[360, 450, 540, 630, 720].map((x) => (
          <line key={x} x1={x} y1={890} x2={540} y2={1130} stroke={C.white} strokeWidth={3} />
        ))}
        <rect x={510} y={1130} width={60} height={70} rx={10} fill="#5A5A6A" />
        <Texto x={540} y={1330} size={40} color={C.white} op={aparece(t, T.cerrada)}>
          un paracaídas necesita tela cerrada
        </Texto>
      </g>
      <g opacity={tun}>
        <Tarjeta x={190} y={600} w={700} h={100}>
          <Texto x={540} y={666} size={42} color={C.yellow}>
            Edimburgo, 2018
          </Texto>
        </Tarjeta>
        <rect x={120} y={780} width={840} height={560} rx={20} fill="#1A2A3A" stroke="#8AA0B8" strokeWidth={8} opacity={aparece(t, T.tunel)} />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M ${200 + i * 110} 1320 q ${10 * Math.sin(t * 2 + i)} -150 0 -300`} stroke="#C8D0D8" strokeWidth={6} fill="none" opacity={aparece(t, T.humo) * 0.6} />
        ))}
        <Semilla x={540} y={960} s={1.6} op={aparece(t, T.tunel)} />
        <Texto x={540} y={1430} size={38} color={C.cyan} op={aparece(t, T.descrito)}>
          algo que nadie había descrito
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. ¿Y el anillo? El aire entre filamentos forma encima un remolino anular que se queda quieto: la frena, 4 veces más eficiente
export const Anillo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const r = aparece(t, T.remolino);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ya, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A2A3A" />
        <Semilla x={540} y={1060} s={2.2} />
        {Array.from({ length: 6 }, (_, i) => {
          const k = (t * 0.8 + i / 6) % 1;
          return <circle key={i} cx={420 + i * 48} cy={1400 - k * 400} r={6} fill={C.cyan} opacity={aparece(t, T.pasa) * (1 - k)} />;
        })}
        <g opacity={r}>
          {[-1, 1].map((lado) => (
            <g key={lado} transform={`translate(${540 + lado * 110} 880)`}>
              <ellipse cx={0} cy={0} rx={70} ry={50} fill="none" stroke={C.cyan} strokeWidth={8} opacity={0.8} />
              <circle cx={70 * Math.cos(t * 4 * lado)} cy={50 * Math.sin(t * 4 * lado)} r={12} fill={C.cyan} />
            </g>
          ))}
        </g>
        <Texto x={540} y={650} size={42} color={C.yellow} op={aparece(t, T.ya)}>
          ¿y el anillo?
        </Texto>
        <Texto x={540} y={760} size={36} color={C.cyan} op={aparece(t, T.quieto)}>
          un remolino que se queda quieto
        </Texto>
        <g opacity={aparece(t, T.cuatro)}>
          <Cifra x={540} y={1400} texto="×4" sub="más eficiente que un paracaídas" color={C.yellow} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.remolino} x={540} y={880} r={260} color={C.cyan} />
      <Particulas t={t} d={T.cuatro} x={540} y={1380} n={18} color={C.yellow} semilla="vilano" />
    </>
  );
};

// F. Cierre: por eso vuela tan lejos esta semilla (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
