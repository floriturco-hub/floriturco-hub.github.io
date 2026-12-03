import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/capullo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Metamorfosis: histólisis, discos imaginales; memoria que cruza la metamorfosis (Blackiston et al., 2008).
export const T = {
  oruga: 1.96, // oruga
  encierra: 2.54, // encierra
  mariposa: 4.73, // mariposa
  alas: 5.46, // alas
  final: 8.07, // final
  suelta: 11.31, // suelta
  digieren: 12.26, // digieren
  musculos: 14.69, // músculos
  deshacen: 15.82, // deshacen
  liquido: 18.91, // líquido
  pero: 19.67, // Pero
  celulas: 23.71, // células
  discos: 25.38, // discos
  ala: 27.42, // ala
  antena: 28.91, // antena
  ahora: 29.67, // Ahora
  construyen: 32.47, // construyen
  yq: 34.16, // ¿Y
  entrenaron: 36.44, // entrenaron
  olor: 38.11, // olor
  polillas: 39.42, // polillas
  eso: 41.27, // Eso
  fin: 43.49, // FIN
};

const FONDO = "#1E3A2A";
const CRIS = "#8AA05A";

const Oruga: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly op?: number }> = ({ x, y, t, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {Array.from({ length: 7 }, (_, i) => (
      <circle key={i} cx={-150 + i * 50} cy={-12 * Math.abs(Math.sin(t * 3 + i * 0.6))} r={32} fill={i % 2 ? "#7ACA4A" : "#5AAA3A"} />
    ))}
    <circle cx={190} cy={-10} r={38} fill="#5AAA3A" />
    <circle cx={205} cy={-20} r={7} fill="#1A1A1A" />
  </g>
);

const Mariposa: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly op?: number }> = ({ x, y, t, s = 1, op = 1 }) => {
  const a = 0.6 + 0.4 * Math.abs(Math.sin(t * 5));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      {[-1, 1].map((l) => (
        <g key={l} transform={`scale(${l * a} 1)`}>
          <path d="M 0 0 C 60 -140 200 -120 160 -20 C 140 30 60 20 0 0 Z" fill="#F08A2A" stroke="#1A1A1A" strokeWidth={6} />
          <path d="M 0 0 C 40 60 140 120 110 40 C 90 10 40 10 0 0 Z" fill="#E06A1A" stroke="#1A1A1A" strokeWidth={6} />
        </g>
      ))}
      <ellipse cx={0} cy={10} rx={12} ry={60} fill="#1A1A1A" />
      <path d="M -4 -45 q -20 -40 -40 -50 M 4 -45 q 20 -40 40 -50" stroke="#1A1A1A" strokeWidth={4} fill="none" />
    </g>
  );
};

// Crisálida colgando; `sopa` 0-1 muestra el interior líquido
const Crisalida: React.FC<{ readonly t: number; readonly sopa: number; readonly discos?: number }> = ({ t, sopa, discos = 0 }) => (
  <g transform={`translate(540 ${1000 + 6 * Math.sin(t)})`}>
    <line x1={0} y1={-420} x2={0} y2={-300} stroke="#6A5A3A" strokeWidth={10} />
    <path d="M 0 -300 C 170 -260 170 260 0 330 C -170 260 -170 -260 0 -300 Z" fill={CRIS} stroke="#5A6A3A" strokeWidth={8} />
    <path d="M 0 -270 C 140 -230 140 230 0 300 C -140 230 -140 -230 0 -270 Z" fill="#B8C870" opacity={sopa} />
    {Array.from({ length: 10 }, (_, i) => (
      <circle key={i} cx={-70 + ((i * 47) % 140)} cy={-200 + ((i * 83 + t * 30) % 400)} r={10} fill="#D8E098" opacity={sopa * 0.8} />
    ))}
    {[[-60, -120], [60, -120], [-60, 40], [60, 40], [-30, -220], [30, -220], [0, 180]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={18} fill="#FF8A2A" opacity={discos} filter="url(#brillo)" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Crisalida t={t} sopa={0} />
    <Texto x={540} y={1050} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿qué pasa dentro del capullo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.oruga], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color="#F08A2A" />
    </>
  );
};

