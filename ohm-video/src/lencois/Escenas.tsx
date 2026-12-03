import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lencois/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Lençóis Maranhenses (Brasil): lluvia atrapada sobre roca impermeable entre dunas.
export const T = {
  brasil: 2.33, // Brasil
  azules: 4.95, // azules
  final: 6.04, // final
  son: 7.96, // Son
  verdad: 10.98, // verdad
  llueve: 11.93, // llueve
  arena: 14.47, // arena
  roca: 17.38, // roca
  atrapada: 21.24, // atrapada
  cristalinas: 23.82, // cristalinas
  seca: 25.45, // seca
  evapora: 26.51, // evapora
  desaparecen: 27.78, // desaparecen
  yp: 28.75, // ¿Y
  sobreviven: 30.30, // sobreviven
  barro: 31.49, // barro
  huevos: 35.42, // huevos
  aves: 36.29, // aves
  eso: 37.09, // eso
  fin: 38.98, // FIN
};

const ARENA = "#F2EAD8";
const SOMBRA = "#D8CCB0";
const LAGUNA = "#2EB4D8";

// Dunas vistas desde arriba con lagunas (`agua` 0-1)
const Dunas: React.FC<{ readonly t: number; readonly agua: number }> = ({ t, agua }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={ARENA} />
    {Array.from({ length: 6 }, (_, i) => (
      <path key={i} d={`M -60 ${640 + i * 160} C 200 ${590 + i * 160} 400 ${700 + i * 160} 700 ${620 + i * 160} S 1000 ${680 + i * 160} 1140 ${630 + i * 160}`} stroke={SOMBRA} strokeWidth={40} fill="none" />
    ))}
    {Array.from({ length: 6 }, (_, i) => (
      <ellipse key={i} cx={180 + (i % 3) * 360 + (i > 2 ? 120 : 0)} cy={730 + Math.floor(i / 3) * 420 + (i % 2) * 70} rx={130 * agua} ry={55 * agua} fill={LAGUNA} opacity={0.9 + 0.1 * Math.sin(t * 2 + i)} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Dunas t={t} agua={1} />
    <Texto x={540} y={1110} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿lagunas entre dunas de arena?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.brasil], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={LAGUNA} />
    </>
  );
};

// B. En Brasil hay un desierto blanco lleno de lagunas azules + bucle abierto (los peces)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.brasil, T.son], [1, 1.05])}>
      <Dunas t={t} agua={interpolate(t, [T.brasil, T.azules + 0.4], [0.2, 1], clamp)} />
      <Tarjeta x={340} y={600} w={400} h={110} op={aparece(t, T.brasil)}>
        <Texto x={540} y={672} size={46} color={C.yellow}>
          Brasil
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.son} texto="los peces que aparecen: al final" />
    </Lienzo>
  );
};

// C. Lençóis Maranhenses: no es un desierto de verdad, llueve mucho medio año
export const Lluvia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.son, T.arena], [1, 1.05])}>
      <Dunas t={t} agua={0.4} />
      <Tarjeta x={140} y={600} w={800} h={110} op={aparece(t, T.son)}>
        <Texto x={540} y={672} size={44} color={C.yellow}>
          Lençóis Maranhenses
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.verdad)}>
        <Texto x={540} y={820} size={40} color="#E25A5A">
          no es un desierto de verdad
        </Texto>
      </g>
      <g opacity={aparece(t, T.llueve)}>
        <ellipse cx={540} cy={960} rx={300} ry={80} fill="#8A9AAA" />
        <ellipse cx={400} cy={940} rx={150} ry={70} fill="#9AAABA" />
        {Array.from({ length: 22 }, (_, i) => {
          const y = 1020 + ((t * 600 + i * 97) % 440);
          return <line key={i} x1={280 + (i * 23) % 520} y1={y} x2={270 + (i * 23) % 520} y2={y + 40} stroke="#4A9AE0" strokeWidth={5} />;
        })}
      </g>
    </Lienzo>
  );
};

