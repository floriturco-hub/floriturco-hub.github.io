import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Medidor, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/remolachaorina/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Beeturia: betanina que sobrevive al estómago (~10-14 % de las personas), más frecuente con déficit de hierro.
export const T = {
  comiste: 1.82, // Comiste
  susto: 4.44, // susto
  final: 5.89, // final
  hierro: 7.53, // hierro
  color: 8.87, // color
  betanina: 11.35, // betanina
  mayoria: 12.51, // mayoría
  estomago: 14.33, // estómago
  bacterias: 15.09, // bacterias
  destruyen: 16.51, // destruyen
  pero: 18.58, // Pero
  diez: 20.00, // diez
  sobrevive: 21.53, // sobrevive
  rinones: 22.91, // riñones
  tine: 23.64, // tiñe
  beeturia: 26.69, // beeturia
  yh: 27.64, // ¿Y
  frecuente: 28.87, // frecuente
  poco: 30.04, // poco
  revisarlo: 33.60, // revisarlo
  eso: 34.73, // eso
  fin: 36.15, // FIN
};

const BETA = "#B0164E";
const ROSA = "#FF6A9A";

const Remolacha: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -40 -110 q -60 -90 -20 -150 M 0 -115 q 0 -100 30 -160 M 40 -110 q 70 -80 40 -150" stroke="#4CA04A" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M 0 -120 C 110 -120 130 20 70 90 C 40 125 20 150 0 190 C -20 150 -40 125 -70 90 C -130 20 -110 -120 0 -120 Z" fill={BETA} />
    <path d="M -50 -60 Q -70 0 -40 50" stroke="#D84A7A" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

// Vaso de muestra con líquido de color `col`
const Vaso: React.FC<{ readonly x: number; readonly y: number; readonly col: string; readonly op?: number }> = ({ x, y, col, op = 1 }) => (
  <g opacity={op}>
    <path d={`M ${x - 80} ${y - 130} L ${x + 80} ${y - 130} L ${x + 65} ${y + 120} L ${x - 65} ${y + 120} Z`} fill="#FFFFFF" opacity={0.25} stroke={C.white} strokeWidth={4} />
    <path d={`M ${x - 74} ${y - 40} L ${x + 74} ${y - 40} L ${x + 65} ${y + 116} L ${x - 65} ${y + 116} Z`} fill={col} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Remolacha x={360} y={1060} s={1.3} />
    <Vaso x={760} y={1110} col={ROSA} />
    <Texto x={760} y={820} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
    <circle cx={760} cy={1100} r={4 + 2 * Math.sin(t * 4)} fill="#FFFFFF" opacity={0.6} />
  </>
);

// A. Gancho: ¿por qué tu orina salió rosa?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.comiste], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROSA} />
    </>
  );
};

// B. Comiste remolacha y al día siguiente te llevas un susto + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.comiste, T.color], [1, 1.05])}>
      <Remolacha x={300} y={1000} s={0.9} op={aparece(t, T.comiste)} />
      <Flecha x1={430} y1={980} x2={620} y2={980} op={aparece(t, T.comiste + 0.8)} />
      <g opacity={aparece(t, T.susto - 0.3)}>
        <Persona x={790} y={1150} s={1} color="#5A5478" />
        <Texto x={790} y={880} size={90} color={C.yellow}>
          !
        </Texto>
      </g>
      <Texto x={540} y={1330} size={38} color={ROSA} op={aparece(t, T.susto)}>
        ¡susto en el baño!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.color} texto="qué tiene que ver el hierro: al final" />
    </Lienzo>
  );
};