// B. Una oruga se encierra y sale una mariposa con alas, patas largas y otra boca + bucle abierto (sopa)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.oruga, T.suelta], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Oruga x={540} y={1300} t={t} s={0.9} op={aparece(t, T.oruga) * (1 - aparece(t, T.encierra))} />
      <g opacity={aparece(t, T.encierra) * (1 - aparece(t, T.mariposa))}>
        <Crisalida t={t} sopa={0} />
      </g>
      <Mariposa x={540} y={1000} t={t} s={1.4} op={aparece(t, T.mariposa)} />
      <Texto x={540} y={1380} size={36} color={C.white} op={aparece(t, T.alas)}>
        alas, patas largas y otra boca
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.suelta} texto="lo que sobrevive a la sopa: al final" />
    </Lienzo>
  );
};

// C. Suelta enzimas que digieren gran parte de su cuerpo: músculos y órganos se deshacen, casi un líquido
export const Sopa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.suelta, T.pero], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Crisalida t={t} sopa={interpolate(t, [T.deshacen, T.liquido + 0.5], [0, 1], clamp)} />
        <g opacity={1 - aparece(t, T.deshacen)}>
          <Oruga x={540} y={1000} t={t} s={0.55} />
        </g>
        <Tarjeta x={240} y={600} w={600} h={100} op={aparece(t, T.digieren)}>
          <Texto x={540} y={666} size={42} color={C.yellow}>
            se digiere a sí misma
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1430} size={40} color={C.white} op={aparece(t, T.liquido)}>
          ¡casi un líquido!
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.deshacen} x={540} y={1000} n={22} color="#D8E098" semilla="sopa" />
    </>
  );
};

// D. Pero no todo se disuelve: grupitos de células dormidas, discos imaginales, uno por ala, pata y antena
export const Discos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.ahora], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Crisalida t={t} sopa={1} discos={aparece(t, T.celulas)} />
        <Tarjeta x={240} y={600} w={600} h={100} op={aparece(t, T.discos)}>
          <Texto x={540} y={666} size={42} color="#FF8A2A">
            discos imaginales
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.ala)}>
          <Texto x={180} y={1420} size={36} color={C.white}>
            ala
          </Texto>
        </g>
        <g opacity={aparece(t, T.ala + 0.6)}>
          <Texto x={540} y={1420} size={36} color={C.white}>
            pata
          </Texto>
        </g>
        <g opacity={aparece(t, T.antena)}>
          <Texto x={900} y={1420} size={36} color={C.white}>
            antena
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.celulas} x={540} y={980} tam={90} color="#FF8A2A" />
    </>
  );
};

// E. Esas células usan la sopa como alimento y construyen el cuerpo nuevo
export const Construye: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.construyen, T.yq], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ahora, T.yq], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Crisalida t={t} sopa={1 - k * 0.6} discos={1 - k} />
        <Mariposa x={540} y={1000} t={0} s={0.3 + 0.5 * k} op={k} />
        <Texto x={540} y={650} size={42} color={C.yellow} op={aparece(t, T.ahora)}>
          la sopa es su alimento
        </Texto>
        <Texto x={540} y={1430} size={40} color={C.white} op={aparece(t, T.construyen)}>
          construyen el cuerpo nuevo
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.construyen} x={540} y={1000} r={300} color="#F08A2A" />
    </>
  );
};

// F. ¿Y qué más sobrevive? 2008: orugas entrenadas para evitar un olor; de polillas seguían evitándolo
export const Memoria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yq, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yq)}>
          ¿y qué más sobrevive?
        </Texto>
        <Oruga x={300} y={1000} t={t} s={0.55} op={aparece(t, T.entrenaron)} />
        <g opacity={aparece(t, T.olor)}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${560 + i * 30} ${880 + i * 50} q 30 -20 60 0 t 60 0`} stroke="#C8A0E0" strokeWidth={6} fill="none" opacity={0.6 + 0.3 * Math.sin(t * 3 + i)} />
          ))}
          <Texto x={700} y={1060} size={34} color="#C8A0E0">
            olor
          </Texto>
        </g>
        <g opacity={aparece(t, T.polillas)}>
          <Mariposa x={300} y={1280} t={t} s={0.6} />
          <Visto x={760} y={1280} s={50} op={1} />
          <Texto x={540} y={1450} size={36} color={C.white}>
            ¡la memoria sobrevive!
          </Texto>
        </g>
      </Lienzo>
      <Particulas t={t} d={T.polillas} x={300} y={1280} n={18} color="#F08A2A" semilla="memoria" />
    </>
  );
};

// G. Cierre: eso es lo que pasa dentro del capullo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