// D. Corte: la arena deja pasar el agua, debajo hay roca; el agua queda atrapada y forma lagunas cristalinas
export const Corte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const nivel = interpolate(t, [T.atrapada, T.cristalinas + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.arena, T.seca], [1, 1.05])}>
        <rect x={-60} y={1300} width={1200} height={220} fill="#5A4A4A" />
        <path d="M -60 1300 L -60 1000 C 150 760 300 760 420 1000 L 420 1300 Z M 660 1300 L 660 1000 C 780 760 930 760 1140 1000 L 1140 1300 Z" fill={ARENA} />
        <rect x={420} y={1300 - 300 * nivel} width={240} height={300 * nivel} fill={LAGUNA} />
        <rect x={-60} y={1000} width={1200} height={300} fill={ARENA} opacity={0.35} />
        {Array.from({ length: 10 }, (_, i) => {
          const y = 800 + ((t * 300 + i * 61) % 480);
          return <circle key={i} cx={120 + i * 90} cy={Math.min(y, 1290)} r={9} fill="#4A9AE0" opacity={aparece(t, T.arena) * (1 - nivel * 0.5)} />;
        })}
        <Texto x={540} y={1430} size={40} color={C.white} op={aparece(t, T.roca)}>
          roca que no deja pasar el agua
        </Texto>
        <Texto x={540} y={650} size={42} color={C.cyan} op={aparece(t, T.atrapada)}>
          agua atrapada entre dunas
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cristalinas} x={540} y={1200} tam={90} color={LAGUNA} />
    </>
  );
};

// E. En la temporada seca el sol las evapora y casi todas desaparecen
export const Seca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.seca, T.yp], [1, 1.05])}>
      <Dunas t={t} agua={interpolate(t, [T.evapora, T.desaparecen + 0.6], [1, 0.05], clamp)} />
      <g opacity={aparece(t, T.seca)}>
        <Rayos x={880} y={700} t={t} n={12} largo={90} color={C.yellow} id="sol" />
        <circle cx={880} cy={700} r={80} fill={C.yellow} filter="url(#brillo)" />
      </g>
      <Tarjeta x={190} y={600} w={500} h={100} op={aparece(t, T.seca)}>
        <Texto x={440} y={666} size={42} color={C.yellow}>
          temporada seca
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

const Pez: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={60} ry={28} fill="#F0A040" />
    <path d="M 55 0 L 95 -28 L 95 28 Z" fill="#F0A040" />
    <circle cx={-32} cy={-6} r={6} fill="#1A1A2A" />
  </g>
);

// F. ¿Y los peces? Algunos sobreviven enterrados en barro húmedo; otros llegan como huevos que traen las aves
export const Peces: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.sobreviven)}>
          <rect x={60} y={900} width={440} height={360} rx={30} fill="#6A4A30" />
          <Pez x={280} y={1080} s={1.1} op={0.85} />
          <Texto x={280} y={1320} size={34} color={C.white} op={aparece(t, T.barro)}>
            dormidos en el barro
          </Texto>
          <Texto x={280} y={1000} size={40} color={C.cyan} op={aparece(t, T.barro) * (0.5 + 0.5 * Math.sin(t * 3))}>
            z z z
          </Texto>
        </g>
        <g opacity={aparece(t, T.huevos)} transform={`translate(800 ${900 + 20 * Math.sin(t * 3)})`}>
          <path d="M -100 0 Q -50 -60 0 0 Q 50 -60 100 0" stroke={C.white} strokeWidth={14} fill="none" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-20 + i * 20} cy={60 + i * 10} r={10} fill="#F0D080" opacity={aparece(t, T.aves)} />
          ))}
        </g>
        <Texto x={800} y={1320} size={34} color={C.white} op={aparece(t, T.aves)}>
          huevos que traen las aves
        </Texto>
        <Texto x={540} y={650} size={46} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y los peces?
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.huevos} x={800} y={950} r={200} color="#F0D080" />
      <Particulas t={t} d={T.sobreviven} x={280} y={1080} n={16} color={LAGUNA} semilla="pez" />
    </>
  );
};

// G. Cierre: por eso hay lagunas entre dunas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
