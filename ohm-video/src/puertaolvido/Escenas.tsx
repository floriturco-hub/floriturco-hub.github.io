import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Burbuja, Cifra, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/puertaolvido/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  puerta: 1.02, // puerta
  vas: 1.86, // Vas
  cocina: 2.26, // cocina
  buscar: 2.68, // buscar
  cruzas: 3.50, // cruzas
  recuerdas: 4.86, // recuerdas
  al: 6.10, // Al
  final: 6.30, // final
  truco: 7.08, // truco
  en: 8.68, // En
  universidad: 9.86, // Universidad
  gabriel: 11.34, // Gabriel
  voluntarios: 13.30, // voluntarios
  objetos: 14.38, // objetos
  otro: 15.56, // otro
  los: 16.22, // Los
  cruzaban: 16.44, // cruzaban
  olvidaban: 17.30, // olvidaban
  recorrian: 18.76, // recorrían
  distancia: 19.62, // distancia
  mismo: 20.82, // mismo
  la: 21.78, // La
  explicacion: 21.96, // explicación
  cerebro: 23.00, // cerebro
  escenas: 24.44, // escenas
  marca: 25.70, // marca
  final2: 26.36, // final
  al2: 26.98, // Al
  archiva: 28.14, // archiva
  anterior: 28.70, // anterior
  nuevo: 30.12, // nuevo
  truco2: 31.02, // truco
  repite: 31.76, // Repite
  caminas: 33.72, // caminas
  asi: 34.68, // Así
  cruza: 35.52, // cruza
  contigo: 36.30, // contigo
  fin: 36.82, // FIN
};

const MADERA = "#A8743A";

// Puerta abierta (marco + hoja girada)
const Puerta: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly abre?: number }> = ({ x, y, s = 1, abre = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-420} width={220} height={420} fill="#0E0B1E" />
    <rect x={-130} y={-440} width={260} height={440} fill="none" stroke="#E9EEF5" strokeWidth={20} />
    <path d={`M 110 -420 L ${110 - 220 * (1 - abre * 0.6)} ${-420 + 30 * abre} L ${110 - 220 * (1 - abre * 0.6)} ${-30 * abre} L 110 0 Z`} fill={MADERA} />
    <circle cx={110 - 200 * (1 - abre * 0.6)} cy={-210} r={10} fill={C.yellow} />
  </g>
);

const Taza: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -36 -30 L 36 -30 L 30 34 Q 0 44 -30 34 Z" fill="#E9EEF5" />
    <path d="M 36 -16 Q 60 -16 58 6 Q 56 24 32 22" stroke="#E9EEF5" strokeWidth={10} fill="none" />
    <path d="M -10 -46 q -10 -14 0 -28 M 10 -46 q -10 -14 0 -28" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.7} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={1300} width={1200} height={220} fill="#2A2440" />
    <Puerta x={540} y={1300} s={1.3} />
    <Persona x={620} y={1240} s={1.1} color={C.purpleLight} />
    <Burbuja x={800} y={780} r={110} op={1}>
      <Texto x={800} y={830} size={130} color={C.yellow} op={q}>
        ?
      </Texto>
    </Burbuja>
  </>
);

// A. Gancho: ¿por qué olvidas tras una puerta?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.vas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Vas a la cocina a buscar algo, cruzas la puerta y ya no recuerdas qué era
export const Cocina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.vas, T.recuerdas], [180, 820], clamp);
  const pasa = aparece(t, T.cruzas + 0.4);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vas, T.al], [1, 1.05])}>
        <rect x={-60} y={1300} width={1200} height={220} fill="#2A2440" />
        <Puerta x={540} y={1300} s={1.3} />
        <Persona x={x} y={1240 + Math.abs(Math.sin(t * 7)) * -8} s={1} color={C.purpleLight} />
        <Burbuja x={x + 130} y={820} r={100} op={aparece(t, T.buscar - 0.3)}>
          <g opacity={1 - pasa}>
            <Taza x={x + 130} y={830} s={1.2} />
          </g>
          <Texto x={x + 130} y={865} size={110} color={C.yellow} op={aparece(t, T.recuerdas)}>
            ?
          </Texto>
        </Burbuja>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.cocina)}>
          vas a la cocina...
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.cruzas + 0.4} x={540} y={1000} r={260} color={C.purpleLight} />
    </>
  );
};

