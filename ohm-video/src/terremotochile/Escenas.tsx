import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/terremotochile/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Terremoto de Valdivia (22-5-1960, Mw 9,5): subducción de Nazca, tsunami a Hawái y Japón.
export const T = {
  chile: 2.98, // Chile
  tierra: 3.64, // tierra
  diez: 4.73, // diez
  final: 5.96, // final
  mayo: 9.38, // mayo
  valdivia: 11.27, // Valdivia
  magnitud: 12.07, // magnitud
  frente: 13.89, // Frente
  placa: 14.84, // placa
  hunde: 15.78, // hunde
  trabando: 18.55, // trabando
  tension: 19.64, // tensión
  solto: 20.80, // soltó
  mil: 22.62, // mil
  suelo: 24.00, // suelo
  metros: 25.60, // metros
  lagos: 26.62, // lagos
  escala: 28.00, // escala
  treinta: 30.25, // treinta
  energia: 31.24, // energía
  yt: 32.51, // ¿Y
  quince: 34.62, // quince
  hawai: 36.00, // Hawái
  dia: 37.34, // día
  japon: 38.11, // Japón
  eso: 38.91, // eso
  fin: 41.74, // FIN
};

const ROJO = "#E2402A";

// Sismógrafo: línea que se agita con `fuerza`
const Sismo: React.FC<{ readonly t: number; readonly fuerza: number; readonly y?: number }> = ({ t, fuerza, y = 1050 }) => {
  const pts = Array.from({ length: 80 }, (_, i) => {
    const x = 60 + i * 12;
    const a = fuerza * 220 * Math.sin(i * 1.7 + t * 30) * Math.sin((i / 80) * Math.PI);
    return `${x},${y + a}`;
  }).join(" ");
  return (
    <g>
      <rect x={40} y={y - 300} width={1000} height={600} rx={20} fill="#F4F0E8" />
      <polyline points={pts} stroke={ROJO} strokeWidth={5} fill="none" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Sismo t={t} fuerza={1} />
    <Texto x={540} y={1460} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el terremoto más fuerte jamás medido?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.chile], [1.12, 1])}>
        <g transform={`translate(${sacudida(t, 0.2).dx} 0)`}>
          <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
        </g>
      </Lienzo>
      <Flash t={t} d={0.6} color={ROJO} />
    </>
  );
};

// B. Chile: la tierra tembló unos diez minutos + bucle abierto (tsunami)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.chile, T.mayo], [1, 1.05])}>
      <Sismo t={t} fuerza={aparece(t, T.tierra) * 0.8} />
      <Tarjeta x={340} y={600} w={400} h={110} op={aparece(t, T.chile)}>
        <Texto x={540} y={672} size={46} color={C.yellow}>
          Chile
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.diez)}>
        <Cifra x={540} y={1440} texto="10 minutos" sub="temblando" color={ROJO} />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.mayo} texto="el tsunami que cruzó el Pacífico: al final" />
    </Lienzo>
  );
};

// C. 22 de mayo de 1960, Valdivia, magnitud 9,5
export const Fecha: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mayo, T.frente], [1, 1.06])}>
        <Tarjeta x={190} y={640} w={700} h={130} op={aparece(t, T.mayo)}>
          <Texto x={540} y={725} size={54} color={C.white}>
            22 de mayo de 1960
          </Texto>
        </Tarjeta>
        <Texto x={540} y={900} size={50} color={C.cyan} op={aparece(t, T.valdivia)}>
          Valdivia
        </Texto>
        <g opacity={aparece(t, T.magnitud)} transform={`translate(${sacudida(t, T.magnitud).dx} 0)`}>
          <Texto x={540} y={1250} size={220} color={ROJO}>
            9,5
          </Texto>
          <Texto x={540} y={1350} size={40} color={C.white}>
            magnitud
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.magnitud} x={540} y={1180} tam={140} color={ROJO} />
    </>
  );
};

