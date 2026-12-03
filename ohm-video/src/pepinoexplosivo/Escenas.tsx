import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pepinoexplosivo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Pepinillo del diablo (Ecballium elaterium): fruto a presión; Oxford 2024 (PNAS): el tallo apunta y dispara.
export const T = {
  espana: 2.73, // España
  frutos: 4.14, // frutos
  peludos: 5.16, // peludos
  revientan: 6.91, // revientan
  final: 8.14, // final
  pepinillo: 11.20, // pepinillo
  madura: 13.24, // madura
  liquido: 14.69, // líquido
  presion: 15.93, // presión
  globo: 18.11, // globo
  oxford: 21.38, // Oxford
  disparo: 22.33, // disparo
  tallo: 26.76, // tallo
  endereza: 27.49, // endereza
  arriba: 29.13, // arriba
  suelta: 30.59, // suelta
  chorro: 31.27, // chorro
  arrastra: 32.73, // arrastra
  setenta: 34.18, // setenta
  yh: 36.07, // ¿Y
  diez: 38.04, // diez
  sombra: 39.89, // sombra
  eso: 40.80, // eso
  fin: 42.69, // FIN
};

const VERDE = "#6A9A3A";
const FONDO = "#E8E0C8";

// Fruto peludo colgando de un tallo; `ang` del tallo (grados), `hincha` 0-1, `suelto` 0-1
const Fruto: React.FC<{ readonly x: number; readonly y: number; readonly ang: number; readonly hincha: number; readonly suelto?: number; readonly t: number }> = ({ x, y, ang, hincha, suelto = 0, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M 0 0 Q -40 120 ${-10 + ang} 220`} stroke={VERDE} strokeWidth={14} fill="none" />
    <g transform={`translate(${-10 + ang + suelto * 160} ${220 - suelto * 300}) rotate(${ang * 0.8 + suelto * 40})`} opacity={1 - suelto}>
      <ellipse cx={0} cy={70} rx={48 + 12 * hincha + 2 * hincha * Math.sin(t * 8)} ry={95 + 10 * hincha} fill="#8ABA4A" />
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <line key={i} x1={50 * Math.cos(a)} y1={70 + 95 * Math.sin(a)} x2={64 * Math.cos(a)} y2={70 + 112 * Math.sin(a)} stroke="#C8E0A0" strokeWidth={4} />;
      })}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <path d="M -60 1400 Q 540 1340 1140 1400 L 1140 1520 L -60 1520 Z" fill="#B8A070" />
    <path d="M 540 1400 C 520 1200 560 1000 540 760" stroke={VERDE} strokeWidth={20} fill="none" />
    <Fruto x={540} y={900} ang={0} hincha={1} t={t} />
    <Texto x={780} y={880} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este pepino explota?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.espana], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#8ABA4A" />
    </>
  );
};

// B. Caminos de España: frutos pequeños y peludos que revientan al tocarlos + bucle abierto (hasta dónde)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rev = aparece(t, T.revientan);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.espana, T.pepinillo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <path d="M 200 1520 L 440 760 L 640 760 L 880 1520 Z" fill="#D8C8A0" />
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.espana)}>
          <Texto x={540} y={672} size={44} color={C.yellow}>
            caminos de España
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.frutos)}>
          <Fruto x={300} y={900} ang={0} hincha={aparece(t, T.peludos)} suelto={rev} t={t} />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.pepinillo} texto="hasta dónde lanza sus semillas: al final" />
      </Lienzo>
      <Particulas t={t} d={T.revientan} x={300} y={1170} n={24} color="#5A3A1A" semilla="revienta" />
    </>
  );
};

// C. Pepinillo del diablo: al madurar se llena de líquido viscoso y la presión sube, como un globo de agua estirado
export const Presion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.liquido, T.globo + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pepinillo, T.oxford], [1, 1.05])}>
        <Tarjeta x={190} y={590} w={700} h={100} op={aparece(t, T.pepinillo)}>
          <Texto x={540} y={656} size={44} color={C.yellow}>
            pepinillo del diablo
          </Texto>
        </Tarjeta>
        <g transform="translate(540 1050)">
          <ellipse cx={0} cy={0} rx={150 + 30 * p} ry={260 + 20 * p} fill="#8ABA4A" />
          <ellipse cx={0} cy={0} rx={120 + 26 * p} ry={225 + 18 * p} fill="#C8E080" opacity={aparece(t, T.liquido)} />
          {Array.from({ length: 10 }, (_, i) => (
            <ellipse key={i} cx={-60 + (i % 3) * 60} cy={-150 + Math.floor(i / 3) * 90} rx={14} ry={22} fill="#3A2A1A" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * Math.PI * 2;
            return <Flecha key={i} x1={180 * Math.cos(a) * (1 + p * 0.1)} y1={290 * Math.sin(a) * (1 + p * 0.1)} x2={230 * Math.cos(a) * (1 + p * 0.1)} y2={350 * Math.sin(a) * (1 + p * 0.1)} color="#FF6A3A" op={aparece(t, T.presion)} />;
          })}
        </g>
        <Texto x={540} y={1440} size={40} color="#FF6A3A" op={aparece(t, T.presion)}>
          la presión sube muchísimo
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.globo} x={540} y={1050} r={320} color="#FF6A3A" />
    </>
  );
};

// D. Oxford 2024, alta velocidad: el líquido pasa al tallo, que se endereza y apunta el fruto hacia arriba
export const Tallo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ang = interpolate(t, [T.endereza, T.arriba + 0.5], [0, 60], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.oxford, T.suelta], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Tarjeta x={190} y={590} w={700} h={100} op={aparece(t, T.oxford)}>
        <Texto x={540} y={656} size={40} color={C.yellow}>
          Oxford 2024: cámara lenta
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.disparo)}>
        <rect x={60} y={720} width={130} height={90} rx={12} fill="#2A2A34" />
        <circle cx={150} cy={765} r={30} fill="#5A6A9A" />
      </g>
      <Fruto x={540} y={800} ang={ang} hincha={1} t={t} />
      <g opacity={aparece(t, T.tallo)}>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={530 - 20 + ((t * 0.8 + i / 3) % 1) * 20} cy={1000 - ((t * 0.8 + i / 3) % 1) * 160} r={10} fill="#C8E080" />
        ))}
      </g>
      <Texto x={540} y={1430} size={38} color={C.white} op={aparece(t, T.arriba)}>
        el tallo apunta el fruto
      </Texto>
    </Lienzo>
  );
};

// E. El fruto se suelta: el chorro sale por el agujero y arrastra las semillas a ~70 km/h
export const Disparo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vuelo = interpolate(t, [T.suelta, T.yh], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.suelta, T.yh], [1, 1.05])}>
        <g transform={`translate(${sacudida(t, T.suelta).dx} 0)`}>
          <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
          <Fruto x={300} y={1000} ang={60} hincha={1} suelto={vuelo * 0.6} t={t} />
          {Array.from({ length: 12 }, (_, i) => {
            const k = Math.max(0, vuelo * 1.2 - i * 0.04);
            const x = 330 - k * 500 + i * 8;
            const y = 1180 - k * 500 + k * k * 300;
            return <ellipse key={i} cx={x + 800 * k} cy={y} rx={10} ry={16} fill="#3A2A1A" opacity={aparece(t, T.arrastra)} />;
          })}
          <path d={`M 330 1180 Q 600 ${900 - 100 * vuelo} 900 1100`} stroke="#C8E080" strokeWidth={14} fill="none" opacity={aparece(t, T.chorro) * (1 - vuelo * 0.5)} strokeDasharray="20 16" />
        </g>
        <g opacity={aparece(t, T.setenta)}>
          <Cifra x={540} y={740} texto="~70 km/h" sub="semillas disparadas" color="#FF6A3A" />
        </g>
      </Lienzo>
      <Destello t={t} d={T.suelta} x={330} y={1180} tam={90} color="#C8E080" />
    </>
  );
};

// F. ¿Y hasta dónde? Unos diez metros, lejos de su sombra
export const Distancia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const d = interpolate(t, [T.yh, T.diez + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yh, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#9AC8E8" />
        <rect x={-60} y={1300} width={1200} height={220} fill="#8AAA5A" />
        <g transform="translate(140 1300)">
          <path d="M 0 0 C -10 -60 20 -100 0 -160" stroke={VERDE} strokeWidth={14} fill="none" />
          <ellipse cx={0} cy={-170} rx={80} ry={40} fill={VERDE} />
          <ellipse cx={30} cy={10} rx={120} ry={18} fill="#4A6A2A" opacity={aparece(t, T.sombra)} />
        </g>
        <path d={`M 160 1150 Q 540 ${700} ${160 + 780 * d} ${1300 - 50 * (1 - d)}`} stroke="#3A2A1A" strokeWidth={5} strokeDasharray="12 12" fill="none" />
        <ellipse cx={160 + 780 * d} cy={1300} rx={14} ry={10} fill="#3A2A1A" />
        <line x1={160} y1={1360} x2={940} y2={1360} stroke={C.white} strokeWidth={5} opacity={aparece(t, T.diez)} />
        <g opacity={aparece(t, T.diez)}>
          <Cifra x={540} y={1460} texto="~10 metros" color={C.yellow} />
        </g>
        <Texto x={540} y={650} size={46} color={C.yellow} op={aparece(t, T.yh)}>
          ¿hasta dónde?
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.diez} x={940} y={1300} n={18} color="#8ABA4A" semilla="diez" />
    </>
  );
};

// G. Cierre: por eso este pepino explota (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
