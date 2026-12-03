import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aceitesalta/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Aceite de fritura ~180 °C; el agua (más densa) se hunde, hierve de golpe y el vapor ocupa
// ~1.700 veces su volumen líquido. En un incendio de aceite, el agua lo empeora: se sofoca tapando la olla.
export const T = {
  gota: 2.69, // gota
  final: 6.84, // final
  ochenta: 11.35, // ochenta
  hervir: 14.40, // hervir
  pesada: 16.07, // pesada
  hunde: 18.36, // hunde
  fondo: 19.56, // fondo
  vapor: 22.29, // vapor
  setecientas: 24.51, // setecientas
  burbuja: 27.20, // burbuja
  lanza: 28.69, // lanza
  yp: 31.05, // ¿Y
  nunca: 32.51, // nunca
  tapa: 33.89, // tapa
  oxigeno: 35.85, // oxígeno
  eso: 37.93, // eso
  fin: 39.71, // FIN
};

const FONDO = "#2A1E1A";
const ACEITE = "#E8B83A";

// Sartén/olla en corte con aceite; `gota` posición y de la gota (null = sin gota); `burbuja` radio
const Olla: React.FC<{ readonly t: number; readonly gotaY?: number; readonly burbuja?: number; readonly llama?: number; readonly tapa?: number }> = ({ t, gotaY, burbuja = 0, llama = 0, tapa = 0 }) => (
  <g>
    <rect x={200} y={1040} width={680} height={320} fill={ACEITE} opacity={0.85} />
    {Array.from({ length: 8 }, (_, i) => (
      <circle key={i} cx={240 + i * 85} cy={1300 - ((t * 60 + i * 37) % 240)} r={6} fill="#FFF0B8" opacity={0.6} />
    ))}
    <path d="M 180 960 L 200 1370 L 880 1370 L 900 960" stroke="#5A5A62" strokeWidth={18} fill="none" />
    <rect x={160} y={1370} width={760} height={20} fill="#3A3A42" />
    {gotaY !== undefined && <path d={`M 540 ${gotaY - 30} q -24 34 0 48 q 24 -14 0 -48 Z`} fill={C.cyan} />}
    {burbuja > 0 && <circle cx={540} cy={1340 - burbuja} r={burbuja} fill="#FFFFFF" opacity={0.75} />}
    {llama > 0 && (
      <g opacity={llama}>
        {[-1, 0, 1].map((k) => (
          <path key={k} d={`M ${540 + k * 160 - 70} 1040 Q ${540 + k * 160} ${760 - 40 * Math.sin(t * 6 + k)} ${540 + k * 160 + 70} 1040 Z`} fill={C.orange} />
        ))}
      </g>
    )}
    {tapa > 0 && <rect x={170} y={interpolate(tapa, [0, 1], [700, 940])} width={740} height={24} rx={10} fill="#8A8A92" />}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Olla t={t} />
    {Array.from({ length: 10 }, (_, i) => {
      const p = (t * 0.8 + i / 10) % 1;
      const a = -Math.PI / 2 + (i - 4.5) * 0.25;
      return <circle key={i} cx={540 + Math.cos(a) * p * 400} cy={1040 + Math.sin(a) * p * 400 + p * p * 200} r={10} fill={ACEITE} opacity={(1 - p) * 0.9} />;
    })}
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el aceite explota con agua?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.gota], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Una gota de agua lo hace saltar por todas partes + bucle abierto (qué hacer si se prende fuego)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gota, T.ochenta], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Olla t={t} gotaY={t < T.gota + 1.2 ? interpolate(t, [T.gota, T.gota + 1.2], [700, 1040], clamp) : undefined} />
        <BucleAbierto t={t} d={T.final} hasta={T.ochenta} texto="si se prende fuego: al final" />
      </Lienzo>
      <Particulas t={t} d={T.gota + 1.2} x={540} y={1040} n={22} semilla="ac" velocidad={420} gravedad={500} vida={1} duracion={0.3} colores={[ACEITE, "#FFF0B8"]} />
    </>
  );
};

// C. El aceite está a ~180 °C, casi el doble de lo que necesita el agua para hervir; el agua pesa más y la gota se hunde
export const Hunde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ochenta, T.fondo], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Olla t={t} gotaY={t > T.pesada ? interpolate(t, [T.pesada, T.hunde + 0.6], [1040, 1330], clamp) : undefined} />
      <g opacity={aparece(t, T.ochenta)}>
        <Tarjeta x={100} y={760} w={380} h={110} op={1}>
          <Texto x={290} y={834} size={52} color={ACEITE}>
            aceite 180 °C
          </Texto>
        </Tarjeta>
      </g>
      <g opacity={aparece(t, T.hervir - 0.6)}>
        <Tarjeta x={600} y={760} w={380} h={110} op={1}>
          <Texto x={790} y={834} size={52} color={C.cyan}>
            agua 100 °C
          </Texto>
        </Tarjeta>
      </g>
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.pesada)}>
        el agua pesa más: se hunde
      </Texto>
    </Lienzo>
  );
};

// D. En el fondo hierve al instante: el vapor ocupa ~1.700 veces más; la burbuja crece y lanza aceite hirviendo
export const Vapor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const b = interpolate(t, [T.vapor - 0.6, T.burbuja + 0.8], [10, 150], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fondo, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Olla t={t} burbuja={t > T.lanza ? 0 : b} gotaY={t < T.vapor - 0.6 ? 1330 : undefined} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.fondo)}>
          {t < T.vapor ? "hierve al instante" : t < T.burbuja ? "se convierte en vapor" : "¡la burbuja estalla!"}
        </Texto>
        <Tarjeta x={290} y={760} w={500} h={110} op={aparece(t, T.setecientas - 0.4)}>
          <Texto x={540} y={834} size={56} color={C.yellow}>
            ×1.700
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.lanza} x={540} y={1040} n={28} semilla="va" velocidad={520} gravedad={600} vida={1.1} duracion={0.3} colores={[ACEITE, "#FFF0B8", "#FFFFFF"]} />
      <Destello t={t} d={T.lanza} x={540} y={1040} tam={150} color={C.orange} />
    </>
  );
};

// E. ¿Y si se prende fuego? Nunca agua: tapa la olla y apaga el fuego; sin oxígeno la llama se apaga
export const Fuego: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tapa = interpolate(t, [T.tapa, T.tapa + 0.6], [0, 1], clamp);
  const llama = 1 - interpolate(t, [T.oxigeno - 0.3, T.oxigeno + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Olla t={t} llama={llama} tapa={tapa} />
        <g opacity={aparece(t, T.nunca) * (1 - aparece(t, T.tapa))}>
          <path d="M 860 760 L 960 700 L 980 760 L 900 820 Z" fill={C.cyan} />
          <Cruz x={900} y={760} s={70} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.nunca ? "¿y si se prende fuego?" : t < T.tapa ? "¡nunca le eches agua!" : "tapa la olla"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.oxigeno)}>
          <Texto x={540} y={1466} size={40} color={"#3AE87A"}>
            sin oxígeno, la llama se apaga
          </Texto>
        </Tarjeta>
        <Visto x={900} y={900} s={60} op={aparece(t, T.oxigeno + 0.6)} />
      </Lienzo>
      <Onda t={t} d={T.tapa + 0.6} x={540} y={950} r={360} color={C.white} />
    </>
  );
};

// F. Cierre: por eso el aceite explota con agua (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
