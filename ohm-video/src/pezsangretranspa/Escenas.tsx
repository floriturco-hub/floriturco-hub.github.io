import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pezsangretranspa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Pez de hielo antártico (Channichthyidae): sin hemoglobina, oxígeno disuelto en el plasma.
export const T = {
  oceano: 2.47, // océano
  antartida: 3.42, // Antártida
  incolora: 7.09, // incolora
  final: 8.29, // final
  hielo: 12.65, // hielo
  hemoglobina: 14.84, // hemoglobina
  hierro: 16.55, // hierro
  oxigeno: 17.38, // oxígeno
  este: 18.91, // Este
  dos: 22.18, // dos
  fria: 24.14, // fría
  disuelve: 24.58, // disuelve
  ademas: 27.05, // Además
  mueve: 27.78, // mueve
  yc: 30.47, // ¿Y
  disuelto: 32.95, // disuelto
  corazon: 35.85, // corazón
  vasos: 37.13, // vasos
  mucha: 38.84, // mucha
  eso: 41.05, // eso
  fin: 43.34, // FIN
};

const MAR = "#0E2A4A";

const Pez: React.FC<{ readonly t: number; readonly x?: number; readonly y?: number; readonly s?: number }> = ({ t, x = 540, y = 1050, s = 1 }) => (
  <g transform={`translate(${x + 15 * Math.sin(t * 0.8)} ${y}) scale(${s})`}>
    <path d={`M 230 0 L 330 ${-70 + 10 * Math.sin(t * 4)} L 330 ${70 + 10 * Math.sin(t * 4)} Z`} fill="#C8D8E0" opacity={0.85} />
    <path d="M -260 0 Q -200 -110 0 -100 Q 180 -90 240 0 Q 180 90 0 100 Q -200 110 -260 0 Z" fill="#E4EEF2" opacity={0.85} />
    <path d="M -260 0 L -340 -18 L -330 18 Z" fill="#E4EEF2" opacity={0.85} />
    <circle cx={-190} cy={-25} r={22} fill="#1A1A2A" />
    <path d="M -60 -30 Q 40 -60 140 -20" stroke="#F4F4F4" strokeWidth={8} fill="none" opacity={0.7} />
  </g>
);

// Tubo de sangre: `roja` 0-1
const Tubo: React.FC<{ readonly x: number; readonly roja: number; readonly etiqueta: string; readonly op?: number }> = ({ x, roja, etiqueta, op = 1 }) => (
  <g opacity={op}>
    <rect x={x - 50} y={820} width={100} height={380} rx={50} fill="none" stroke={C.white} strokeWidth={6} />
    <rect x={x - 42} y={900} width={84} height={292} rx={42} fill={roja ? "#C81E2A" : "#E8F0F4"} opacity={roja ? 1 : 0.6} />
    <Texto x={x} y={1260} size={34} color={C.white}>
      {etiqueta}
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
    <Pez t={t} y={1100} />
    <Texto x={540} y={820} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un pez con sangre transparente?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.oceano], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.cyan} />
    </>
  );
};

// B. Océano que rodea la Antártida: su sangre no es roja, sino casi incolora + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.oceano, T.hielo], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
      <path d="M -60 560 L 1140 560 L 1140 640 L 900 680 L 700 630 L 400 690 L 150 640 L -60 670 Z" fill="#E8F4FA" />
      <Pez t={t} y={1050} s={0.8} />
      <Tarjeta x={290} y={720} w={500} h={110} op={aparece(t, T.antartida)}>
        <Texto x={540} y={792} size={46} color={C.yellow}>
          Antártida
        </Texto>
      </Tarjeta>
      <Texto x={540} y={1300} size={42} color={C.white} op={aparece(t, T.incolora)}>
        sangre casi incolora
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.hielo} texto="cómo vive sin lo que hace roja tu sangre: al final" />
    </Lienzo>
  );
};

