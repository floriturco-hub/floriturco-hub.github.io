import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tomatesabor/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Powell et al., Science (2012).
export const T = {
  sabe: 1.00, // sabe
  rojo: 1.88, // rojo
  agua: 4.64, // agua
  final: 5.52, // final
  supermercado: 9.36, // supermercado
  verdes: 10.60, // verdes
  camaras: 11.76, // cámaras
  azucar: 14.70, // azúcar
  algo: 16.14, // algo
  decadas: 17.26, // décadas
  parejos: 19.18, // parejos
  hombros: 21.28, // hombros
  venden: 23.06, // venden
  gen2: 24.46, // gen
  estudio: 26.26, // estudio
  mutacion: 28.62, // mutación
  llamado: 29.92, // llamado
  fabricar: 32.34, // fabricar
  elegir: 34.76, // elegir
  sosos: 37.76, // sosos
  eso: 38.76, // eso
  fin: 40.30, // FIN
};

const ROJO = "#E0352B";
const VERDE = "#4CAF50";

// Tomate; hombros = cuánto verde arriba (0..1); madurez 0 (verde) .. 1 (rojo)
const Tomate: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly hombros?: number; readonly madurez?: number; readonly brillo?: number }> = ({ x, y, s = 1, hombros = 0, madurez = 1, brillo = 1 }) => {
  const r = Math.round(76 + (224 - 76) * madurez);
  const g = Math.round(175 + (53 - 175) * madurez);
  const b = Math.round(80 + (43 - 80) * madurez);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={130} ry={110} fill={`rgb(${r},${g},${b})`} />
      <path d="M -110 -50 Q 0 -120 110 -50 Q 60 -70 0 -66 Q -60 -70 -110 -50 Z" fill={VERDE} opacity={hombros} />
      <ellipse cx={0} cy={-80} rx={120} ry={40} fill={VERDE} opacity={hombros * 0.7} />
      <path d="M 0 -110 L -40 -130 L -10 -112 L -20 -150 L 6 -114 L 30 -146 L 18 -110 L 50 -126 Z" fill="#2E7D32" />
      <ellipse cx={-50} cy={-30} rx={26} ry={16} fill="#FFFFFF" opacity={0.35 * brillo} />
    </g>
  );
};

const Medidor: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly op?: number }> = ({ x, y, v, op = 1 }) => (
  <g opacity={op}>
    <rect x={x - 200} y={y} width={400} height={36} rx={18} fill="#2A2640" />
    <rect x={x - 200} y={y} width={400 * v} height={36} rx={18} fill={C.yellow} />
    <Texto x={x} y={y - 18} size={30} color={C.yellow}>
      azúcar
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Tomate x={540} y={1060 + 8 * Math.sin(t * 2)} s={1.8} />
    <Texto x={860} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este tomate no sabe?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.rojo], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROJO} />
    </>
  );
};

// B. Rojo, redondo, perfecto... pero sabe a agua + bucle abierto (el gen)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rojo, T.supermercado], [1, 1.05])}>
        <Tomate x={540} y={1040} s={1.6} />
        <Destello t={t} d={T.rojo + 0.4} x={470} y={960} tam={70} color="#FFFFFF" />
        <g opacity={aparece(t, T.agua)}>
          <path d="M 860 1180 Q 820 1250 860 1280 Q 900 1250 860 1180 Z" fill="#6AB8FF" />
          <Texto x={540} y={1400} size={48} color="#6AB8FF">
            sabe a agua
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.supermercado} texto="el gen que lo volvió soso: al final" />
      </Lienzo>
    </>
  );
};

