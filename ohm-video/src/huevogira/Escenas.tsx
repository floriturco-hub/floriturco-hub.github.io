import { interpolate } from "remotion";
import { Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Flecha, Reloj, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/huevogira/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Huevo visto desde arriba, acostado sobre la mesa.
export const T = {
  cocido: 0.64, // cocido
  hay: 2.02, // Hay
  segundos: 3.64, // segundos
  final: 4.58, // final
  dedo: 5.94, // dedo
  pon: 6.56, // Pon
  huevo: 6.86, // huevo
  girar: 8.60, // girar
  cocido2: 9.40, // cocido
  trompo: 11.52, // trompo
  solido: 13.02, // sólido
  junto: 14.36, // junto
  crudo: 15.16, // crudo
  tambalea: 16.38, // tambalea
  liquido: 17.76, // líquido
  frena: 19.58, // frena
  truco: 20.56, // truco
  mientras: 21.60, // Mientras
  tocalo: 22.44, // tócalo
  sueltalo: 24.16, // suéltalo
  cocido3: 25.48, // cocido
  quieto: 26.22, // quieto
  crudo2: 27.02, // crudo
  vuelve: 27.34, // vuelve
  liquido2: 28.92, // líquido
  empuja: 30.82, // empuja
  asi: 32.08, // Así
  fin: 34.84, // FIN
};

const CASCARA = "#F3E3C8";

// Huevo desde arriba: ang = giro del cascarón; corte = cuánto se ve el interior; yema = giro del interior
const Huevo: React.FC<{
  readonly x: number; readonly y: number; readonly ang: number; readonly s?: number;
  readonly corte?: number; readonly yema?: number; readonly liquido?: boolean; readonly estela?: number;
}> = ({ x, y, ang, s = 1, corte = 0, yema, liquido = false, estela = 0 }) => {
  const ya = yema ?? ang;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={18} rx={160} ry={120} fill="#000" opacity={0.25} filter="url(#suave)" />
      {estela > 0
        ? [1, 2, 3].map((k) => (
            <g key={k} transform={`rotate(${ang - k * 14})`} opacity={estela * (0.25 - k * 0.06)}>
              <path d="M -150 0 C -150 -95 60 -110 160 0 C 60 110 -150 95 -150 0 Z" fill={CASCARA} />
            </g>
          ))
        : null}
      <g transform={`rotate(${ang})`}>
        <path d="M -150 0 C -150 -95 60 -110 160 0 C 60 110 -150 95 -150 0 Z" fill={CASCARA} stroke="#C9B08A" strokeWidth={4} />
        <path d="M -110 -40 C -70 -70 0 -76 50 -62" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.6} />
      </g>
      {corte > 0 ? (
        <g opacity={corte}>
          <g transform={`rotate(${ang})`}>
            <path d="M -136 0 C -136 -84 56 -98 146 0 C 56 98 -136 84 -136 0 Z" fill={liquido ? "#EAF4FF" : "#FFFFFF"} opacity={liquido ? 0.8 : 1} />
          </g>
          <g transform={`rotate(${ya})`}>
            <circle cx={0} cy={0} r={56} fill={liquido ? "#FFB52E" : "#FFC94A"} />
            <circle cx={-16} cy={-16} r={14} fill="#FFE9A0" opacity={0.7} />
            {liquido
              ? [0, 120, 240].map((a) => (
                  <path key={a} d="M 70 0 A 70 70 0 0 1 35 61" transform={`rotate(${a})`} stroke="#8FC8FF" strokeWidth={5} fill="none" strokeLinecap="round" />
                ))
              : null}
          </g>
        </g>
      ) : null}
    </g>
  );
};

const Mesa: React.FC = () => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} rx={40} fill="#6B4A32" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} d={`M -60 ${640 + i * 150} Q 540 ${610 + i * 150} 1140 ${650 + i * 150}`} stroke="#5A3C28" strokeWidth={6} fill="none" opacity={0.7} />
    ))}
  </g>
);

const Dedo: React.FC<{ readonly x: number; readonly y: number; readonly op?: number }> = ({ x, y, op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <rect x={-48} y={-520} width={96} height={520} rx={48} fill="#E8B48E" />
    <rect x={-30} y={-90} width={60} height={70} rx={24} fill="#F6D6C0" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mesa />
    <Huevo x={330} y={1050} ang={t * 260} estela={0.8} />
    <Huevo x={760} y={1050} ang={t * 90 + 8 * Math.sin(t * 6)} />
    <Texto x={540} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿crudo o cocido sin romperlo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.hay], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Se sabe en dos segundos + bucle abierto (el truco del dedo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const frac = interpolate(t, [T.segundos - 0.3, T.segundos + 1.7], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hay, T.pon], [1, 1.05])}>
        <Mesa />
        <Reloj x={540} y={1000} r={170} frac={frac} op={aparece(t, T.hay)} color={C.cyan} />
        <Texto x={540} y={1280} size={60} color={C.cyan} op={aparece(t, T.segundos)}>
          2 segundos
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.pon} texto="el truco del dedo: al final" />
      </Lienzo>
    </>
  );
};

// C. Pon el huevo de lado y hazlo girar
export const Girar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ent = interpolate(t, [T.pon, T.huevo + 0.4], [0, 1], clamp);
  const giro = Math.max(0, t - T.girar) ** 1.6 * 300;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pon, T.cocido2], [1, 1.05])}>
        <Mesa />
        <Huevo x={540} y={1050 - 200 * (1 - ent)} ang={giro} s={1.3} estela={t > T.girar ? 0.6 : 0} />
        <g opacity={aparece(t, T.girar)}>
          <path d="M 300 760 A 300 300 0 0 1 780 760" fill="none" stroke={C.yellow} strokeWidth={8} strokeLinecap="round" filter="url(#brillo)" />
          <Flecha x1={740} y1={735} x2={800} y2={790} color={C.yellow} />
        </g>
        <Texto x={540} y={1420} size={40} color={C.white} op={aparece(t, T.huevo)}>
          de lado sobre la mesa
        </Texto>
      </Lienzo>
    </>
  );
};

