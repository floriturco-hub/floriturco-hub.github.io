import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/peritomoreno/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Perito Moreno: frente ~60 m; cierre del Brazo Rico y ruptura del puente de hielo, irregular.
export const T = {
  glaciar: 0.62, // glaciar
  patagonia: 2.25, // Patagonia
  bloques: 4.36, // bloques
  edificios: 5.82, // edificios
  final: 7.13, // final
  perito: 10.98, // Perito
  glaciares: 13.13, // Glaciares
  rio: 14.40, // río
  metros: 16.29, // metros
  sesenta: 18.25, // sesenta
  lago: 20.33, // lago
  orilla: 23.20, // orilla
  dos: 25.09, // dos
  sube: 26.76, // sube
  presion: 27.49, // presión
  tunel: 28.44, // túnel
  agranda: 30.33, // agranda
  arco: 31.38, // arco
  colapsa: 32.51, // colapsa
  cuanto2: 33.89, // cuánto
  anos: 35.13, // años
  fijo: 36.36, // fijo
  eso: 37.09, // eso
  fin: 38.76, // FIN
};

const HIELO = "#D8F0FF";
const LAGO = "#3A7AB8";

// Frente del glaciar visto de lado; cae = bloque cayendo (0..1)
const Frente: React.FC<{ readonly t: number; readonly cae?: number }> = ({ t, cae = 0 }) => (
  <g>
    <rect x={-60} y={1180} width={1200} height={340} fill={LAGO} opacity={0.85} />
    <path d="M -60 700 L 700 760 L 720 1180 L -60 1180 Z" fill={HIELO} />
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1={120 + i * 120} y1={760} x2={130 + i * 120} y2={1180} stroke="#9AC8E8" strokeWidth={6} />
    ))}
    <g transform={`translate(${740 + 40 * cae} ${780 + 420 * cae * cae}) rotate(${30 * cae})`}>
      <rect x={-40} y={0} width={80} height={200} fill={HIELO} stroke="#9AC8E8" strokeWidth={4} opacity={cae < 0.98 ? 1 : 0} />
    </g>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${760 + i * 80} ${1180 + 4 * Math.sin(t * 3 + i)} q 20 -10 40 0`} stroke="#FFFFFF" strokeWidth={4} fill="none" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Frente t={t} cae={(t * 0.4) % 1} />
    <Texto x={900} y={680} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este glaciar se rompe?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.patagonia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={HIELO} />
    </>
  );
};

// B. En la Patagonia argentina suelta bloques del tamaño de edificios + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.bloques, T.edificios + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.patagonia, T.perito], [1, 1.05])}>
        <Frente t={t} cae={cae} />
        <Texto x={540} y={1400} size={34} color={C.white} op={aparece(t, T.edificios)}>
          bloques del tamaño de edificios
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.perito} texto="cada cuánto pasa su espectáculo: al final" />
      </Lienzo>
      <Particulas t={t} d={T.edificios + 0.6} x={800} y={1180} n={20} semilla="pm" velocidad={300} gravedad={500} vida={0.9} duracion={0.3} colores={["#FFFFFF", HIELO]} />
    </>
  );
};

// C. Perito Moreno, Parque Nacional Los Glaciares
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.perito, T.rio], [1, 1.05])}>
        <Frente t={t} />
        <Tarjeta x={190} y={600} w={700} h={150} op={aparece(t, T.perito - 0.1)}>
          <Texto x={540} y={668} size={50} color={C.cyan}>
            Perito Moreno
          </Texto>
          <Texto x={540} y={722} size={28} color={C.white} op={aparece(t, T.glaciares)}>
            Parque Nacional Los Glaciares
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.perito} x={540} y={670} tam={80} color={C.cyan} />
    </>
  );
};

// D. Un río de hielo que avanza hasta un par de metros al día; su frente de ~60 m termina en un lago
export const Rio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.rio, T.orilla], [1, 1.05])}>
      <Frente t={t} />
      {[0, 1, 2].map((i) => (
        <Flecha key={i} x1={60 + ((t * 40 + i * 200) % 500)} y1={880 + i * 90} x2={160 + ((t * 40 + i * 200) % 500)} y2={884 + i * 90} color="#5A8AB8" grosor={6} op={aparece(t, T.rio)} />
      ))}
      <Texto x={340} y={660} size={34} color={C.white} op={aparece(t, T.metros)}>
        avanza ~2 m al día
      </Texto>
      <g opacity={aparece(t, T.sesenta)}>
        <line x1={760} y1={760} x2={760} y2={1180} stroke={C.yellow} strokeWidth={6} />
        <Texto x={880} y={980} size={40} color={C.yellow}>
          60 m
        </Texto>
      </g>
      <Texto x={540} y={1360} size={34} color="#BFE8FF" op={aparece(t, T.lago)}>
        termina en un lago
      </Texto>
    </Lienzo>
  );
};

// E. A veces toca la orilla de enfrente y parte el lago en dos; de un lado el agua sube
export const Dique: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const avanza = interpolate(t, [T.orilla - 0.4, T.orilla + 0.6], [0, 1], clamp);
  const sube = aparece(t, T.sube);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.orilla, T.tunel], [1, 1.05])}>
        <rect x={-60} y={640} width={1200} height={840} fill="#4A6A3A" />
        <path d="M -60 900 Q 540 840 1140 900 L 1140 1240 Q 540 1300 -60 1240 Z" fill={LAGO} />
        <path d="M -60 900 Q 540 840 1140 900 L 1140 1240 Q 540 1300 -60 1240 Z" fill="#6AA8E8" opacity={0} />
        <rect x={-60} y={900} width={560} height={340} fill="#5A9AE8" opacity={0.5 * sube} />
        <path d={`M 440 640 L 640 640 L ${640} ${900 + 380 * avanza} L 440 ${900 + 380 * avanza} Z`} fill={HIELO} />
        <Texto x={240} y={1350} size={30} color="#6AC8FF" op={sube}>
          el agua sube
        </Texto>
        <Texto x={540} y={1440} size={34} color={C.white} op={aparece(t, T.dos)}>
          parte el lago en dos
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.orilla + 0.6} x={540} y={1260} r={160} color={HIELO} />
    </>
  );
};

// F. La presión abre un túnel bajo el hielo; se agranda, forma un arco y el arco colapsa
export const Arco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tun = interpolate(t, [T.tunel, T.arco + 0.4], [0.1, 1], clamp);
  const s = sacudida(t, T.colapsa, 20);
  const cae = interpolate(t, [T.colapsa, T.colapsa + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tunel, T.cuanto2], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <rect x={-60} y={1180} width={1200} height={340} fill={LAGO} opacity={0.85} />
        <g opacity={1 - cae}>
          <path d={`M 140 700 L 940 700 L 940 1180 L ${540 + 220 * tun} 1180 Q ${540 + 220 * tun} ${1180 - 380 * tun} 540 ${1180 - 380 * tun} Q ${540 - 220 * tun} ${1180 - 380 * tun} ${540 - 220 * tun} 1180 L 140 1180 Z`} fill={HIELO} />
        </g>
        <g opacity={cae}>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={260 + i * 120} y={760 + 420 * cae + (i % 2) * 40} width={100} height={90} fill={HIELO} transform={`rotate(${i * 17} ${310 + i * 120} 800)`} />
          ))}
        </g>
        <Flecha x1={120} y1={1300} x2={360} y2={1180} color={C.cyan} op={aparece(t, T.presion)} />
        <Texto x={540} y={650} size={34} color={C.white} op={aparece(t, T.tunel)}>
          se abre un túnel bajo el hielo
        </Texto>
        <Texto x={540} y={1400} size={40} color={C.red} op={aparece(t, T.colapsa)}>
          ¡el arco colapsa!
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.colapsa} x={540} y={1100} n={26} semilla="pa" velocidad={380} gravedad={600} vida={1} duracion={0.3} colores={["#FFFFFF", HIELO]} />
    </>
  );
};

// G. Cada pocos años, sin un calendario fijo
export const Cuanto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const marcas = [0.05, 0.18, 0.33, 0.6, 0.72, 0.95];
  return (
    <Lienzo zoom={interpolate(t, [T.cuanto2, T.eso], [1, 1.06])}>
      <line x1={140} y1={1000} x2={940} y2={1000} stroke={C.grey} strokeWidth={6} opacity={aparece(t, T.cuanto2)} />
      {marcas.map((m, i) => (
        <g key={i} opacity={aparece(t, T.anos + i * 0.12)}>
          <circle cx={140 + 800 * m} cy={1000} r={22} fill={C.cyan} />
          <path d={`M ${140 + 800 * m} 970 L ${130 + 800 * m} 900 L ${150 + 800 * m} 900 Z`} fill={HIELO} />
        </g>
      ))}
      <Texto x={540} y={760} size={40} color={C.white} op={aparece(t, T.anos)}>
        cada pocos años
      </Texto>
      <Texto x={540} y={1150} size={34} color={C.yellow} op={aparece(t, T.fijo)}>
        sin calendario fijo
      </Texto>
    </Lienzo>
  );
};

// H. Cierre: por eso este glaciar se rompe (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