// C. Bucle abierto: el truco para recordarlo
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.al, T.en], [1, 1.05])}>
        <rect x={-60} y={1300} width={1200} height={220} fill="#2A2440" />
        <Puerta x={540} y={1300} s={1.3} />
        <Persona x={820} y={1240} s={1} color={C.purpleLight} />
        <Burbuja x={950} y={820} r={90}>
          <Texto x={950} y={860} size={100} color={C.yellow}>
            ?
          </Texto>
        </Burbuja>
        <BucleAbierto t={t} d={T.final} hasta={T.en} texto="el truco para recordarlo: al final" />
      </Lienzo>
    </>
  );
};

// D. 2011, Universidad de Notre Dame: Radvansky probó con voluntarios que llevaban objetos de un cuarto a otro
export const Estudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const u = ((t - T.objetos) * 0.35) % 1;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.en, T.los], [1, 1.04])}>
        <Cifra x={540} y={640} texto="2011" sub="Univ. de Notre Dame" op={aparece(t, T.en)} color={C.yellow} w={520} />
        <Texto x={540} y={820} size={36} color={C.white} op={aparece(t, T.gabriel)}>
          Gabriel Radvansky
        </Texto>
        <g opacity={aparece(t, T.voluntarios)}>
          <rect x={60} y={980} width={420} height={420} rx={20} fill="#1E1A34" stroke="#5A5478" strokeWidth={6} />
          <rect x={600} y={980} width={420} height={420} rx={20} fill="#1E1A34" stroke="#5A5478" strokeWidth={6} />
          <rect x={470} y={1180} width={140} height={220} fill="#0E0B1E" />
          <Persona x={t > T.objetos ? 200 + 680 * u : 220} y={1340} s={0.7} color={C.cyan} />
          <rect x={(t > T.objetos ? 200 + 680 * u : 220) + 30} y={1230} width={60} height={50} rx={8} fill={MADERA} opacity={aparece(t, T.objetos)} />
        </g>
        <Texto x={540} y={1470} size={36} color={C.cyan} op={aparece(t, T.otro)}>
          objetos de un cuarto a otro
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Los que cruzaban una puerta olvidaban más que los que recorrían la misma distancia en un cuarto
export const Comparacion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.olvidaban, T.mismo + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.los, T.la], [1, 1.04])}>
        {/* con puerta */}
        <g opacity={aparece(t, T.cruzaban)}>
          <Puerta x={300} y={1000} s={0.7} />
          <Texto x={300} y={1060} size={34} color={C.white}>
            con puerta
          </Texto>
          <rect x={220} y={1440 - 300 * k} width={160} height={300 * k} rx={16} fill={C.red} />
        </g>
        {/* mismo cuarto */}
        <g opacity={aparece(t, T.recorrian)}>
          <rect x={640} y={720} width={320} height={280} rx={20} fill="#1E1A34" stroke="#5A5478" strokeWidth={6} />
          <path d="M 680 940 Q 800 760 920 940" stroke={C.cyan} strokeWidth={6} fill="none" strokeDasharray="12 10" />
          <Texto x={800} y={1060} size={34} color={C.white}>
            mismo cuarto
          </Texto>
          <rect x={720} y={1440 - 150 * k} width={160} height={150 * k} rx={16} fill={C.cyan} />
        </g>
        <Texto x={540} y={600} size={40} color={C.red} op={aparece(t, T.olvidaban)}>
          olvidaban más
        </Texto>
        <line x1={160} y1={1442} x2={940} y2={1442} stroke={C.grey} strokeWidth={4} />
      </Lienzo>
    </>
  );
};

