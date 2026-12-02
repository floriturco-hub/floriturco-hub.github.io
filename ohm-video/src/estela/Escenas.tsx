import { interpolate, random } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estela/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Estelas de condensación: vapor del escape que se congela sobre núcleos de hollín (~−40 °C).
export const T = {
  rayas: 0.73, // rayas
  avion: 2.18, // avión
  linea: 3.56, // línea
  final: 5.31, // final
  humo: 10.47, // humo
  motores: 11.20, // motores
  vapor: 13.82, // vapor
  hollin: 15.89, // hollín
  diez: 16.73, // diez
  cuarenta: 19.13, // cuarenta
  enfria: 21.45, // enfría
  pega: 22.62, // pega
  cristales: 24.66, // cristales
  nube: 26.18, // nube
  vaho: 27.49, // vaho
  duran2: 30.33, // duran
  seco: 32.44, // seco
  segundos2: 34.40, // segundos
  humedo: 35.64, // húmedo
  horas2: 38.04, // horas
  eso: 38.76, // Eso
  fin: 40.80, // FIN
};

const CIELO = "#2A5AA8";

const Avion: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 0 Q -80 -14 60 -12 Q 100 -8 110 0 Q 100 8 60 12 Q -80 14 -90 0 Z" fill="#F4F4F8" />
    <path d="M 0 -10 L -40 -70 L -10 -70 L 40 -10 Z M 0 10 L -40 70 L -10 70 L 40 10 Z" fill="#D8D8E8" />
    <path d="M -80 -6 L -100 -40 L -70 -40 L -60 -6 Z" fill="#D8D8E8" />
  </g>
);

// Estela: de x0 a x1 en y, ancho w, opacidad op
const Estela: React.FC<{ readonly x0: number; readonly x1: number; readonly y: number; readonly w?: number; readonly op?: number }> = ({ x0, x1, y, w = 14, op = 1 }) => (
  <g opacity={op}>
    <line x1={x0} y1={y - 8} x2={x1} y2={y - 8} stroke="#FFFFFF" strokeWidth={w} strokeLinecap="round" opacity={0.8} />
    <line x1={x0} y1={y + 8} x2={x1} y2={y + 8} stroke="#FFFFFF" strokeWidth={w} strokeLinecap="round" opacity={0.8} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} opacity={0.6} />
    <Estela x0={60} x1={760 + 30 * Math.sin(t)} y={1000} />
    <Avion x={820 + 30 * Math.sin(t)} y={1000} s={0.9} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿qué son estas rayas blancas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.avion], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFFFFF" />
    </>
  );
};

// B. Un avión pasa y deja una línea blanca + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.avion, T.humo], [100, 980], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.avion, T.humo], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} opacity={0.6} />
      <Estela x0={60} x1={x - 90} y={1050} op={aparece(t, T.linea - 0.3)} />
      <Avion x={x} y={1050} />
      <BucleAbierto t={t} d={T.final} hasta={T.humo} texto="por qué unas duran horas: al final" />
    </Lienzo>
  );
};

// C. No es humo: los motores sueltan gases calientes con vapor de agua y partículas de hollín
export const Motor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.humo, T.diez], [1, 1.05])}>
      <g opacity={aparece(t, T.humo)}>
        <Texto x={540} y={680} size={40} color={C.white}>
          humo
        </Texto>
        <Cruz x={540} y={665} s={50} />
      </g>
      <g opacity={aparece(t, T.motores - 0.1)} transform="translate(780 1000)">
        <rect x={-160} y={-90} width={300} height={180} rx={90} fill="#C8C8D8" />
        <ellipse cx={-160} cy={0} rx={30} ry={90} fill="#5A5A6C" />
      </g>
      {new Array(24).fill(0).map((_, i) => {
        const u = (t * 0.8 + random(`m${i}`)) % 1;
        const hollin = i % 3 === 0;
        return (
          <circle
            key={i}
            cx={600 - u * 480}
            cy={1000 + (random(`my${i}`) - 0.5) * 140 * (0.4 + u)}
            r={hollin ? 8 : 12}
            fill={hollin ? "#1A1A1A" : "#6AC8FF"}
            opacity={(hollin ? aparece(t, T.hollin) : aparece(t, T.vapor)) * (1 - u * 0.5)}
          />
        );
      })}
      <Texto x={300} y={1240} size={32} color="#6AC8FF" op={aparece(t, T.vapor)}>
        vapor de agua
      </Texto>
      <Texto x={300} y={1300} size={32} color={C.grey} op={aparece(t, T.hollin)}>
        + hollín diminuto
      </Texto>
    </Lienzo>
  );
};

