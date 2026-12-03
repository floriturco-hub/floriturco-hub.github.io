import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/plagabaile/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Estrasburgo, julio de 1518: empezó con Frau Troffea; las autoridades contrataron músicos y
// escenarios. John Waller lo explica como enfermedad psicógena masiva tras hambrunas; los llevaron al santuario de San Vito.
export const T = {
  quinientos: 1.96, // quinientos
  final: 6.40, // final
  mujer: 10.04, // mujer
  decenas: 14.14, // decenas
  murieron: 17.53, // murieron
  medicos: 19.34, // médicos
  musicos: 22.47, // músicos
  peor: 23.71, // peor
  psicologica: 26.11, // psicológica
  hambre: 28.22, // hambre
  yp: 29.70, // ¿Y
  santuario: 31.53, // santuario
  calmaron: 33.74, // calmaron
  eso: 34.69, // eso
  fin: 36.36, // FIN
};

const CALLE = "#5A4A3A";
const COLS = ["#9A5A6A", "#5A6A9A", "#6A8A5A", "#9A7A4A"];

// Bailarín: Persona que salta y se balancea
const Bailarin: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly i: number; readonly op?: number; readonly quieto?: boolean }> = ({ x, y, s, t, i, op = 1, quieto = false }) => (
  <g transform={quieto ? undefined : `rotate(${12 * Math.sin(t * 6 + i)} ${x} ${y})`}>
    <Persona x={x} y={y - (quieto ? 0 : 20 * Math.abs(Math.sin(t * 6 + i)))} s={s} color={COLS[i % 4]} op={op} />
  </g>
);

const Fondo: React.FC = () => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#2A2238" />
    {[0, 260, 520, 780].map((x, i) => (
      <path key={x} d={`M ${x - 40} 1100 L ${x - 40} 820 L ${x + 90} 700 L ${x + 220} 820 L ${x + 220} 1100 Z`} fill={i % 2 ? "#E8D8B8" : "#D8C8A8"} stroke="#5A3A2A" strokeWidth={6} />
    ))}
    <rect x={-60} y={1100} width={1200} height={420} fill={CALLE} />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Fondo />
    {[280, 540, 800].map((x, i) => (
      <Bailarin key={x} x={x} y={1320} s={1.3} t={t} i={i} />
    ))}
    <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿bailaron hasta morir?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.quinientos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1518, Estrasburgo: cientos bailaron sin parar + bucle abierto (cómo los detuvieron)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.quinientos, T.mujer], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={190} y={620} w={700} h={110} op={aparece(t, T.quinientos)}>
        <Texto x={540} y={694} size={48} color={C.yellow}>
          Estrasburgo, 1518
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.mujer} texto="cómo los detuvieron: al final" />
    </Lienzo>
  );
};

// C. Una mujer bailó durante días; se le unieron decenas y luego cientos; algunos murieron agotados
export const Contagio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = t < T.decenas ? 1 : t < T.decenas + 1.2 ? 5 : 15;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mujer, T.medicos], [1, 1.05])}>
        <Fondo />
        {Array.from({ length: n }, (_, i) => (
          <Bailarin key={i} x={n === 1 ? 540 : 100 + (i % 5) * 220} y={n === 1 ? 1320 : 1200 + Math.floor(i / 5) * 120} s={n === 1 ? 1.4 : 0.8} t={t} i={i} quieto={t > T.murieron && i % 4 === 3} op={t > T.murieron && i % 4 === 3 ? 0.4 : 1} />
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.mujer)}>
          {t < T.decenas ? "una mujer bailó durante días" : t < T.murieron ? "decenas... luego cientos" : "algunos murieron agotados"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.decenas} x={540} y={1200} tam={120} color={C.yellow} />
    </>
  );
};

// D. Los médicos contrataron músicos: fue peor; hoy, enfermedad psicológica colectiva por hambre y miedo
export const Causa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.medicos, T.yp], [1, 1.05])}>
        <Fondo />
        {t < T.psicologica ? (
          <g>
            <Persona x={200} y={1320} s={1.2} color="#2A2A2A" op={aparece(t, T.medicos)} />
            {[620, 820].map((x, i) => (
              <g key={x} opacity={aparece(t, T.musicos - 0.4)}>
                <Persona x={x} y={1320} s={1.1} color="#8A3A3A" />
                <ellipse cx={x + 50} cy={1200} rx={30} ry={44} fill="#C8883A" transform={`rotate(${20 * Math.sin(t * 8 + i)} ${x + 50} 1200)`} />
              </g>
            ))}
            <Texto x={540} y={1460} size={60} color={C.red} op={aparece(t, T.peor)}>
              ¡fue peor!
            </Texto>
          </g>
        ) : (
          <g>
            <circle cx={540} cy={1060} r={200} fill="#E8A8B8" opacity={0.25 + 0.1 * Math.sin(t * 4)} />
            <path d="M 400 1060 Q 400 900 540 900 Q 680 900 680 1060 Q 680 1180 540 1180 Q 400 1180 400 1060 Z" fill="#E8A8B8" />
            {["hambre", "miedo"].map((s, i) => (
              <Texto key={s} x={i ? 860 : 220} y={1340} size={48} color={C.orange} op={aparece(t, T.hambre + i * 0.6)}>
                {s}
              </Texto>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.medicos)}>
          {t < T.musicos ? "«que bailen hasta curarse»" : t < T.psicologica ? "contrataron músicos" : "enfermedad psicológica colectiva"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.psicologica} x={540} y={1040} tam={120} color={C.purple} />
    </>
  );
};

// E. ¿Y cómo pararon? Los llevaron a un santuario a rezar y se calmaron poco a poco
export const Santuario: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const calma = aparece(t, T.calmaron - 0.6);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A3A5A" />
        <g opacity={aparece(t, T.santuario)}>
          <path d="M 300 1200 L 300 900 L 540 720 L 780 900 L 780 1200 Z" fill="#C8B898" stroke="#5A4A3A" strokeWidth={8} />
          <rect x={500} y={1040} width={80} height={160} rx={40} fill="#5A3A2A" />
          <rect x={530} y={760} width={20} height={80} fill={C.yellow} />
          <rect x={510} y={780} width={60} height={20} fill={C.yellow} />
        </g>
        <rect x={-60} y={1200} width={1200} height={320} fill="#6A5A4A" />
        {[200, 380, 700, 880].map((x, i) => (
          <Bailarin key={x} x={x} y={1400} s={0.9} t={t * (1 - calma)} i={i} quieto={calma > 0.9} />
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.santuario ? "¿y cómo pararon?" : t < T.calmaron - 0.6 ? "a rezar a un santuario" : "y poco a poco se calmaron"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.santuario} x={540} y={950} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso bailaron hasta morir (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
