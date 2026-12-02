import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aluminio/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Laminado final a doble hoja: cara brillante (rodillo) y mate (hoja contra hoja).
export const T = {
  brillante: 0.72, // brillante
  unos: 1.66, // Unos
  comida: 4.42, // comida
  fuera: 5.80, // fuera
  final: 6.64, // final
  verdad: 8.96, // verdad
  nada: 10.42, // nada
  refleja: 11.72, // refleja
  pequena: 14.82, // pequeña
  nota: 15.84, // nota
  fabricante: 17.50, // fabricante
  igual: 18.72, // igual
  excepcion: 19.94, // excepción
  antiadherente: 21.00, // antiadherente
  cara: 23.20, // cara
  caras2: 25.88, // caras
  fabricacion: 27.22, // fabricación
  hojas: 28.58, // hojas
  rodillos: 29.56, // rodillos
  sale: 32.02, // sale
  mate: 34.22, // mate
  importa: 35.32, // importa
  fin: 36.50, // FIN
};

const BRILLO = "#E9F0FA";
const MATE = "#A8B0BC";

const Rollo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-60} width={520} height={120} rx={20} fill="#C8CED8" />
    <ellipse cx={-260} cy={0} rx={30} ry={60} fill="#8A90A4" />
    <ellipse cx={-260} cy={0} rx={12} ry={26} fill="#5A6070" />
    <path d={`M 260 -60 L 260 60 L ${300 + 10 * Math.sin(t * 2)} 300 L ${-200 + 10 * Math.sin(t * 2)} 300 L -230 60 Z`} fill={BRILLO} />
    <path d={`M -230 60 L ${-200 + 10 * Math.sin(t * 2)} 300 L ${40 + 10 * Math.sin(t * 2)} 300 L 0 60 Z`} fill={MATE} opacity={0.8} />
  </g>
);

const Lamina: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly color: string; readonly texto: string; readonly tc: string }> = ({ x, y, w = 360, color, texto, tc }) => (
  <g>
    <rect x={x - w / 2} y={y - 120} width={w} height={240} rx={10} fill={color} />
    <path d={`M ${x - w / 2 + 30} ${y - 90} L ${x + w / 2 - 60} ${y - 40}`} stroke="#FFFFFF" strokeWidth={8} opacity={color === BRILLO ? 0.8 : 0.1} />
    <Texto x={x} y={y + 170} size={34} color={tc}>
      {texto}
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Rollo x={520} y={960} s={1.2} t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿importa el lado brillante?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.unos], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={BRILLO} />
    </>
  );
};

// B. Unos dicen brillante hacia la comida; otros, hacia fuera + bucle abierto (dos caras)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.unos, T.verdad], [1, 1.05])}>
        <g opacity={aparece(t, T.comida - 0.2)}>
          <Lamina x={300} y={1000} w={340} color={BRILLO} texto="brillo adentro" tc={C.white} />
          <ellipse cx={300} cy={1010} rx={90} ry={50} fill="#C86A3A" />
        </g>
        <g opacity={aparece(t, T.fuera - 0.2)}>
          <Lamina x={780} y={1000} w={340} color={MATE} texto="brillo afuera" tc={C.grey} />
          <ellipse cx={780} cy={1010} rx={90} ry={50} fill="#C86A3A" />
        </g>
        <Texto x={540} y={1010} size={60} color={C.yellow} op={aparece(t, T.fuera)}>
          vs
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.verdad} texto="por qué tiene dos caras: al final" />
      </Lienzo>
    </>
  );
};