// D. A 10 km, unos −40 °C: el vapor se enfría, se pega al hollín y se congela en cristales de hielo
export const Frio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hielo = aparece(t, T.cristales);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.diez, T.nube], [1, 1.05])}>
        <Cifra x={300} y={760} texto="10 km" op={aparece(t, T.diez - 0.2)} w={340} />
        <Cifra x={780} y={760} texto="−40 °C" op={aparece(t, T.cuarenta - 0.2)} color="#BFE8FF" w={360} />
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 220 + i * 160;
          const pegado = aparece(t, T.pega + i * 0.1);
          return (
            <g key={i}>
              <circle cx={x} cy={1100} r={10} fill="#1A1A1A" opacity={aparece(t, T.enfria)} />
              <circle cx={x + 40 * (1 - pegado)} cy={1100 - 40 * (1 - pegado)} r={14} fill="#6AC8FF" opacity={aparece(t, T.enfria) * (1 - hielo)} />
              <g opacity={hielo} transform={`translate(${x} 1100)`}>
                {[0, 1, 2].map((k) => (
                  <line key={k} x1={-36} y1={0} x2={36} y2={0} stroke="#E8F6FF" strokeWidth={8} strokeLinecap="round" transform={`rotate(${k * 60})`} />
                ))}
              </g>
            </g>
          );
        })}
        <Texto x={540} y={1300} size={34} color={C.white} op={aparece(t, T.pega)}>
          el vapor se pega al hollín
        </Texto>
        <Texto x={540} y={1380} size={36} color="#E8F6FF" op={hielo}>
          y se congela: cristales de hielo
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cristales} x={540} y={1100} tam={80} color="#E8F6FF" />
    </>
  );
};

// E. Es una nube artificial, como el vaho de tu boca en invierno
export const Nube: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nube, T.duran2], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={500} fill={CIELO} opacity={0.6} />
      <Estela x0={80} x1={900} y={800} w={24} op={aparece(t, T.nube - 0.1)} />
      <Texto x={540} y={720} size={36} color={C.white} op={aparece(t, T.nube)}>
        una nube artificial
      </Texto>
      <g opacity={aparece(t, T.vaho - 0.2)}>
        <Persona x={360} y={1360} s={1} />
        {[0, 1, 2].map((i) => {
          const u = (t * 0.7 + i / 3) % 1;
          return <circle key={i} cx={440 + u * 260} cy={1170 - u * 40} r={30 + 50 * u} fill="#FFFFFF" opacity={0.5 * (1 - u)} />;
        })}
        <Texto x={760} y={1300} size={32} color={C.white}>
          como tu vaho
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. Si el aire está seco, se evaporan en segundos; si está húmedo, la estela crece y dura horas
export const Duracion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const seca = interpolate(t, [T.segundos2, T.segundos2 + 1], [1, 0.1], clamp);
  const crece = interpolate(t, [T.horas2 - 0.4, T.horas2 + 1.2], [14, 70], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.duran2, T.eso], [1, 1.06])}>
        <rect x={-60} y={620} width={1200} height={820} fill={CIELO} opacity={0.6} />
        <g opacity={aparece(t, T.seco)}>
          <Estela x0={120} x1={820} y={820} op={seca} />
          <Avion x={900} y={820} s={0.7} />
          <Texto x={540} y={940} size={34} color="#FFE8A0">
            aire seco: segundos
          </Texto>
        </g>
        <g opacity={aparece(t, T.humedo)}>
          <Estela x0={120} x1={820} y={1180} w={crece} op={0.9} />
          <Avion x={900} y={1180} s={0.7} />
          <Texto x={540} y={1360} size={34} color="#BFE8FF">
            aire húmedo: horas
          </Texto>
        </g>
      </Lienzo>
      <Particulas t={t} d={T.segundos2} x={500} y={820} n={16} semilla="es" velocidad={160} gravedad={0} vida={0.9} duracion={0.4} colores={["#FFFFFF"]} />
    </>
  );
};

// G. Cierre: eso son estas rayas blancas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
