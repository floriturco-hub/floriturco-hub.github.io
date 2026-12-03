import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lluviadiamantes/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Gigantes de hielo (Urano y Neptuno): mantos de agua, amoníaco y metano a alta presión y miles de K;
// el metano se disocia y el carbono forma diamante que se hunde. Kraus et al. (Nature Astronomy, 2017, SLAC/LCLS, California):
// láseres sobre poliestireno (C y H) produjeron nanodiamantes.
export const T = {
  neptuno: 1.82, // Neptuno
  final: 5.31, // final
  nubes: 8.22, // nubes
  metano: 11.42, // metano
  grados: 14.11, // grados
  rompe: 16.58, // rompe
  carbono: 17.96, // carbono
  diamante: 20.44, // diamante
  hunden: 23.09, // hunden
  yp: 26.04, // ¿Y
  diecisiete: 27.86, // diecisiete
  laseres: 29.96, // láseres
  plastico: 31.67, // plástico
  formaron: 34.98, // formaron
  eso: 36.87, // eso
  fin: 38.40, // FIN
};

const ESPACIO = "#080C1E";

// Diamante pequeño (rombo facetado)
const Diamante: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -20 -8 L -10 -20 L 10 -20 L 20 -8 L 0 22 Z" fill="#D8F4FF" stroke="#FFFFFF" strokeWidth={2} />
    <path d="M -20 -8 L 20 -8 M -10 -20 L 0 -8 L 10 -20 M 0 -8 L 0 22" stroke="#9AC8E0" strokeWidth={1.5} />
  </g>
);

// Lluvia de diamantes en un rectángulo
const Lluvia: React.FC<{ readonly t: number; readonly x0: number; readonly x1: number; readonly y0: number; readonly y1: number; readonly op?: number; readonly vel?: number }> = ({ t, x0, x1, y0, y1, op = 1, vel = 80 }) => (
  <g opacity={op}>
    {Array.from({ length: 16 }, (_, i) => (
      <Diamante key={i} x={x0 + ((i * 97) % (x1 - x0))} y={y0 + ((t * vel + i * 61) % (y1 - y0))} s={0.9 + (i % 3) * 0.2} />
    ))}
  </g>
);

const Planeta: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly color: string }> = ({ x, y, r, color }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={color} />
    <ellipse cx={x} cy={y - r * 0.3} rx={r * 0.95} ry={r * 0.08} fill="#FFFFFF" opacity={0.15} />
    <ellipse cx={x} cy={y + r * 0.25} rx={r * 0.92} ry={r * 0.07} fill="#000000" opacity={0.12} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
    <Planeta x={540} y={1100} r={300} color="#3A5AD0" />
    <Lluvia t={t} x0={300} x1={780} y0={860} y1={1340} />
    <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿dónde llueven diamantes?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.neptuno], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En Neptuno y Urano podría estar lloviendo diamantes ahora mismo + bucle abierto (cómo lo comprobaron en la Tierra)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.neptuno, T.nubes], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
      <g opacity={aparece(t, T.neptuno)}>
        <Planeta x={300} y={1060} r={190} color="#3A5AD0" />
        <Texto x={300} y={1310} size={40} color={C.white}>
          Neptuno
        </Texto>
      </g>
      <g opacity={aparece(t, T.neptuno + 0.6)}>
        <Planeta x={790} y={1060} r={180} color="#7AD0D8" />
        <Texto x={790} y={1310} size={40} color={C.white}>
          Urano
        </Texto>
      </g>
      <Lluvia t={t} x0={140} x1={950} y0={880} y1={1240} op={aparece(t, T.neptuno + 1.4)} />
      <BucleAbierto t={t} d={T.final} hasta={T.nubes} texto="cómo lo comprobaron en la Tierra: al final" />
    </Lienzo>
  );
};

