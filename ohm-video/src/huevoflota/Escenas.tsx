import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/huevoflota/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Prueba de flotación: la cáscara tiene ~7.000-17.000 poros; el huevo pierde agua y CO₂,
// la cámara de aire crece y la densidad baja de ~1,09 g/cm³ (fresco) a menos de 1 (viejo).
export const T = {
  metes: 1.96, // metes
  final: 5.53, // final
  cascara: 8.36, // cáscara
  poros: 10.84, // poros
  evapora: 13.89, // evapora
  camara: 18.47, // cámara
  fresco: 20.80, // fresco
  viejo: 23.93, // viejo
  salvavidas: 27.27, // salvavidas
  yp: 28.29, // ¿Y
  sirve: 31.83, // sirve
  comas: 35.27, // comas
  eso: 36.07, // eso
  fin: 37.53, // FIN
};

const FONDO = "#E8F0F4";
const AGUA = "#7AC8F0";

// Huevo con cámara de aire `cam` (0..1); `rot` grados; centro x,y
const Huevo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cam?: number; readonly rot?: number; readonly corte?: boolean }> = ({ x, y, s = 1, cam = 0.2, rot = 0, corte = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M 0 -120 C 70 -120 95 -20 95 30 C 95 90 50 120 0 120 C -50 120 -95 90 -95 30 C -95 -20 -70 -120 0 -120 Z" fill="#F8E8D0" stroke="#D8B898" strokeWidth={4} />
    {corte && (
      <>
        <ellipse cx={0} cy={40} rx={44} ry={44} fill={C.yellow} opacity={0.9} />
        <path d={`M ${-95 + 10} ${120 - 240 * cam * 0.5 + 60} Q 0 ${120 - 240 * cam * 0.5 + 20} ${95 - 10} ${120 - 240 * cam * 0.5 + 60} L 60 110 Q 0 125 -60 110 Z`} fill="#FFFFFF" stroke="#8AA8C8" strokeWidth={3} transform="rotate(180)" />
      </>
    )}
  </g>
);

// Vaso con agua
const Vaso: React.FC<{ readonly x: number }> = ({ x }) => (
  <g>
    <rect x={x - 150} y={900} width={300} height={500} fill={AGUA} opacity={0.5} />
    <path d={`M ${x - 160} 800 L ${x - 150} 1410 L ${x + 150} 1410 L ${x + 160} 800`} stroke="#B8C8D8" strokeWidth={8} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Vaso x={540} />
    <Huevo x={540} y={890 + 8 * Math.sin(t * 2)} s={0.9} rot={-70} />
    <Texto x={820} y={760} size={120} color={C.orange} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este huevo flota?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.metes], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. A veces se hunde y a veces sube + bucle abierto (si se queda de pie)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.metes, T.cascara], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <g transform="translate(-230 0)">
        <Vaso x={540} />
      </g>
      <g transform="translate(230 0)">
        <Vaso x={540} />
      </g>
      <Huevo x={310} y={interpolate(t, [T.metes, T.metes + 1], [760, 1330], clamp)} s={0.75} rot={-90} />
      <Huevo x={770} y={interpolate(t, [T.metes + 1, T.metes + 2], [760, 900], clamp)} s={0.75} rot={-60} />
      <BucleAbierto t={t} d={T.final} hasta={T.cascara} texto="si se queda de pie: al final" />
    </Lienzo>
  );
};

// C. La cáscara tiene miles de poros: el agua se evapora, entra aire y la cámara de aire de la base crece
export const Poros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cam = interpolate(t, [T.camara, T.camara + 2], [0.15, 0.7], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cascara, T.fresco], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2238" />
        <Huevo x={540} y={1080} s={2.6} corte={t > T.camara - 0.5} cam={cam} />
        {Array.from({ length: 18 }, (_, i) => {
          const a = (i / 18) * Math.PI * 2;
          return <circle key={i} cx={540 + Math.cos(a) * 240} cy={1080 + Math.sin(a) * 290} r={6} fill="#5A4A3A" opacity={aparece(t, T.poros)} />;
        })}
        {t > T.evapora &&
          Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI * 2 + 0.3;
            const p = ((t - T.evapora) * 0.7 + i / 6) % 1;
            return <circle key={i} cx={540 + Math.cos(a) * (250 + p * 120)} cy={1080 + Math.sin(a) * (300 + p * 120)} r={9} fill={C.cyan} opacity={1 - p} />;
          })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.cascara)}>
          {t < T.poros ? "parece sólida..." : t < T.evapora ? "miles de poros" : t < T.camara ? "sale agua, entra aire" : "la cámara de aire crece"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.poros} x={540} y={790} tam={100} color={C.yellow} />
    </>
  );
};

// D. Fresco: cámara pequeña, se hunde de lado. Viejo: tanto aire que flota, como un chaleco salvavidas
export const Flota: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fresco, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform="translate(-230 0)">
          <Vaso x={540} />
        </g>
        <g transform="translate(230 0)">
          <Vaso x={540} />
        </g>
        <Huevo x={310} y={1330} s={0.75} rot={-90} />
        <Texto x={310} y={1470} size={38} color="#2A8A3A" op={aparece(t, T.fresco)}>
          fresco
        </Texto>
        <g opacity={aparece(t, T.viejo)}>
          <Huevo x={770} y={interpolate(t, [T.viejo, T.viejo + 1.2], [1300, 890], clamp)} s={0.75} rot={-40} />
          <Texto x={770} y={1470} size={38} color={C.red}>
            viejo
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.fresco)}>
          {t < T.viejo ? "poco aire: se hunde de lado" : "mucho aire: flota"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.salvavidas} x={770} y={890} tam={110} color={C.orange} />
    </>
  );
};

// E. ¿Y si se queda de pie? Aún sirve, úsalo pronto. Si flota, mejor no te lo comas
export const DePie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const flota = t > T.comas - 1.4;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Vaso x={540} />
        <Huevo x={540} y={flota ? 900 : 1290} s={0.8} rot={flota ? -40 : 0} />
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.yp)}>
          ¿y si se queda de pie?
        </Texto>
        <Tarjeta x={190} y={1420} w={700} h={90} op={aparece(t, T.sirve - 0.6)}>
          <Texto x={540} y={1480} size={40} color={flota ? C.red : C.orange}>
            {flota ? "si flota: mejor no" : "aún sirve: úsalo pronto"}
          </Texto>
        </Tarjeta>
        {flota ? <Cruz x={860} y={900} s={60} op={aparece(t, T.comas - 1.4)} /> : <Visto x={860} y={1100} s={60} op={aparece(t, T.sirve)} />}
      </Lienzo>
      <Onda t={t} d={T.comas - 1.4} x={540} y={900} r={260} color={C.red} />
    </>
  );
};

// F. Cierre: por eso este huevo flota (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
