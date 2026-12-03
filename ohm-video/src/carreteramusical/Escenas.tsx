import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/carreteramusical/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Carreteras musicales: frecuencia = velocidad / separación de ranuras; la de Lancaster (California) sonaba desafinada.
export const T = {
  carreteras: 2.76, // carreteras
  cancion: 5.67, // canción
  final: 6.69, // final
  ranuras: 9.82, // ranuras
  rueda: 12.22, // rueda
  vibra: 14.11, // vibra
  juntas: 16.07, // juntas
  aguda: 19.42, // aguda
  grave: 22.04, // grave
  melodia: 24.66, // melodía
  diseno: 27.53, // diseñó
  sube: 30.04, // sube
  yp: 31.13, // ¿Y
  california: 32.51, // California
  mal: 34.76, // mal
  asi: 37.96, // Así
  fin: 40.22, // FIN
};

const CIELO = "#E8C090";
const ASFALTO = "#3A3A40";

// Asfalto con ranuras: separación que depende de la posición (`sep(x)`)
const Ranuras: React.FC<{ readonly y: number; readonly sep: (i: number) => number; readonly dx?: number; readonly op?: number }> = ({ y, sep, dx = 0, op = 1 }) => {
  const xs: number[] = [];
  let x = -60 - (dx % 400);
  let i = 0;
  while (x < 1200) {
    xs.push(x);
    x += sep(i++);
  }
  return (
    <g opacity={op}>
      {xs.map((xx, k) => (
        <rect key={k} x={xx} y={y} width={6} height={60} fill="#1A1A1E" />
      ))}
    </g>
  );
};

const Coche: React.FC<{ readonly x: number; readonly y: number; readonly vib?: number; readonly t: number }> = ({ x, y, vib = 0, t }) => (
  <g transform={`translate(${x} ${y + vib * 4 * Math.sin(t * 60)})`}>
    <path d="M -160 -30 L -130 -90 L 60 -90 L 110 -40 L 170 -30 L 170 20 L -160 20 Z" fill="#D83A3A" />
    <rect x={-110} y={-80} width={70} height={40} fill="#AED6FF" />
    <rect x={-20} y={-80} width={60} height={40} fill="#AED6FF" />
    <circle cx={-90} cy={20} r={34} fill="#1A1A1A" />
    <circle cx={110} cy={20} r={34} fill="#1A1A1A" />
  </g>
);

const Nota: React.FC<{ readonly x: number; readonly y: number; readonly op?: number; readonly color?: string }> = ({ x, y, op = 1, color = C.yellow }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={22} ry={16} fill={color} transform="rotate(-20)" />
    <rect x={16} y={-80} width={8} height={80} fill={color} />
    <path d="M 24 -80 q 30 10 26 40" fill="none" stroke={color} strokeWidth={8} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1200} width={1200} height={320} fill={ASFALTO} />
    <Ranuras y={1300} sep={(i) => 30 + 20 * (i % 4)} dx={t * 300} />
    <Coche x={540} y={1260} t={t} vib={1} />
    {[0, 1, 2].map((i) => (
      <Nota key={i} x={300 + i * 220} y={1000 - 40 * ((t + i * 0.4) % 1)} op={0.8} />
    ))}
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿puede una carretera tocar música?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.carreteras], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. En algunas carreteras, a la velocidad justa, suena una canción + bucle abierto (una desafinada)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.carreteras, T.ranuras], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <BucleAbierto t={t} d={T.final} hasta={T.ranuras} texto="una que sonaba desafinada: al final" />
    </Lienzo>
  );
};