// C. Se cosechan verdes y maduran en cámaras, lejos de la planta: menos azúcar
export const Camara: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mad = interpolate(t, [T.camaras, T.camaras + 1.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.supermercado, T.algo], [1, 1.05])}>
        <rect x={160} y={820} width={760} height={420} rx={24} fill="#2A3040" stroke="#5A6A80" strokeWidth={8} opacity={aparece(t, T.camaras - 0.2)} />
        <Texto x={540} y={880} size={34} color={C.cyan} op={aparece(t, T.camaras)}>
          cámara de maduración
        </Texto>
        {[0, 1, 2].map((i) => (
          <Tomate key={i} x={320 + i * 220} y={1060} s={0.75} madurez={mad} brillo={0.5} />
        ))}
        <Texto x={540} y={680} size={40} color={VERDE} op={aparece(t, T.verdes)}>
          cosechados verdes
        </Texto>
        <Medidor x={540} y={1340} v={0.25} op={aparece(t, T.azucar)} />
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.azucar)}>
          menos azúcar
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Hace décadas se eligieron tomates que maduran parejos, sin hombros verdes: se venden mejor
export const Parejos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.algo, T.gen2], [1, 1.05])}>
        <Tomate x={310} y={1030} s={1.05} hombros={1} />
        <Tomate x={770} y={1030} s={1.05} hombros={0} />
        <Texto x={310} y={1230} size={32} color={VERDE} op={aparece(t, T.hombros)}>
          hombros verdes
        </Texto>
        <Texto x={770} y={1230} size={32} color={ROJO} op={aparece(t, T.parejos)}>
          rojo parejo
        </Texto>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.decadas)}>
          hace décadas se eligieron...
        </Texto>
        <g opacity={aparece(t, T.venden)}>
          <rect x={660} y={1290} width={220} height={80} rx={16} fill={C.card} stroke={C.yellow} strokeWidth={4} />
          <Texto x={770} y={1345} size={38} color={C.yellow}>
            ¡vendido!
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.venden} x={870} y={1290} tam={70} color={C.yellow} />
    </>
  );
};

// E. Estudio de 2012 en Science: la mutación apaga GLK2, que fabrica azúcar en los hombros verdes
export const Gen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fabrica = aparece(t, T.fabricar);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gen2, T.elegir], [1, 1.05])}>
        <Cifra x={540} y={700} texto="2012" sub="estudio en la revista Science" op={aparece(t, T.estudio - 0.2) * (1 - aparece(t, T.llamado - 0.5))} color={C.yellow} w={640} />
        <Cifra x={540} y={700} texto="gen GLK2" sub="apagado por la mutación" op={aparece(t, T.llamado)} color={C.red} w={640} />
        <g transform="translate(540 1060)">
          {new Array(12).fill(0).map((_, i) => (
            <g key={i}>
              <circle cx={-330 + i * 60} cy={30 * Math.sin(i * 0.9 + t * 2)} r={14} fill={C.cyan} />
              <circle cx={-330 + i * 60} cy={-30 * Math.sin(i * 0.9 + t * 2)} r={14} fill={C.purpleLight} />
              <line x1={-330 + i * 60} y1={30 * Math.sin(i * 0.9 + t * 2)} x2={-330 + i * 60} y2={-30 * Math.sin(i * 0.9 + t * 2)} stroke="#5A6080" strokeWidth={4} />
            </g>
          ))}
          <rect x={-60} y={-60} width={120} height={120} rx={14} fill="none" stroke={C.red} strokeWidth={6} opacity={aparece(t, T.mutacion)} />
        </g>
        <Cruz x={540} y={1060} s={60} op={aparece(t, T.mutacion + 0.4)} />
        <g opacity={fabrica}>
          <Tomate x={330} y={1330} s={0.6} hombros={1} />
          <rect x={300} y={1180} width={30} height={30} rx={5} fill="#FFFFFF" transform={`translate(0 ${-20 * ((t * 1.5) % 1)})`} />
          <Texto x={330} y={1460} size={30} color={C.white}>
            con GLK2: azúcar
          </Texto>
          <Tomate x={750} y={1330} s={0.6} hombros={0} />
          <Texto x={750} y={1460} size={30} color={C.grey}>
            sin GLK2: poco
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.mutacion + 0.4} x={540} y={1060} r={220} color={C.red} />
    </>
  );
};

// F. Al elegir tomates bonitos, sin querer elegimos tomates sosos
export const Elegir: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.sosos - 0.4, T.sosos + 0.6], [0.8, 0.2], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.elegir, T.eso], [1, 1.06])}>
        {new Array(6).fill(0).map((_, i) => (
          <Tomate key={i} x={240 + (i % 3) * 300} y={880 + Math.floor(i / 3) * 230} s={0.7} />
        ))}
        <Medidor x={540} y={1350} v={baja} />
        <Texto x={540} y={680} size={44} color={C.white} op={aparece(t, T.elegir)}>
          bonitos = sosos
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.sosos} x={540} y={1360} n={20} semilla="so" velocidad={220} gravedad={300} vida={0.8} duracion={0.2} colores={[C.grey, C.yellow]} />
    </>
  );
};

// G. Cierre: por eso este tomate no sabe (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
