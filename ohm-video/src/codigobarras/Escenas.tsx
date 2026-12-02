import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/codigobarras/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Código EAN/UPC; primer escaneo: Troy, Ohio, 26 de junio de 1974.
export const T = {
  rayas: 0.62, // rayas
  compras: 2.76, // compras
  instante: 4.80, // instante
  final: 5.72, // final
  numeros: 8.72, // números
  maquina: 10.10, // máquina
  laser: 11.02, // láser
  negras: 13.26, // negras
  reflejan: 15.94, // reflejan
  cada: 16.66, // Cada
  grosor: 19.80, // grosor
  primeros: 20.64, // primeros
  empresa: 23.74, // empresa
  producto: 25.34, // producto
  ultimo: 26.22, // último
  cuenta: 28.06, // cuenta
  equivoca: 29.92, // equivoca
  cuadra: 31.42, // cuadra
  primero2: 32.38, // primero
  supermercado: 35.10, // supermercado
  chicles: 37.66, // chicles
  eso: 38.40, // Eso
  fin: 39.64, // FIN
};

// Patrón de anchos (módulos) para un código de ejemplo
const ANCHOS = [1, 1, 1, 3, 2, 1, 1, 2, 2, 1, 2, 1, 1, 4, 1, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 1, 1, 1, 1, 3, 2, 1, 1, 2, 2, 2, 1, 1, 4, 1, 1, 1, 1, 1, 1];
const DIGITOS = "7501234567893";

const Codigo: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly grupos?: number; readonly control?: number }> = ({ x, y, w = 700, h = 340, grupos = 0, control = 0 }) => {
  const total = ANCHOS.reduce((a, b) => a + b, 0);
  const m = w / total;
  let cx = x - w / 2;
  const barras: React.ReactNode[] = [];
  ANCHOS.forEach((a, i) => {
    if (i % 2 === 0) barras.push(<rect key={i} x={cx} y={y - h / 2} width={a * m} height={h} fill="#1A1A1A" />);
    cx += a * m;
  });
  const colores = ["#F8C848", C.cyan, "#3DDC84"];
  return (
    <g>
      <rect x={x - w / 2 - 40} y={y - h / 2 - 30} width={w + 80} height={h + 130} rx={16} fill="#FFFFFF" />
      {barras}
      {DIGITOS.split("").map((d, i) => {
        const grupo = i < 3 ? 0 : i < 7 ? 1 : i < 12 ? 2 : 3;
        const col = grupo === 3 ? (control > 0.5 ? C.red : "#1A1A1A") : grupos > 0.5 ? colores[grupo] : "#1A1A1A";
        return (
          <text key={i} x={x - w / 2 + (i + 0.5) * (w / 13)} y={y + h / 2 + 70} textAnchor="middle" fontSize={44} fontWeight={800} fill={col} fontFamily="monospace">
            {d}
          </text>
        );
      })}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Codigo x={540} y={1040 + 6 * Math.sin(t * 2)} />
    <Texto x={540} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿qué dicen estas rayas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.compras], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFFFFF" />
    </>
  );
};

// B. En casi todo lo que compras; la caja las lee al instante + bucle abierto (el primero)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const barrido = (t * 1.5) % 1;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.compras, T.numeros], [1, 1.05])}>
        <Codigo x={540} y={1040} w={600} h={280} />
        <line x1={200} y1={900 + 280 * barrido} x2={880} y2={900 + 280 * barrido} stroke={C.red} strokeWidth={6} opacity={aparece(t, T.instante - 0.3)} filter="url(#brillo)" />
        <Texto x={540} y={1360} size={56} color="#3DDC84" op={aparece(t, T.instante)}>
          ¡bip!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.numeros} texto="el primer producto escaneado: al final" />
      </Lienzo>
    </>
  );
};

