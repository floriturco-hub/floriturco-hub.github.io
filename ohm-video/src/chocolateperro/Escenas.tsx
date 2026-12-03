import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/chocolateperro/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Teobromina (metilxantina): vida media ~17,5 h en perros frente a ~2-3 h en humanos.
// El chocolate negro tiene varias veces más que el de leche. Los gatos carecen del receptor dulce funcional (gen Tas1r2).
export const T = {
  perro: 3.20, // perro
  final: 5.49, // final
  teobromina: 9.60, // teobromina
  cafeina: 11.86, // cafeína
  horas: 14.11, // horas
  tarda: 15.47, // tarda
  acumula: 17.53, // acumula
  corazon: 19.34, // corazón
  negro: 22.76, // negro
  veterinario: 29.09, // veterinario
  yp: 30.13, // ¿Y
  dulce: 33.67, // dulce
  receptor: 34.91, // receptor
  eso: 35.96, // eso
  fin: 38.33, // FIN
};

const FONDO = "#2A1E1A";
const CHOCO = "#6A3A1A";

const Perro: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly mal?: number }> = ({ x, y, s = 1, mal = 0 }) => (
  <g transform={`translate(${x + mal * 6 * Math.sin(x)} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={60} rx={170} ry={90} fill="#C8904A" />
    <circle cx={150} cy={-40} r={90} fill="#C8904A" />
    <ellipse cx={110} cy={-60} rx={34} ry={60} fill="#8A5A2A" transform="rotate(-20 110 -60)" />
    <circle cx={180} cy={-60} r={10} fill="#1A1A1A" />
    <ellipse cx={236} cy={-20} rx={18} ry={14} fill="#1A1A1A" />
    {[-110, -50, 50, 110].map((dx) => (
      <rect key={dx} x={dx - 16} y={110} width={32} height={90} rx={12} fill="#B8803A" />
    ))}
    <path d="M -170 40 Q -240 0 -230 -60" stroke="#C8904A" strokeWidth={24} fill="none" strokeLinecap="round" />
  </g>
);

const Barra: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string }> = ({ x, y, s = 1, color = CHOCO }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-70} width={240} height={140} rx={10} fill={color} />
    {[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={-110 + i * 76} y={-60 + j * 64} width={68} height={56} rx={6} fill="#000" opacity={0.15} />))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Perro x={420} y={1160} s={1.1} />
    <g transform={`rotate(${6 * Math.sin(t * 2)} 820 1000)`}>
      <Barra x={820} y={1000} s={1} />
    </g>
    <Texto x={540} y={760} size={120} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el chocolate es veneno?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.perro], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. A ti te encanta, pero a tu perro lo puede enfermar + bucle abierto (los gatos ni se interesan)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.perro, T.teobromina], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Cruz x={820} y={820} s={60} op={aparece(t, T.perro + 0.6)} />
      <BucleAbierto t={t} d={T.final} hasta={T.teobromina} texto="por qué a los gatos ni les interesa: al final" />
    </Lienzo>
  );
};

// C. Teobromina, parecida a la cafeína: tú la eliminas en pocas horas, el perro tarda muchísimo más
export const Teobromina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.teobromina, T.acumula], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.teobromina)}>
          {Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return <circle key={i} cx={540 + Math.cos(a) * 70} cy={860 + Math.sin(a) * 70} r={22} fill={i % 2 ? C.cyan : C.red} />;
          })}
          <circle cx={540} cy={860} r={34} fill="#8A8A9A" />
        </g>
        <g opacity={aparece(t, T.horas - 0.6)}>
          <Reloj x={300} y={1200} r={110} frac={interpolate(t, [T.horas - 0.6, T.horas + 0.8], [0, 0.15], clamp)} color={"#3AE87A"} />
          <Texto x={300} y={1370} size={36} color={"#3AE87A"}>
            tú: pocas horas
          </Texto>
        </g>
        <g opacity={aparece(t, T.tarda - 0.4)}>
          <Reloj x={780} y={1200} r={110} frac={((t - T.tarda) * 0.6) % 1} color={C.red} />
          <Texto x={780} y={1370} size={36} color={C.red}>
            perro: muchísimo más
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.teobromina)}>
          {t < T.cafeina ? "teobromina" : "parecida a la cafeína"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.teobromina} x={540} y={860} tam={110} color={C.cyan} />
    </>
  );
};

// D. Se acumula: corazón acelerado, vómitos, temblores; el negro es el más peligroso; si come una barra, al veterinario
export const Acumula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lat = 1 + 0.12 * Math.max(0, Math.sin(t * (t > T.corazon ? 14 : 6)));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.acumula, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.negro ? (
          <g>
            <Perro x={420} y={1160} s={1.1} mal={t > T.corazon ? 1 : 0} />
            <g transform={`translate(780 900) scale(${lat})`}>
              <path d="M 0 40 C -90 -20 -60 -100 0 -60 C 60 -100 90 -20 0 40 Z" fill={C.red} opacity={aparece(t, T.corazon - 0.4)} />
            </g>
          </g>
        ) : (
          <g>
            <Barra x={330} y={1060} s={1.1} color="#3A1A0A" />
            <Texto x={330} y={1220} size={36} color={C.red}>
              negro: mucha
            </Texto>
            <Barra x={760} y={1060} s={1.1} color="#9A6A3A" />
            <Texto x={760} y={1220} size={36} color={C.yellow}>
              leche: menos
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.acumula)}>
          {t < T.corazon ? "se acumula en su sangre" : t < T.negro ? "corazón acelerado, vómitos" : "el negro es el más peligroso"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.veterinario - 0.6)}>
          <Texto x={540} y={1466} size={42} color={C.cyan}>
            llévalo al veterinario
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.negro} x={330} y={1060} tam={120} color={C.red} />
    </>
  );
};

// E. ¿Y los gatos? Tampoco pueden comerlo, pero no sienten el dulce: no tienen el receptor
export const Gatos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform="translate(480 1160)">
          <ellipse cx={0} cy={60} rx={150} ry={80} fill="#8A8A9A" />
          <circle cx={130} cy={-30} r={80} fill="#8A8A9A" />
          <path d="M 80 -90 L 90 -150 L 130 -100 Z M 160 -100 L 190 -150 L 200 -90 Z" fill="#8A8A9A" />
          <circle cx={110} cy={-40} r={9} fill="#1A1A1A" />
          <circle cx={160} cy={-40} r={9} fill="#1A1A1A" />
          <path d="M -150 40 Q -230 -20 -200 -100" stroke="#8A8A9A" strokeWidth={20} fill="none" strokeLinecap="round" />
        </g>
        <Barra x={840} y={1200} s={0.7} />
        <Texto x={760} y={980} size={44} color={C.grey} op={aparece(t, T.dulce)}>
          ...
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.dulce ? "¿y los gatos?" : "no sienten el sabor dulce"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.receptor - 0.6)}>
          <Texto x={540} y={1466} size={42} color={C.purple}>
            les falta el receptor del dulce
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.receptor - 0.6} x={600} y={1100} r={300} color={C.purple} />
    </>
  );
};

// F. Cierre: por eso el chocolate es veneno para tu perro (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
