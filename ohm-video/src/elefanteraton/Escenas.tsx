import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/elefanteraton/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Los elefantes tienen visión pobre y se sobresaltan con movimientos bruscos cerca de las
// patas. Huyen del zumbido de abejas africanas (King et al., 2007); vallas de colmenas en Kenia (proyecto Elephants and Bees).
export const T = {
  dibujos: 2.51, // dibujos
  final: 6.47, // final
  investigadores: 9.13, // investigadores
  aparto: 14.47, // apartó
  miedo: 15.96, // miedo
  ven: 17.75, // ven
  patas: 21.53, // patas
  sombra: 23.89, // sombra
  pelota: 25.96, // pelota
  yp: 28.00, // ¿Y
  abejas: 29.60, // abejas
  trompa: 33.16, // trompa
  kenia: 34.04, // Kenia
  colmenas: 37.02, // colmenas
  eso: 37.96, // eso
  fin: 40.00, // FIN
};

const SABANA = "#E8C88A";
const GRIS = "#8A8A9A";

const Elefante: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly dx?: number }> = ({ x, y, s = 1, dx = 0 }) => (
  <g transform={`translate(${x + dx} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={220} ry={150} fill={GRIS} />
    {[-150, -60, 60, 150].map((px) => (
      <rect key={px} x={px - 32} y={90} width={64} height={170} rx={20} fill={GRIS} />
    ))}
    <circle cx={-220} cy={-60} r={110} fill={GRIS} />
    <ellipse cx={-170} cy={-60} rx={90} ry={110} fill="#7A7A8A" />
    <path d="M -300 -40 Q -360 80 -320 200 Q -310 230 -290 210" stroke={GRIS} strokeWidth={50} fill="none" strokeLinecap="round" />
    <circle cx={-260} cy={-90} r={12} fill="#1A1A1A" />
    <path d="M -280 0 Q -250 30 -230 20" stroke="#F0F0E8" strokeWidth={14} fill="none" strokeLinecap="round" />
  </g>
);

const Raton: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={34} ry={20} fill="#6A6A72" />
    <circle cx={-30} cy={-8} r={14} fill="#6A6A72" />
    <circle cx={-32} cy={-22} r={8} fill="#E8A8B8" />
    <path d="M 34 0 Q 70 -20 90 10" stroke="#6A6A72" strokeWidth={4} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={SABANA} />
    <Elefante x={600} y={1080} s={1} dx={-20 * Math.abs(Math.sin(t * 3))} />
    <Raton x={200} y={1330} />
    <Texto x={540} y={720} size={110} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un elefante teme a un ratón?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dibujos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En los dibujos animados el elefante huye del ratoncito + bucle abierto (a qué le temen de verdad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dibujos, T.investigadores], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#F8E8F0" />
      <Elefante x={interpolate(t, [T.dibujos + 1.5, T.final], [600, 900], clamp)} y={1080} s={0.9} />
      <Raton x={240} y={1330} />
      <BucleAbierto t={t} d={T.final} hasta={T.investigadores} texto="a qué le temen de verdad: al final" />
    </Lienzo>
  );
};

// C. Lo probaron: soltaron un ratón y el elefante se apartó, pero no por miedo; ven mal y lo pequeño junto a las patas los sobresalta
export const Prueba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dx = interpolate(t, [T.aparto - 0.6, T.aparto + 0.4], [0, 120], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.investigadores, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={SABANA} />
        <g opacity={t > T.ven ? 0.6 : 1}>
          <Elefante x={620} y={1060} s={0.95} dx={dx} />
        </g>
        {t > T.ven && t < T.pelota && <rect x={-60} y={560} width={1200} height={960} fill="#1A1A2A" opacity={0.25} />}
        {t < T.pelota ? <Raton x={interpolate(t, [T.investigadores, T.aparto], [100, 360], clamp)} y={1330} /> : <circle cx={360} cy={1320} r={30} fill={C.red} />}
        <Cruz x={880} y={780} s={60} op={aparece(t, T.miedo) * (1 - aparece(t, T.ven))} />
        <Texto x={540} y={650} size={44} color="#3A2A1A" op={aparece(t, T.investigadores)}>
          {t < T.miedo ? "se apartó..." : t < T.ven ? "pero no por miedo" : t < T.pelota ? "ven mal: algo se mueve a sus pies" : "con una pelota, igual"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.sombra - 0.6) * (1 - aparece(t, T.pelota))}>
          <Texto x={540} y={1466} size={40} color={C.orange}>
            como a ti una sombra
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.aparto} x={360} y={1320} tam={100} color={C.white} />
    </>
  );
};

// E. ¿Y a qué le temen? A las abejas: les pican dentro de la trompa; en Kenia, vallas de colmenas protegen los cultivos
export const Abejas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={SABANA} />
        {t < T.kenia ? (
          <g>
            <Elefante x={interpolate(t, [T.abejas + 0.6, T.trompa], [560, 900], clamp)} y={1080} s={0.9} />
            {Array.from({ length: 8 }, (_, i) => (
              <g key={i} opacity={aparece(t, T.abejas)} transform={`translate(${200 + ((i * 53 + t * 120) % 300)} ${900 + 60 * Math.sin(t * 5 + i)})`}>
                <ellipse cx={0} cy={0} rx={14} ry={10} fill={C.yellow} />
                <line x1={-4} y1={-10} x2={-4} y2={10} stroke="#1A1A1A" strokeWidth={4} />
                <ellipse cx={0} cy={-12} rx={8} ry={6} fill="#FFFFFF" opacity={0.7} />
              </g>
            ))}
          </g>
        ) : (
          <g>
            <line x1={-60} y1={1200} x2={1140} y2={1200} stroke="#6A4A2A" strokeWidth={6} />
            {[100, 340, 580, 820, 1060].map((x) => (
              <g key={x}>
                <rect x={x - 6} y={1100} width={12} height={240} fill="#6A4A2A" />
                <rect x={x + 40} y={1150} width={90} height={70} rx={10} fill={C.yellow} opacity={aparece(t, T.colmenas - 0.6)} />
              </g>
            ))}
            <rect x={-60} y={1340} width={1200} height={180} fill="#5A9A3A" />
          </g>
        )}
        <Texto x={540} y={650} size={44} color="#3A2A1A" op={aparece(t, T.yp)}>
          {t < T.abejas ? "¿y a qué le temen?" : t < T.kenia ? "¡a las abejas!" : "vallas de colmenas"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.abejas} x={340} y={900} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso el elefante se aparta del ratón (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