// C. Casi no cambia nada: el brillante refleja un poquito más de calor, pero no se nota
export const Nada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.verdad, T.fabricante], [1, 1.05])}>
        <Lamina x={300} y={1080} w={300} color={BRILLO} texto="brillante" tc={C.white} />
        <Lamina x={780} y={1080} w={300} color={MATE} texto="mate" tc={C.grey} />
        <g opacity={aparece(t, T.refleja)}>
          {[0, 1].map((i) => (
            <g key={i}>
              <Flecha x1={200 + i * 480} y1={760} x2={260 + i * 480} y2={940} color={C.orange} grosor={8} />
              <Flecha x1={320 + i * 480} y1={940} x2={380 + i * 480} y2={i ? 820 : 780} color={C.orange} grosor={i ? 5 : 9} />
            </g>
          ))}
        </g>
        <Texto x={540} y={680} size={44} color={C.white} op={aparece(t, T.nada)}>
          casi no cambia nada
        </Texto>
        <Texto x={540} y={1440} size={36} color={C.yellow} op={aparece(t, T.nota)}>
          en la comida no se nota
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Hasta un gran fabricante dice que da igual el lado
export const Igual: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fabricante, T.excepcion], [1, 1.05])}>
        <Rollo x={520} y={980} s={1} t={t} />
        <Tarjeta x={190} y={1280} w={700} h={110} op={aparece(t, T.igual - 0.2)}>
          <Texto x={540} y={1350} size={44} color="#3DDC84">
            da igual el lado
          </Texto>
        </Tarjeta>
        <Visto x={860} y={820} s={50} op={aparece(t, T.igual)} />
        <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.fabricante)}>
          según un gran fabricante
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.igual} x={860} y={820} tam={80} color="#3DDC84" />
    </>
  );
};

// E. Excepción: el papel antiadherente sí tiene una cara que debe tocar la comida
export const Antiadherente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.excepcion, T.caras2], [1, 1.05])}>
        <Lamina x={540} y={1040} w={480} color={MATE} texto="" tc={C.white} />
        <g opacity={aparece(t, T.cara)}>
          <rect x={330} y={960} width={420} height={70} rx={14} fill={C.card} stroke={C.yellow} strokeWidth={4} />
          <Texto x={540} y={1008} size={30} color={C.yellow}>
            esta cara: hacia la comida
          </Texto>
          <ellipse cx={540} cy={1340} rx={140} ry={60} fill="#C86A3A" />
          <Flecha x1={540} y1={1180} x2={540} y2={1270} color={C.yellow} />
        </g>
        <Texto x={540} y={680} size={44} color={C.yellow} op={aparece(t, T.excepcion)}>
          la excepción:
        </Texto>
        <Texto x={540} y={760} size={36} color={C.white} op={aparece(t, T.antiadherente)}>
          el papel antiadherente
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Dos hojas juntas entre rodillos pulidos: la cara del rodillo sale brillante; la otra, mate
export const Rodillos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sep = interpolate(t, [T.sale - 0.2, T.mate + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.caras2, T.importa], [1, 1.06])}>
        <g opacity={aparece(t, T.rodillos - 0.3)}>
          <g transform={`translate(540 880) rotate(${t * 120})`}>
            <circle r={110} fill="#C8CED8" />
            <rect x={-6} y={-100} width={12} height={200} fill="#8A90A4" />
          </g>
          <g transform={`translate(540 1140) rotate(${-t * 120})`}>
            <circle r={110} fill="#C8CED8" />
            <rect x={-6} y={-100} width={12} height={200} fill="#8A90A4" />
          </g>
        </g>
        <g opacity={aparece(t, T.hojas - 0.2)}>
          <rect x={60} y={1000} width={480} height={20} fill={BRILLO} />
          <rect x={60} y={1020} width={480} height={20} fill={BRILLO} />
          <rect x={540} y={1000 - 40 * sep} width={480} height={20} fill={BRILLO} />
          <rect x={540} y={1020 + 40 * sep} width={480} height={20} fill={BRILLO} />
          <rect x={540} y={1014 - 40 * sep} width={480} height={6} fill={MATE} opacity={sep} />
          <rect x={540} y={1020 + 40 * sep} width={480} height={6} fill={MATE} opacity={sep} />
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.hojas)}>
          dos hojas juntas
        </Texto>
        <Texto x={800} y={1300} size={32} color={BRILLO} op={aparece(t, T.sale)}>
          rodillo: brillante
        </Texto>
        <Texto x={800} y={1350} size={32} color={MATE} op={aparece(t, T.mate)}>
          hoja contra hoja: mate
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.mate} x={800} y={1020} n={16} semilla="al" velocidad={220} gravedad={0} vida={0.7} duracion={0.2} colores={[BRILLO, C.yellow]} />
      <Onda t={t} d={T.mate} x={800} y={1020} r={200} color={BRILLO} />
    </>
  );
};

// G. Cierre: no importa el lado brillante (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.importa, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