// C. Números para una máquina: el láser barre; las negras absorben, los espacios blancos reflejan
export const Laser: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = 200 + ((t - T.laser) * 300) % 680;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.numeros, T.cada], [1, 1.05])}>
        <Codigo x={540} y={1060} w={680} h={300} />
        <line x1={x} y1={880} x2={x} y2={1240} stroke={C.red} strokeWidth={8} opacity={aparece(t, T.laser)} filter="url(#brillo)" />
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.numeros)}>
          números para una máquina
        </Texto>
        <g opacity={aparece(t, T.negras)}>
          <Flecha x1={300} y1={760} x2={300} y2={860} color={C.red} />
          <Texto x={300} y={1420} size={30} color={C.white}>
            negra: absorbe
          </Texto>
        </g>
        <g opacity={aparece(t, T.reflejan)}>
          <Flecha x1={780} y1={860} x2={780} y2={760} color={C.red} />
          <Texto x={780} y={1420} size={30} color={C.white}>
            blanco: refleja
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// D. Cada número: dos rayas y dos espacios de distinto grosor
export const Digito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mod = [0, 0, 1, 1, 1, 0, 1];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cada, T.primeros], [1, 1.05])}>
        <rect x={200} y={820} width={680} height={440} rx={16} fill="#FFFFFF" />
        {mod.map((v, i) => (
          <rect key={i} x={240 + i * 86} y={860} width={86} height={360} fill={v ? "#1A1A1A" : "#FFFFFF"} opacity={aparece(t, T.cada + i * 0.08)} />
        ))}
        <Texto x={540} y={680} size={44} color={C.yellow} op={aparece(t, T.cada)}>
          un número = 2 rayas + 2 espacios
        </Texto>
        <Texto x={540} y={1360} size={38} color={C.white} op={aparece(t, T.grosor)}>
          de distinto grosor
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Primeros dígitos: registro y empresa; los siguientes: el producto
export const Partes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.primeros, T.ultimo], [1, 1.05])}>
        <Codigo x={540} y={980} w={700} h={300} grupos={aparece(t, T.primeros)} />
        <Texto x={260} y={1300} size={30} color="#F8C848" op={aparece(t, T.primeros)}>
          registro
        </Texto>
        <Texto x={500} y={1300} size={30} color={C.cyan} op={aparece(t, T.empresa)}>
          empresa
        </Texto>
        <Texto x={790} y={1300} size={30} color="#3DDC84" op={aparece(t, T.producto)}>
          producto
        </Texto>
      </Lienzo>
    </>
  );
};

// F. El último es de control: sale de una cuenta; si el lector se equivoca, no cuadra
export const Control: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ultimo, T.primero2], [1, 1.05])}>
        <Codigo x={540} y={980} w={700} h={300} grupos={1} control={aparece(t, T.ultimo)} />
        <Texto x={540} y={680} size={40} color={C.red} op={aparece(t, T.ultimo)}>
          el último: de control
        </Texto>
        <Texto x={540} y={1300} size={34} color={C.white} op={aparece(t, T.cuenta)}>
          sale de una cuenta con los demás
        </Texto>
        <Cruz x={540} y={1400} s={40} op={aparece(t, T.cuadra)} />
      </Lienzo>
    </>
  );
};

// G. 1974, supermercado de Ohio: un paquete de chicles
export const Chicles: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.primero2, T.eso], [1, 1.06])}>
        <Cifra x={540} y={720} texto="1974" sub="supermercado de Ohio, EE. UU." op={aparece(t, T.supermercado - 0.3)} color={C.yellow} w={620} />
        <g opacity={aparece(t, T.chicles - 0.2)} transform="translate(540 1120)">
          <rect x={-200} y={-80} width={400} height={160} rx={16} fill="#F8E048" />
          <rect x={-200} y={-30} width={400} height={60} fill="#E8A030" />
          <rect x={-60} y={-60} width={120} height={50} fill="#FFFFFF" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={-52 + i * 18} y={-56} width={i % 2 ? 6 : 10} height={40} fill="#1A1A1A" />
          ))}
        </g>
        <Texto x={540} y={1340} size={44} color="#F8E048" op={aparece(t, T.chicles)}>
          ¡un paquete de chicles!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.chicles} x={740} y={1060} tam={90} color="#F8E048" />
      <Particulas t={t} d={T.chicles} x={540} y={1120} n={20} semilla="cb" velocidad={240} gravedad={300} vida={0.8} duracion={0.2} colores={["#F8E048", "#FFFFFF"]} />
      <Onda t={t} d={T.chicles} x={540} y={1120} r={280} color="#F8E048" />
    </>
  );
};

// H. Cierre: eso dicen estas rayas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