// C. El color viene de la betanina; en la mayoría, el estómago y las bacterias la destruyen antes de llegar a la sangre
export const Betanina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.mayoria, T.destruyen], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.color, T.pero], [1, 1.05])}>
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.betanina)}>
          <Texto x={540} y={672} size={46} color={ROSA}>
            betanina
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.estomago - 0.3)}>
          <path d="M 380 800 C 300 800 280 920 340 990 C 420 1080 600 1100 700 1020 C 760 970 740 880 680 880 C 620 880 600 940 540 930 C 470 920 470 800 380 800 Z" fill="#E88A8A" stroke="#C85A6A" strokeWidth={6} />
          <Texto x={540} y={1150} size={30} color={C.white}>
            estómago
          </Texto>
        </g>
        {Array.from({ length: 8 }, (_, i) => {
          const x0 = 200 + i * 90;
          return (
            <circle
              key={i}
              cx={x0 + (540 - x0) * baja * 0.8}
              cy={720 + 220 * baja}
              r={20 * (1 - baja * (t > T.destruyen ? 1 : 0.5))}
              fill={BETA}
              opacity={aparece(t, T.betanina + 0.2) * (1 - interpolate(t, [T.destruyen, T.destruyen + 0.6], [0, 1], clamp))}
            />
          );
        })}
        <g opacity={aparece(t, T.bacterias)}>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={420 + i * 70} y={960 + 10 * Math.sin(t * 3 + i)} width={50} height={20} rx={10} fill="#3DFFA6" />
          ))}
        </g>
        <g opacity={aparece(t, T.destruyen)}>
          <Cruz x={540} y={1280} s={44} />
          <Texto x={540} y={1400} size={34} color={C.white}>
            se destruye antes de la sangre
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.destruyen} x={540} y={950} tam={70} color="#3DFFA6" />
    </>
  );
};

// D. Pero en 1 de cada 10 personas sobrevive, pasa por los riñones y tiñe la orina: beeturia
export const Beeturia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tinte = interpolate(t, [T.tine, T.tine + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.yh], [1, 1.05])}>
        {Array.from({ length: 10 }, (_, i) => (
          <Persona key={i} x={140 + i * 89} y={770} s={0.4} color={i === 4 ? ROSA : "#5A5478"} op={aparece(t, T.pero + i * 0.05)} />
        ))}
        <Texto x={540} y={850} size={34} color={ROSA} op={aparece(t, T.diez)}>
          1 de cada 10
        </Texto>
        <g opacity={aparece(t, T.rinones)}>
          <path d="M 300 960 C 230 960 210 1080 260 1130 C 300 1170 360 1150 360 1100 C 360 1060 330 1050 340 1020 C 350 990 360 960 300 960 Z" fill="#B85A5A" />
          <path d="M 520 960 C 590 960 610 1080 560 1130 C 520 1170 460 1150 460 1100 C 460 1060 490 1050 480 1020 C 470 990 460 960 520 960 Z" fill="#B85A5A" />
          <Texto x={410} y={1220} size={28} color={C.white}>
            riñones
          </Texto>
        </g>
        <Flecha x1={600} y1={1060} x2={700} y2={1060} op={aparece(t, T.tine - 0.2)} />
        <Vaso x={820} y={1080} col={interpolate(tinte, [0, 1], [0, 1]) > 0.5 ? ROSA : "#F0E070"} op={aparece(t, T.tine - 0.3)} />
        <Tarjeta x={290} y={1300} w={500} h={110} op={aparece(t, T.beeturia)}>
          <Texto x={540} y={1372} size={46} color={ROSA}>
            beeturia
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.tine + 0.4} x={820} y={1080} r={200} color={ROSA} />
    </>
  );
};

// E. ¿Y el hierro? Es más frecuente con poco hierro en la sangre: si pasa a menudo, revísalo
export const Hierro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yh, T.eso], [1, 1.05])}>
        <g opacity={aparece(t, T.yh)}>
          <circle cx={540} cy={860} r={130} fill="#8A8A9A" stroke={C.white} strokeWidth={4} />
          <Texto x={540} y={890} size={90} color={C.white}>
            Fe
          </Texto>
        </g>
        <Texto x={540} y={1060} size={38} color={C.white} op={aparece(t, T.frecuente)}>
          más frecuente con…
        </Texto>
        <Medidor x={200} y={1150} w={680} valor={0.2 * aparece(t, T.poco)} color="#FF6A6A" etiqueta="hierro en la sangre" />
        <Texto x={540} y={1300} size={40} color="#FF6A6A" op={aparece(t, T.poco + 0.3)}>
          poco hierro
        </Texto>
        <Texto x={540} y={1420} size={34} color={C.yellow} op={aparece(t, T.revisarlo)}>
          si te pasa a menudo, revísalo
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.yh} x={540} y={860} n={18} color="#B8B8C8" semilla="hierro" />
    </>
  );
};

// F. Cierre: por eso tu orina salió rosa (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