// C. Bajo las nubes: agua, amoníaco y metano a presión enorme y miles de grados; el metano se rompe
export const Capas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const capas = [
    { r: 420, c: "#3A5AD0", d: T.nubes },
    { r: 330, c: "#2A4AA0", d: T.nubes + 1 },
    { r: 230, c: "#1A3070", d: T.nubes + 1.6 },
    { r: 110, c: "#6A5A4A", d: T.nubes + 2.2 },
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nubes, T.carbono], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ESPACIO} />
        {capas.map((k) => (
          <path key={k.r} d={`M ${540 - k.r} 1500 A ${k.r} ${k.r} 0 0 1 ${540 + k.r} 1500 Z`} fill={k.c} opacity={aparece(t, k.d)} />
        ))}
        {t >= T.metano && (
          <g>
            {["H₂O", "NH₃", "CH₄"].map((m, i) => (
              <Texto key={m} x={300 + i * 240} y={1300} size={44} color={i === 2 ? C.yellow : C.white} op={aparece(t, T.metano - 1.2 + i * 0.5)}>
                {m}
              </Texto>
            ))}
          </g>
        )}
        {t >= T.rompe && (
          <g>
            <Texto x={680} y={1200} size={40} color={C.yellow}>
              C
            </Texto>
            {[0, 1, 2, 3].map((i) => (
              <Texto key={i} x={780 + (i % 2) * 60 + 20 * Math.sin(t * 3 + i)} y={1180 + Math.floor(i / 2) * 50} size={30} color={C.white}>
                H
              </Texto>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.nubes)}>
          {t < T.metano ? "bajo sus nubes, capas profundas" : t < T.grados ? "agua, amoníaco y metano" : t < T.rompe ? "presión enorme, miles de grados" : "el metano se rompe"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.rompe} x={720} y={1200} tam={120} color={C.yellow} />
    </>
  );
};

// D. El carbono se aprieta hasta formar cristales de diamante; pesan más y se hunden lentamente hacia el centro, como lluvia
export const Diamantes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const junta = interpolate(t, [T.carbono, T.diamante], [1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.carbono, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A3070" />
        {t < T.hunden ? (
          <g>
            {t < T.diamante &&
              Array.from({ length: 8 }, (_, i) => {
                const a = (i * Math.PI) / 4;
                return <circle key={i} cx={540 + (40 + 160 * junta) * Math.cos(a)} cy={1060 + (40 + 160 * junta) * Math.sin(a)} r={22} fill="#3A3A3A" stroke={C.grey} strokeWidth={3} />;
              })}
            {t >= T.diamante && <Diamante x={540} y={1060} s={5} />}
          </g>
        ) : (
          <g>
            <circle cx={540} cy={1520} r={160} fill="#6A5A4A" />
            <Lluvia t={t} x0={200} x1={880} y0={760} y1={1360} vel={60} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.carbono)}>
          {t < T.diamante ? "el carbono se aprieta..." : t < T.hunden ? "...y forma diamante" : "se hunden hacia el centro"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.diamante} x={540} y={1060} tam={180} color={C.white} />
      <Onda t={t} d={T.diamante} x={540} y={1060} r={260} color={C.cyan} />
    </>
  );
};

// E. ¿Y cómo lo comprobaron? 2017, California: láseres contra un plástico de carbono e hidrógeno: diamantes diminutos por un instante
export const Laser: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#141420" />
        <rect x={560} y={960} width={60} height={220} fill="#E8E0C8" opacity={aparece(t, T.plastico - 0.4)} />
        {t >= T.laseres &&
          [0, 1].map((i) => (
            <line key={i} x1={100} y1={1000 + i * 140} x2={560} y2={1060 + i * 20} stroke={C.red} strokeWidth={10} opacity={0.5 + 0.5 * Math.sin(t * 30 + i)} />
          ))}
        {t >= T.formaron && [0, 1, 2, 3, 4].map((i) => <Diamante key={i} x={660 + i * 50} y={1020 + ((i * 37) % 100)} s={0.6} />)}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.diecisiete ? "¿y cómo lo comprobaron?" : t < T.laseres ? "2017, California" : t < T.formaron ? "láseres contra plástico de carbono" : "¡diamantes diminutos!"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.formaron)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            💎 por un instante
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.laseres} x={590} y={1070} tam={160} color={C.red} />
      <Particulas t={t} d={T.formaron} x={700} y={1060} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso llueven diamantes (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