// F. El cerebro guarda los recuerdos en escenas; una puerta marca el final de una
export const Escena: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const desliza = interpolate(t, [T.escenas, T.final2 + 0.6], [0, -300], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.la, T.al2], [1, 1.04])}>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.cerebro)}>
          tu cerebro guarda escenas
        </Texto>
        {/* cerebro */}
        <g opacity={aparece(t, T.la) * (1 - aparece(t, T.escenas - 0.4))} transform="translate(540 1000)">
          <ellipse cx={-90} cy={0} rx={150} ry={190} fill="#E8A0B8" />
          <ellipse cx={90} cy={0} rx={150} ry={190} fill="#E8A0B8" />
          {[-120, -40, 40, 120].map((y) => (
            <path key={y} d={`M -210 ${y} q 50 -40 100 0 q 50 40 100 0 q 50 -40 100 0 q 50 40 100 0`} stroke="#C07088" strokeWidth={10} fill="none" strokeLinecap="round" />
          ))}
          <line x1={0} y1={-180} x2={0} y2={180} stroke="#C07088" strokeWidth={10} />
        </g>
        <g transform={`translate(${desliza} 0)`} opacity={aparece(t, T.escenas - 0.3)}>
          <rect x={60} y={820} width={1300} height={360} fill="#15121E" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={100 + i * 310} y={860} width={270} height={280} rx={14} fill={["#3A2A5A", "#2A4A5A", "#5A3A2A", "#2A5A3A"][i]} />
              {i === 0 ? <Taza x={235} y={1010} s={1.4} /> : <Persona x={235 + i * 310} y={1080} s={0.5} color={C.purpleLight} />}
            </g>
          ))}
          {new Array(26).fill(0).map((_, i) => (
            <rect key={`h${i}`} x={80 + i * 50} y={830} width={22} height={16} rx={4} fill="#3A3448" />
          ))}
          {new Array(26).fill(0).map((_, i) => (
            <rect key={`b${i}`} x={80 + i * 50} y={1150} width={22} height={16} rx={4} fill="#3A3448" />
          ))}
          {/* la puerta como corte entre escenas */}
          <g opacity={aparece(t, T.marca)}>
            <rect x={382} y={820} width={16} height={360} fill={C.yellow} filter="url(#brillo)" />
          </g>
        </g>
        <Texto x={540} y={1320} size={38} color={C.yellow} op={aparece(t, T.marca)}>
          una puerta = fin de escena
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Al cruzarla, archiva lo anterior para dejar espacio a lo nuevo
export const Archiva: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mete = interpolate(t, [T.archiva, T.anterior + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.al2, T.truco2], [1, 1.05])}>
        {/* archivador */}
        <g transform="translate(540 1180)">
          <rect x={-200} y={-200} width={400} height={400} rx={20} fill="#5A6070" />
          <rect x={-180} y={-180 + 40 * mete} width={360} height={170} rx={12} fill="#7A8090" />
          <rect x={-40} y={-110 + 40 * mete} width={80} height={20} rx={8} fill="#C8CED8" />
          <rect x={-180} y={20} width={360} height={170} rx={12} fill="#7A8090" />
          <rect x={-40} y={90} width={80} height={20} rx={8} fill="#C8CED8" />
        </g>
        {/* escena anterior que entra al cajón */}
        <g transform={`translate(${540 - 135} ${760 + 330 * mete}) scale(${1 - 0.6 * mete})`} opacity={1 - mete * 0.9}>
          <rect x={0} y={0} width={270} height={220} rx={14} fill="#3A2A5A" />
          <Taza x={135} y={110} s={1.3} />
        </g>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.archiva)}>
          archiva lo anterior
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.cyan} op={aparece(t, T.nuevo)}>
          espacio para lo nuevo
        </Texto>
      </Lienzo>
    </>
  );
};

// H. El truco: repite en voz alta lo que vas a buscar mientras caminas
export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.repite, T.fin], [200, 820], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco2, T.asi], [1, 1.05])}>
        <rect x={-60} y={1300} width={1200} height={220} fill="#2A2440" />
        <Puerta x={600} y={1300} s={1.3} />
        <Persona x={x} y={1240} s={1} color={C.purpleLight} />
        <g opacity={aparece(t, T.repite)}>
          <Tarjeta x={x + 40} y={760} w={380} h={130} />
          <Texto x={x + 230} y={840} size={40} color={C.yellow}>
            «¡la taza!»
          </Texto>
          {[0, 1, 2].map((i) => {
            const u = ((t * 1.4 + i / 3) % 1);
            return <path key={i} d={`M ${x + 60 + u * 40} ${960 - u * 30} q 20 20 0 40`} stroke={C.yellow} strokeWidth={5} fill="none" opacity={1 - u} />;
          })}
        </g>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.truco2)}>
          el truco: repítelo en voz alta
        </Texto>
      </Lienzo>
    </>
  );
};

// I. Cierre: así la idea cruza la puerta contigo
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.asi, T.contigo + 0.4], [400, 700], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.1])}>
        <rect x={-60} y={1300} width={1200} height={220} fill="#2A2440" />
        <Puerta x={600} y={1300} s={1.3} />
        <Persona x={x} y={1240} s={1} color={C.purpleLight} />
        <Burbuja x={x + 130} y={820} r={100}>
          <Taza x={x + 130} y={830} s={1.2} />
        </Burbuja>
        <Visto x={x + 250} y={700} s={50} op={aparece(t, T.contigo)} />
      </Lienzo>
      <Destello t={t} d={T.contigo} x={x + 250} y={700} tam={90} color={C.yellow} />
    </>
  );
};
