import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Medidor, Persona, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lucesavion/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Atenuación de cabina en despegue/aterrizaje nocturno: adaptación a la oscuridad para evacuar.
export const T = {
  luces: 0.87, // luces
  despegar: 2.58, // despegar
  cabina: 5.16, // cabina
  persiana: 6.62, // persiana
  final: 7.86, // final
  despegue: 10.11, // despegue
  emergencias: 14.04, // emergencias
  evacuar: 15.56, // evacuar
  oscuridad: 17.16, // oscuridad
  minutos: 19.78, // minutos
  segundo: 23.05, // segundo
  persianas: 24.58, // persianas
  fuego: 27.42, // fuego
  ojos2: 31.13, // ojos
  acostumbrados: 32.44, // acostumbrados
  pasillo: 35.42, // pasillo
  salida: 36.15, // salida
  eso: 37.02, // eso
  fin: 38.84, // FIN
};

// Cabina: luz 0..1, persiana 0 (abierta) .. 1 (cerrada)
const Cabina: React.FC<{ readonly luz: number; readonly persiana?: number; readonly fuego?: number; readonly piso?: number; readonly t: number }> = ({ luz, persiana = 0, fuego = 0, piso = 0, t }) => (
  <g>
    <path d="M 120 640 Q 540 560 960 640 L 960 1420 L 120 1420 Z" fill="#3A3650" />
    <rect x={120} y={640} width={840} height={780} fill="#000000" opacity={0.75 * (1 - luz)} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={260 + i * 220} y={650} width={120} height={20} rx={10} fill={C.yellow} opacity={0.3 + 0.7 * luz} />
    ))}
    <g transform="translate(250 900)">
      <rect x={-80} y={-110} width={160} height={220} rx={70} fill="#0A1030" stroke="#8C88A8" strokeWidth={8} />
      <circle cx={30} cy={40} r={30} fill={C.orange} opacity={fuego * (0.6 + 0.4 * Math.sin(t * 10))} />
      <rect x={-76} y={-106} width={152} height={212 * persiana} rx={66} fill="#C8C4D8" />
    </g>
    {[0, 1].map((k) => (
      <g key={k} transform={`translate(${560 + k * 220} 1150)`}>
        <rect x={-80} y={-160} width={160} height={200} rx={20} fill="#5A5288" />
        <rect x={-90} y={30} width={180} height={50} rx={10} fill="#4A4278" />
      </g>
    ))}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <circle key={i} cx={470 + i * 70} cy={1380} r={10} fill="#3DFFA6" opacity={piso} filter="url(#brillo)" />
    ))}
    <g opacity={piso}>
      <rect x={830} y={1250} width={110} height={56} rx={8} fill="#1A8A4A" />
      <Texto x={885} y={1288} size={24} color="#FFFFFF">
        SALIDA
      </Texto>
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cabina luz={0.6 + 0.4 * Math.cos(t * 1.5)} t={t} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué apagan las luces del avión?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.despegar], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Antes de despegar o aterrizar de noche bajan las luces y piden subir la persiana + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.despegar, T.despegue], [1, 1.05])}>
      <Cabina luz={1 - aparece(t, T.cabina)} persiana={1 - aparece(t, T.persiana)} t={t} />
      <BucleAbierto t={t} d={T.final} hasta={T.despegue} texto="lo que ganan tus ojos: al final" />
    </Lienzo>
  );
};

// C. Despegue y aterrizaje: los momentos con más emergencias; si hubiera que evacuar, saldrías a la oscuridad
export const Riesgo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.despegue, T.evacuar], [1, 1.05])}>
        <path d="M 140 1250 L 300 1250 Q 380 1250 420 900 L 660 900 Q 700 1250 780 1250 L 940 1250" stroke={C.cyan} strokeWidth={8} fill="none" opacity={aparece(t, T.despegue)} />
        <circle cx={340} cy={1180} r={60} fill={C.red} opacity={0.4 * aparece(t, T.emergencias)} filter="url(#brillo)" />
        <circle cx={740} cy={1180} r={60} fill={C.red} opacity={0.4 * aparece(t, T.emergencias)} filter="url(#brillo)" />
        <Texto x={340} y={1330} size={30} color={C.white} op={aparece(t, T.despegue)}>
          despegue
        </Texto>
        <Texto x={740} y={1330} size={30} color={C.white} op={aparece(t, T.despegue)}>
          aterrizaje
        </Texto>
        <Texto x={540} y={760} size={36} color={C.red} op={aparece(t, T.emergencias)}>
          más riesgo de emergencias
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.emergencias} x={340} y={1180} r={120} color={C.red} />
    </>
  );
};

// D. Al evacuar de noche saldrías a la oscuridad; los ojos tardan minutos en acostumbrarse; cada segundo cuenta
export const Ojos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.evacuar, T.persianas], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#000000" opacity={0.8 * aparece(t, T.oscuridad)} />
      <Persona x={300} y={1100} s={1} op={aparece(t, T.evacuar)} />
      <Texto x={300} y={860} size={44} color={C.yellow} op={aparece(t, T.oscuridad) * (0.5 + 0.5 * Math.sin(t * 5))}>
        ¿?
      </Texto>
      <Medidor x={480} y={900} w={420} valor={interpolate(t, [T.minutos, T.persianas], [0.05, 0.4], clamp)} color={C.cyan} etiqueta="visión nocturna" op={aparece(t, T.minutos)} />
      <Texto x={690} y={1010} size={30} color={C.cyan} op={aparece(t, T.minutos)}>
        tarda varios minutos
      </Texto>
      <Reloj x={690} y={1210} r={100} frac={(t * 0.5) % 1} op={aparece(t, T.segundo)} color={C.red} />
      <Texto x={690} y={1380} size={30} color={C.red} op={aparece(t, T.segundo)}>
        cada segundo cuenta
      </Texto>
    </Lienzo>
  );
};

// E. Con las persianas abiertas, se ve si afuera hay fuego o algún peligro
export const Persianas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.persianas, T.ojos2], [1, 1.05])}>
        <Cabina luz={0.2} persiana={0} fuego={aparece(t, T.fuego)} t={t} />
        <Texto x={540} y={1480} size={34} color={C.orange} op={aparece(t, T.fuego)}>
          se ve si afuera hay peligro
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.fuego} x={280} y={940} tam={70} color={C.orange} />
    </>
  );
};

// F. Tus ojos ya estarían acostumbrados: verías mejor las luces del pasillo y la salida
export const Pasillo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ojos2, T.eso], [1, 1.06])}>
        <Cabina luz={0.05} piso={aparece(t, T.pasillo)} t={t} />
        <Texto x={540} y={760} size={36} color={C.white} op={aparece(t, T.acostumbrados)}>
          ojos ya acostumbrados
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.salida} x={885} y={1278} tam={70} color="#3DFFA6" />
    </>
  );
};

// G. Cierre: por eso apagan las luces del avión (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
