import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/luciernagas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Photinus carolinus (Great Smoky Mountains, junio); Pteroptyx en manglares del sudeste asiático.
export const T = {
  vez: 1.16, // vez
  bosques: 2.40, // bosques
  miles: 3.13, // miles
  navidad: 6.98, // Navidad
  final: 7.93, // final
  quimica: 12.00, // química
  abdomen: 13.02, // abdomen
  mensajes: 14.62, // mensajes
  pareja: 15.71, // pareja
  codigo: 17.93, // código
  sincronizan: 19.86, // sincronizan
  vecinas: 22.69, // vecinas
  ajusta: 23.34, // ajusta
  publico: 25.43, // público
  aplaudiendo: 26.84, // aplaudiendo
  donde2: 28.66, // dónde
  montanas: 29.89, // Montañas
  junio: 32.07, // junio
  tailandia: 33.60, // Tailandia
  malasia: 34.18, // Malasia
  eso: 35.13, // eso
  fin: 36.51, // FIN
};

const LUZ = "#D8FF6A";

// Brillo de una luciérnaga: sync = 1 todas a la vez, 0 cada una a su ritmo
const brillo = (t: number, i: number, sync: number) => {
  const fase = (1 - sync) * random(`f${i}`) * 6.28;
  return Math.max(0, Math.sin(t * 3 + fase)) ** 4;
};

const Bosque: React.FC<{ readonly t: number; readonly sync: number; readonly n?: number; readonly op?: number }> = ({ t, sync, n = 40, op = 1 }) => (
  <g opacity={op}>
    <rect x={-60} y={560} width={1200} height={960} fill="#060A18" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M ${60 + i * 240} 1520 L ${100 + i * 240} 700 L ${140 + i * 240} 1520 Z`} fill="#0E1A14" />
    ))}
    {new Array(n).fill(0).map((_, i) => (
      <circle key={i} cx={random(`x${i}`) * 1080 + 10 * Math.sin(t + i)} cy={700 + random(`y${i}`) * 700} r={9} fill={LUZ} opacity={0.15 + 0.85 * brillo(t, i, sync)} filter="url(#brillo)" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Bosque t={t} sync={1} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué parpadean a la vez?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.bosques], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={LUZ} />
    </>
  );
};

// B. En algunos bosques, miles se encienden y apagan a la vez, como luces de Navidad + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.bosques, T.quimica], [1, 1.05])}>
      <Bosque t={t} sync={1} n={Math.floor(interpolate(t, [T.bosques, T.miles + 0.5], [10, 50], clamp))} />
      <Texto x={540} y={1440} size={34} color={LUZ} op={aparece(t, T.navidad)}>
        como luces de Navidad
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.quimica} texto="dónde ir a verlo: al final" />
    </Lienzo>
  );
};

const Luciernaga: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly luz: number }> = ({ x, y, s = 1, luz }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={-30} cy={-50} rx={60} ry={24} fill="#BFE8FF" opacity={0.5} transform="rotate(-30 -30 -50)" />
    <ellipse cx={30} cy={-50} rx={60} ry={24} fill="#BFE8FF" opacity={0.5} transform="rotate(30 30 -50)" />
    <ellipse cx={0} cy={-20} rx={34} ry={50} fill="#3A2A20" />
    <circle cx={0} cy={-80} r={24} fill="#C8403A" />
    <ellipse cx={0} cy={50} rx={36} ry={44} fill={LUZ} opacity={0.3 + 0.7 * luz} filter="url(#brillo)" />
  </g>
);

// C. Producen luz con una reacción química en su abdomen
export const Luz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.quimica, T.mensajes], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#060A18" />
        <Luciernaga x={540} y={1000} s={2.4} luz={aparece(t, T.abdomen)} />
        <Texto x={540} y={700} size={36} color={C.white} op={aparece(t, T.quimica)}>
          reacción química
        </Texto>
        <Texto x={540} y={1420} size={34} color={LUZ} op={aparece(t, T.abdomen)}>
          en el abdomen
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.abdomen} x={540} y={1120} tam={90} color={LUZ} />
    </>
  );
};

// D. Los destellos son mensajes para encontrar pareja; cada especie tiene su código
export const Codigo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const codigos = ["• • —", "— — •", "• — • —"];
  return (
    <Lienzo zoom={interpolate(t, [T.mensajes, T.sincronizan], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#060A18" />
      <g opacity={aparece(t, T.pareja)} transform="translate(540 760)">
        <path d="M 0 30 C 0 0 -50 -50 -85 -25 C -125 5 -100 55 0 100 C 100 55 125 5 85 -25 C 50 -50 0 0 0 30 Z" fill={C.red} />
      </g>
      <Texto x={540} y={940} size={34} color={C.white} op={aparece(t, T.mensajes)}>
        mensajes para encontrar pareja
      </Texto>
      {codigos.map((cd, i) => (
        <g key={i} opacity={aparece(t, T.codigo + i * 0.2)}>
          <circle cx={240} cy={1080 + i * 120} r={20} fill={LUZ} filter="url(#brillo)" />
          <Texto x={560} y={1095 + i * 120} size={50} color={LUZ}>
            {cd}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// E. Algunas se sincronizan: cada una ve a sus vecinas y ajusta su destello, como un público que aplaude a la vez
export const Sync: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sync = interpolate(t, [T.ajusta - 0.3, T.publico], [0, 1], clamp);
  const aplauso = Math.max(0, Math.sin(t * 6)) ** 6;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sincronizan, T.donde2], [1, 1.05])}>
        <Bosque t={t} sync={sync} n={30} />
        <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.vecinas)}>
          ve a sus vecinas y se ajusta
        </Texto>
        <g opacity={aparece(t, T.publico)}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <Persona x={180 + i * 180} y={1420} s={0.5} />
              <Texto x={180 + i * 180} y={1300} size={30} color={C.yellow} op={t > T.aplaudiendo ? aplauso : random(`a${i}`) > 0.5 ? aplauso : 0}>
                ¡plas!
              </Texto>
            </g>
          ))}
        </g>
      </Lienzo>
      <Onda t={t} d={T.aplaudiendo} x={540} y={1100} r={300} color={LUZ} />
    </>
  );
};

// F. Dónde: Montañas Humeantes (EE. UU.) en junio; manglares de Tailandia y Malasia
export const Donde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.donde2, T.eso], [1, 1.06])}>
        <Bosque t={t} sync={1} n={30} op={0.6} />
        <Tarjeta x={140} y={760} w={800} h={170} op={aparece(t, T.montanas - 0.1)}>
          <Texto x={540} y={830} size={40} color={LUZ}>
            Montañas Humeantes, EE. UU.
          </Texto>
          <Texto x={540} y={890} size={32} color={C.white} op={aparece(t, T.junio)}>
            en junio
          </Texto>
        </Tarjeta>
        <Tarjeta x={140} y={1040} w={800} h={170} op={aparece(t, T.tailandia - 0.1)}>
          <Texto x={540} y={1110} size={40} color={LUZ}>
            manglares de Tailandia
          </Texto>
          <Texto x={540} y={1170} size={32} color={C.white} op={aparece(t, T.malasia)}>
            y Malasia
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.montanas} x={540} y={840} tam={70} color={LUZ} />
    </>
  );
};

// G. Cierre: por eso parpadean a la vez (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