// D. El cocido gira rápido y estable: por dentro es sólido y todo se mueve junto
export const Cocido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ang = (t - T.cocido2) * 900;
  const corte = interpolate(t, [T.solido - 0.3, T.solido + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cocido2, T.crudo], [1, 1.05])}>
        <Mesa />
        <Texto x={540} y={660} size={56} color={C.yellow}>
          COCIDO
        </Texto>
        <Huevo x={540} y={1030} ang={ang} s={1.4} estela={1 - corte} corte={corte} />
        <Texto x={540} y={1340} size={38} color={C.white} op={aparece(t, T.cocido2 + 0.4)}>
          rápido y estable
        </Texto>
        <Texto x={540} y={1400} size={36} color={C.cyan} op={aparece(t, T.trompo)}>
          como un trompo
        </Texto>
        <Texto x={540} y={1470} size={36} color={C.yellow} op={aparece(t, T.junto)}>
          sólido: todo gira junto
        </Texto>
      </Lienzo>
    </>
  );
};

// E. El crudo gira lento y se tambalea: el líquido no sigue al cascarón y lo frena
export const Crudo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const u = t - T.crudo;
  const ang = u * 200 - u * u * 6;
  const tam = Math.sin(t * 9) * 10;
  const corte = interpolate(t, [T.liquido - 0.3, T.liquido + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.crudo, T.truco], [1, 1.05])}>
        <Mesa />
        <Texto x={540} y={660} size={56} color={C.orange}>
          CRUDO
        </Texto>
        <g transform={`translate(${tam * 1.6} ${Math.cos(t * 9) * 6})`}>
          <Huevo x={540} y={1030} ang={ang + tam} s={1.4} corte={corte} yema={ang * 0.25} liquido />
        </g>
        <Texto x={540} y={1340} size={38} color={C.white} op={aparece(t, T.crudo + 0.3)}>
          lento y se tambalea
        </Texto>
        <Texto x={540} y={1400} size={36} color={C.cyan} op={aparece(t, T.liquido)}>
          líquido: no sigue al cascarón
        </Texto>
        <Texto x={540} y={1470} size={36} color={C.red} op={aparece(t, T.frena)}>
          y lo frena
        </Texto>
      </Lienzo>
    </>
  );
};

// F. El truco del dedo: tócalo un instante para detenerlo y suéltalo enseguida
export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ang = t < T.tocalo + 0.2 ? (t - T.truco) * 500 : (T.tocalo + 0.2 - T.truco) * 500;
  const baja = interpolate(t, [T.tocalo - 0.3, T.tocalo + 0.2, T.sueltalo, T.sueltalo + 0.4], [0, 1, 1, 0], clamp);
  const { dx, dy } = sacudida(t, T.tocalo + 0.2, 10, 0.3);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco, T.cocido3], [1, 1.05])} dx={dx} dy={dy}>
        <Mesa />
        <Huevo x={540} y={1050} ang={ang} s={1.3} estela={t < T.tocalo + 0.2 ? 0.6 : 0} />
        <Dedo x={560} y={560 + 420 * baja} op={aparece(t, T.mientras)} />
        <Texto x={540} y={1360} size={40} color={C.yellow} op={aparece(t, T.tocalo)}>
          tócalo un instante...
        </Texto>
        <Texto x={540} y={1430} size={40} color={C.cyan} op={aparece(t, T.sueltalo)}>
          ...y suéltalo
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.tocalo + 0.2} x={560} y={980} r={180} color={C.yellow} />
    </>
  );
};

// G. El cocido se queda quieto; el crudo vuelve a girar solo porque el líquido sigue girando
export const Resultado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const arr = Math.max(0, t - T.vuelve);
  const angCrudo = arr * arr * 50;
  const corte = interpolate(t, [T.liquido2 - 0.3, T.liquido2 + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cocido3, T.asi], [1, 1.05])}>
        <Mesa />
        <Texto x={290} y={720} size={44} color={C.yellow}>
          COCIDO
        </Texto>
        <Huevo x={290} y={980} ang={20} s={0.95} />
        <Visto x={290} y={1180} s={50} op={aparece(t, T.quieto)} />
        <Texto x={290} y={1290} size={34} color={C.white} op={aparece(t, T.quieto)}>
          se queda quieto
        </Texto>
        <g opacity={aparece(t, T.crudo2)}>
          <Texto x={790} y={720} size={44} color={C.orange}>
            CRUDO
          </Texto>
          <Huevo x={790} y={980} ang={-20 + angCrudo} s={0.95} corte={corte} yema={-20 + angCrudo + (t - T.crudo2) * 240} liquido />
          <Texto x={790} y={1290} size={34} color={C.white} op={aparece(t, T.vuelve)}>
            ¡vuelve a girar!
          </Texto>
        </g>
        <g opacity={aparece(t, T.empuja)}>
          <Flecha x1={690} y1={1080} x2={640} y2={1000} color={C.cyan} grosor={6} />
          <Flecha x1={890} y1={880} x2={940} y2={960} color={C.cyan} grosor={6} />
          <Texto x={790} y={1400} size={32} color={C.cyan}>
            el líquido empuja el cascarón
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// H. Cierre: así sabes si está crudo o cocido (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