// D. La placa de Nazca se hunde bajo Sudamérica; se trabó siglos acumulando tensión y se soltó de golpe (~1.000 km)
export const Placas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tension = interpolate(t, [T.trabando, T.solto], [0, 1], clamp);
  const suelta = aparece(t, T.solto);
  const desliz = suelta * 60;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.frente, T.suelo], [1, 1.05])}>
        <g transform={`translate(${sacudida(t, T.solto).dx} 0)`}>
          <rect x={-60} y={560} width={1200} height={400} fill="#2A6AA8" />
          <path d={`M -60 960 L 600 960 L ${1140 - desliz} ${1400 + desliz * 0.6} L -60 1520 Z`} fill="#6A5A4A" />
          <path d={`M 560 ${960 - tension * 30 * (1 - suelta)} L 1140 860 L 1140 1520 L ${1100 - desliz} 1520 L 600 1000 Z`} fill="#8A6A3A" />
          <Texto x={250} y={1200} size={40} color={C.white} op={aparece(t, T.placa)}>
            placa de Nazca
          </Texto>
          <Texto x={900} y={1040} size={36} color={C.white} op={aparece(t, T.placa)}>
            Sudamérica
          </Texto>
          <g opacity={aparece(t, T.hunde)}>
            <Flecha x1={300} y1={1300} x2={700} y2={1430} color={C.yellow} />
          </g>
          <g opacity={aparece(t, T.tension) * (1 - suelta)}>
            <circle cx={620} cy={1000} r={40 + 20 * tension + 6 * Math.sin(t * 12)} fill="none" stroke={ROJO} strokeWidth={8} />
          </g>
        </g>
        <Texto x={540} y={640} size={42} color={C.yellow} op={aparece(t, T.tension) * (1 - suelta)}>
          siglos acumulando tensión
        </Texto>
        <Texto x={540} y={640} size={46} color={ROJO} op={suelta}>
          ¡se soltó de golpe!
        </Texto>
        <g opacity={aparece(t, T.mil)}>
          <Cifra x={540} y={800} texto="~1.000 km" sub="de falla" color={C.white} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.solto} x={620} y={1000} r={380} color={ROJO} />
    </>
  );
};

// E. El suelo bajó dos metros y aparecieron lagos; cada punto de magnitud libera ~30 veces más energía
export const Energia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.suelo, T.metros + 0.4], [0, 120], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.suelo, T.yt], [1, 1.05])}>
      <g opacity={1 - aparece(t, T.escala)}>
        <rect x={-60} y={900 + baja} width={1200} height={620} fill="#6A8A4A" />
        <rect x={200} y={900 + baja} width={680} height={baja} fill="#3A8AD8" opacity={aparece(t, T.lagos)} />
        <line x1={120} y1={900} x2={120} y2={900 + baja} stroke={C.yellow} strokeWidth={6} />
        <Texto x={300} y={860} size={44} color={C.yellow} op={aparece(t, T.metros)}>
          -2 metros
        </Texto>
        <Texto x={540} y={1300} size={40} color={C.white} op={aparece(t, T.lagos)}>
          nuevos lagos
        </Texto>
      </g>
      <g opacity={aparece(t, T.escala)}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={260 + i * 250} cy={1150} r={30 * Math.pow(2.2, i)} fill={ROJO} opacity={0.4 + i * 0.2} />
            <Texto x={260 + i * 250} y={1400} size={40} color={C.white}>
              {`${7 + i}`}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={720} size={48} color={C.yellow} op={aparece(t, T.treinta)}>
          ×30 por cada punto
        </Texto>
        <Texto x={540} y={800} size={36} color={C.white} op={aparece(t, T.energia)}>
          de energía
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. ¿Y el tsunami? 15 h después golpeó Hawái y casi un día después, Japón
export const Tsunami: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const avance = interpolate(t, [T.yt, T.japon + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yt, T.eso], [1, 1.06])}>
        <rect x={-60} y={700} width={1200} height={820} fill="#1E5A9A" />
        <path d="M 1000 1000 L 1140 960 L 1140 1500 L 1040 1500 Z" fill="#4A8A4A" />
        <path d="M -60 760 L 140 800 L 100 1000 L -60 1040 Z" fill="#4A8A4A" />
        <circle cx={540} cy={900} r={24} fill="#4A8A4A" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={1020} cy={1200} r={Math.max(0, avance * 1100 - i * 60)} fill="none" stroke={C.white} strokeWidth={8 - i * 2} opacity={0.8 - i * 0.2} />
        ))}
        <Texto x={540} y={850} size={36} color={C.yellow} op={aparece(t, T.hawai)}>
          Hawái: 15 h
        </Texto>
        <Texto x={150} y={1100} size={36} color={C.yellow} op={aparece(t, T.japon)}>
          Japón: ~1 día
        </Texto>
        <Texto x={540} y={640} size={46} color={C.white} op={aparece(t, T.yt)}>
          ¿y el tsunami?
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.hawai} x={540} y={900} n={16} color={C.white} semilla="hawai" />
    </>
  );
};

// G. Cierre: por eso es el terremoto más fuerte jamás medido (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
