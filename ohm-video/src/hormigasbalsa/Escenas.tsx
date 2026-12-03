import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hormigasbalsa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Hormiga de fuego (Solenopsis invicta): ante inundaciones forma balsas en ~100 s, enganchadas
// con patas y mandíbulas; los pelos atrapan aire (flotan e impermeables); flotan semanas; la reina y las crías van al centro.
export const T = {
  inundacion: 2.33, // inundación
  balsa: 6.40, // balsa
  final: 7.71, // final
  sudamerica: 11.35, // Sudamérica
  minutos: 13.16, // minutos
  enganchan: 14.84, // enganchan
  pelitos: 19.42, // pelitos
  burbujas: 20.36, // burbujas
  flota: 22.11, // flota
  abajo: 24.44, // abajo
  semanas: 28.22, // semanas
  yp: 30.06, // ¿Y
  centro: 31.42, // centro
  larvas: 32.80, // larvas
  seco: 34.76, // seco
  eso: 36.15, // eso
  fin: 38.40, // FIN
};

const AGUA = "#3A7AAA";
const HORMIGA = "#A8381A";

// Hormiga vista desde arriba
const Hormiga: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly giro?: number; readonly color?: string }> = ({ x, y, s = 1, giro = 0, color = HORMIGA }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`}>
    {[-1, 1].map((sg) => (
      <g key={sg}>
        {[-14, 0, 14].map((dy) => (
          <line key={dy} x1={0} y1={dy} x2={sg * 26} y2={dy + 8} stroke={color} strokeWidth={3} />
        ))}
      </g>
    ))}
    <circle cx={0} cy={-22} r={9} fill={color} />
    <ellipse cx={0} cy={0} rx={7} ry={10} fill={color} />
    <ellipse cx={0} cy={22} rx={11} ry={15} fill={color} />
  </g>
);

// Balsa: disco de hormigas; `r` radio
const Balsa: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly t: number }> = ({ x, y, r, t }) => (
  <g>
    <ellipse cx={x} cy={y + 8} rx={r} ry={r * 0.35} fill="#5A1A0A" />
    {Array.from({ length: Math.round(r / 4) }, (_, i) => {
      const a = i * 2.39996;
      const d = r * 0.95 * Math.sqrt((i + 0.5) / Math.round(r / 4));
      return <Hormiga key={i} x={x + Math.cos(a) * d} y={y + Math.sin(a) * d * 0.35} s={0.5} giro={(i * 47 + t * 20) % 360} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#6A8AA8" />
    <rect x={-60} y={1100} width={1200} height={420} fill={AGUA} />
    <Balsa x={540} y={1120 + 6 * Math.sin(t * 2)} r={260} t={t} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un barco hecho de hormigas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.inundacion], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Llega una inundación al hormiguero y las hormigas de fuego forman una balsa viva + bucle abierto (dónde va la reina)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.inundacion, T.balsa], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.inundacion, T.sudamerica], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#6A8AA8" />
      <path d="M 300 1400 Q 540 1000 780 1400 Z" fill="#8A6A3A" />
      <rect x={-60} y={1400 - 320 * sube} width={1200} height={600} fill={AGUA} opacity={0.92} />
      {aparece(t, T.balsa) > 0 ? <Balsa x={540} y={1080 + 6 * Math.sin(t * 2)} r={60 + 160 * aparece(t, T.balsa)} t={t} /> : null}
      <Texto x={540} y={650} size={46} color="#0E2A4A" op={aparece(t, T.inundacion)}>
        llega una inundación
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.sudamerica} texto="dónde va la reina: al final" />
    </Lienzo>
  );
};

// C. De zonas inundables de Sudamérica: en menos de 2 minutos, miles se enganchan con patas y mandíbulas
export const Enganche: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const une = interpolate(t, [T.enganchan, T.enganchan + 1.5], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.sudamerica, T.pelitos], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1E2A1A" />
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sudamerica)}>
        Sudamérica
      </Texto>
      <Reloj x={260} y={860} r={100} frac={interpolate(t, [T.minutos, T.minutos + 2], [0, 0.6], clamp)} op={aparece(t, T.minutos)} color={C.yellow} />
      <Cifra x={720} y={880} texto="< 2 min" op={aparece(t, T.minutos)} w={420} />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 6 }, (_, c) => (
          <Hormiga key={`${r}-${c}`} x={300 + c * interpolate(une, [0, 1], [110, 82]) + (r % 2) * 40} y={1100 + r * interpolate(une, [0, 1], [110, 80])} s={1.3} giro={une * (r % 2 ? 90 : -90)} />
        )),
      )}
      <Tarjeta x={140} y={1400} w={800} h={100} op={aparece(t, T.enganchan)}>
        <Texto x={540} y={1466} size={40} color={C.yellow}>
          enganchadas con patas y mandíbulas
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. Pelitos que atrapan burbujas de aire: la balsa flota y casi no se moja; las de abajo rotan; flotan semanas
export const Burbujas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pelitos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
        <g opacity={aparece(t, T.pelitos) * (1 - aparece(t, T.flota))}>
          <Hormiga x={540} y={1060} s={9} giro={90} />
          {Array.from({ length: 30 }, (_, i) => {
            const a = (i / 30) * Math.PI * 2;
            return <line key={i} x1={540 + Math.cos(a) * 200} y1={1060 + Math.sin(a) * 110} x2={540 + Math.cos(a) * 225} y2={1060 + Math.sin(a) * 125} stroke="#E8C8A8" strokeWidth={3} />;
          })}
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <circle key={i} cx={540 + Math.cos(a) * 240} cy={1060 + Math.sin(a) * 140} r={14} fill="#FFFFFF" fillOpacity={0.6} stroke="#FFFFFF" opacity={aparece(t, T.burbujas)} />;
          })}
        </g>
        <g opacity={aparece(t, T.flota)}>
          <rect x={-60} y={560} width={1200} height={500} fill="#6A8AA8" />
          <Balsa x={540} y={1060 + 6 * Math.sin(t * 2)} r={300} t={t} />
          <path d={`M 300 1140 A 240 50 0 0 0 780 1140`} stroke={C.yellow} strokeWidth={6} fill="none" strokeDasharray="20 14" opacity={aparece(t, T.abajo)} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.pelitos)}>
          pelitos que atrapan aire
        </Texto>
        <Cifra x={540} y={1420} texto="semanas" sub="flotando" op={aparece(t, T.semanas)} />
      </Lienzo>
      <Destello t={t} d={T.burbujas} x={780} y={1060} tam={70} color={C.white} />
    </>
  );
};

// E. ¿Y la reina? En el centro, con larvas y huevos: el lugar más seco de la balsa
export const Reina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
        <circle cx={540} cy={1060} r={360} fill="#5A1A0A" />
        {Array.from({ length: 70 }, (_, i) => {
          const a = i * 2.39996;
          const d = 360 * Math.sqrt((i + 0.5) / 70);
          return d > 150 ? <Hormiga key={i} x={540 + Math.cos(a) * d * 0.95} y={1060 + Math.sin(a) * d * 0.95} s={0.9} giro={(i * 47 + t * 20) % 360} /> : null;
        })}
        <circle cx={540} cy={1060} r={150} fill="#E8C898" opacity={aparece(t, T.centro)} />
        <g opacity={aparece(t, T.centro)}>
          <Hormiga x={540} y={1040} s={2.4} color="#6A1A0A" />
        </g>
        <g opacity={aparece(t, T.larvas)}>
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse key={i} cx={540 + Math.cos(i) * 100} cy={1060 + Math.sin(i) * 100} rx={14} ry={9} fill="#FFFFFF" />
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y la reina?
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.seco)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            el lugar más seco
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.centro} x={540} y={1060} r={200} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso existe un barco hecho de hormigas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