// C. Ranuras talladas en el asfalto: cada vez que la rueda pasa sobre una, el coche vibra
export const Ranura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.rueda, T.juntas], [-40, 1100], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ranuras, T.juntas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A1A20" />
        <rect x={-60} y={1000} width={1200} height={300} fill={ASFALTO} />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={40 + i * 140} y={1000} width={40} height={60} fill="#0E0E10" opacity={aparece(t, T.ranuras)} />
        ))}
        <g opacity={aparece(t, T.rueda)}>
          <circle cx={x} cy={900 + (Math.abs(((x - 60) % 140) - 70) < 25 ? 12 : 0)} r={100} fill="#1A1A1A" stroke="#5A5A5A" strokeWidth={14} />
        </g>
        <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.ranuras)}>
          ranuras en el asfalto
        </Texto>
        <Tarjeta x={190} y={1360} w={700} h={100} op={aparece(t, T.vibra)}>
          <Texto x={540} y={1426} size={42} color={C.yellow}>
            el coche vibra
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// D. Ranuras juntas: vibraciones rápidas, nota aguda; separadas, grave; cambiando la distancia, una melodía
export const Notas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.juntas, T.diseno], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A1A20" />
        <rect x={-60} y={880} width={1200} height={80} fill={ASFALTO} opacity={aparece(t, T.juntas)} />
        <Ranuras y={890} sep={() => 22} op={aparece(t, T.juntas)} />
        <path d={`M -60 820 ${Array.from({ length: 60 }, (_, i) => `L ${-60 + i * 20} ${820 + 30 * Math.sin(i * 1.6)}`).join(" ")}`} fill="none" stroke={C.yellow} strokeWidth={4} opacity={aparece(t, T.aguda)} />
        <Texto x={900} y={760} size={40} color={C.yellow} op={aparece(t, T.aguda)}>
          aguda
        </Texto>
        <rect x={-60} y={1180} width={1200} height={80} fill={ASFALTO} opacity={aparece(t, T.grave)} />
        <Ranuras y={1190} sep={() => 80} op={aparece(t, T.grave)} />
        <path d={`M -60 1120 ${Array.from({ length: 60 }, (_, i) => `L ${-60 + i * 20} ${1120 + 30 * Math.sin(i * 0.45)}`).join(" ")}`} fill="none" stroke={C.cyan} strokeWidth={4} opacity={aparece(t, T.grave)} />
        <Texto x={900} y={1080} size={40} color={C.cyan} op={aparece(t, T.grave)}>
          grave
        </Texto>
        <g opacity={aparece(t, T.melodia)}>
          {[0, 1, 2, 3, 4].map((i) => (
            <Nota key={i} x={180 + i * 180} y={1440 - [40, 90, 20, 120, 60][i]} />
          ))}
        </g>
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.juntas)}>
          más juntas = más agudo
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.melodia} x={540} y={1380} tam={80} color={C.yellow} />
    </>
  );
};

// E. Solo suena bien a la velocidad de diseño: más rápido, la canción sube de tono
export const Velocidad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const v = interpolate(t, [T.sube - 1, T.sube + 0.5], [1, 2], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.diseno, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <rect x={-60} y={1200} width={1200} height={320} fill={ASFALTO} />
      <Ranuras y={1300} sep={(i) => 30 + 20 * (i % 4)} dx={t * 300 * v} />
      <Coche x={540} y={1260} t={t} vib={1} />
      <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.diseno)}>
        solo a la velocidad justa
      </Texto>
      <g opacity={aparece(t, T.sube)}>
        {[0, 1, 2].map((i) => (
          <Nota key={i} x={360 + i * 160} y={1020 - i * 70} color="#FF8A5A" />
        ))}
        <Texto x={540} y={1460} size={36} color="#FF8A5A">
          más rápido: sube de tono
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. ¿Y la desafinada? En California, ranuras mal medidas: la canción sonaba irreconocible
export const Desafinada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#E8B070" />
        <rect x={-60} y={1200} width={1200} height={320} fill={ASFALTO} />
        <Ranuras y={1300} sep={(i) => 20 + ((i * 37) % 70)} dx={t * 200} />
        <Texto x={540} y={650} size={44} color="#5A2A0A" op={aparece(t, T.yp)}>
          ¿y la desafinada?
        </Texto>
        <Tarjeta x={190} y={740} w={700} h={100} op={aparece(t, T.california)}>
          <Texto x={540} y={806} size={42} color={C.white}>
            California
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.mal)}>
          {[0, 1, 2].map((i) => (
            <Nota key={i} x={320 + i * 200} y={1060 + 40 * Math.sin(t * 7 + i * 2)} color="#7A3A1A" />
          ))}
          <Cruz x={880} y={960} s={60} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.mal} x={540} y={1060} r={220} color="#7A3A1A" />
    </>
  );
};

// G. Cierre: así puede una carretera tocar música (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