// C. Pez de hielo. Tu sangre es roja por la hemoglobina (proteína con hierro que lleva oxígeno). Este pez no tiene
export const Hemo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hielo, T.dos], [1, 1.05])}>
        <Tarjeta x={290} y={590} w={500} h={100} op={aparece(t, T.hielo)}>
          <Texto x={540} y={656} size={44} color={C.yellow}>
            pez de hielo
          </Texto>
        </Tarjeta>
        <Tubo x={330} roja={1} etiqueta="tu sangre" op={aparece(t, T.hemoglobina)} />
        <Tubo x={750} roja={0} etiqueta="pez de hielo" op={aparece(t, T.este)} />
        <Texto x={330} y={1330} size={32} color="#FF8A8A" op={aparece(t, T.hierro)}>
          hemoglobina (hierro)
        </Texto>
        <g opacity={aparece(t, T.este)}>
          <Cruz x={750} y={1350} s={36} op={1} />
        </g>
        <g opacity={aparece(t, T.oxigeno)}>
          {[0, 1, 2].map((i) => (
            <Texto key={i} x={330} y={960 + i * 80 + 8 * Math.sin(t * 3 + i)} size={30} color={C.white}>
              O₂
            </Texto>
          ))}
        </g>
      </Lienzo>
      <Destello t={t} d={T.este} x={750} y={1000} tam={80} color={C.cyan} />
    </>
  );
};

// D. Agua a casi −2 °C: el agua fría disuelve mucho más oxígeno; además se mueve poco y gasta poca energía
export const Frio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dos, T.yc], [1, 1.05])}>
      <g opacity={1 - aparece(t, T.ademas)}>
        <Cifra x={540} y={760} texto="−2 °C" sub="agua antártica" color={C.cyan} />
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${320 + k * 440} 1100)`} opacity={aparece(t, T.fria)}>
            <rect x={-150} y={-160} width={300} height={320} rx={20} fill={k ? "#E2503A" : "#3A8AD8"} opacity={0.35} />
            {Array.from({ length: k ? 4 : 14 }, (_, i) => (
              <circle key={i} cx={-110 + (i % 4) * 72} cy={-120 + Math.floor(i / 4) * 70 + 8 * Math.sin(t * 2 + i)} r={14} fill={C.white} />
            ))}
            <Texto x={0} y={210} size={34} color={C.white}>
              {k ? "templada" : "fría"}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={1400} size={36} color={C.yellow} op={aparece(t, T.disuelve)}>
          más oxígeno disuelto
        </Texto>
      </g>
      <g opacity={aparece(t, T.ademas)}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        <Pez t={t * 0.3} y={1050} s={0.8} />
        <Texto x={540} y={700} size={42} color={C.white} op={aparece(t, T.mueve)}>
          se mueve poco, gasta poca energía
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. ¿Y cómo vive? Oxígeno disuelto en la sangre; corazón enorme, vasos muy anchos y mucha más sangre
export const Vive: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const late = 1 + 0.08 * Math.max(0, Math.sin(t * 6));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yc, T.eso], [1, 1.06])}>
        <Texto x={540} y={650} size={46} color={C.yellow} op={aparece(t, T.yc)}>
          ¿y cómo vive?
        </Texto>
        <g opacity={aparece(t, T.disuelto)}>
          <rect x={-60} y={760} width={1200} height={120} fill="#E8F0F4" opacity={0.4} />
          {Array.from({ length: 8 }, (_, i) => (
            <Texto key={i} x={((t * 160 + i * 150) % 1200) - 30} y={835} size={30} color={C.white}>
              O₂
            </Texto>
          ))}
        </g>
        <g opacity={aparece(t, T.corazon)} transform={`translate(330 1120) scale(${late * 1.4})`}>
          <path d="M 0 60 C -120 -20 -80 -110 0 -60 C 80 -110 120 -20 0 60 Z" fill="#E86A7A" />
        </g>
        <Texto x={330} y={1330} size={32} color={C.white} op={aparece(t, T.corazon)}>
          corazón enorme
        </Texto>
        <g opacity={aparece(t, T.vasos)}>
          <rect x={620} y={1000} width={280} height={60} rx={30} fill="#E8F0F4" opacity={0.7} />
          <rect x={620} y={1110} width={280} height={60} rx={30} fill="#E8F0F4" opacity={0.7} />
          <Texto x={760} y={1250} size={32} color={C.white}>
            vasos muy anchos
          </Texto>
        </g>
        <Texto x={540} y={1430} size={36} color={C.cyan} op={aparece(t, T.mucha)}>
          y mucha más sangre
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.corazon} x={330} y={1120} r={200} color="#E86A7A" />
      <Particulas t={t} d={T.mucha} x={540} y={1100} n={18} color={C.cyan} semilla="pezhielo" />
    </>
  );
};

// F. Cierre: por eso este pez tiene sangre transparente (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
