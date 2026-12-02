import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/precio999/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Experimento: Anderson y Simester (Chicago y MIT), catálogo de ropa.
export const T = {
  cuesta: 0.58, // cuesta
  casualidad: 2.76, // casualidad
  final: 3.70, // final
  experimento: 4.48, // experimento
  cerebro: 6.16, // cerebro
  izquierda: 7.52, // izquierda
  digito: 10.36, // dígito
  eso: 11.28, // eso
  barato: 13.54, // barato
  centavo: 15.44, // centavo
  efecto: 17.26, // efecto
  en: 19.38, // En
  universidad: 20.38, // Universidad
  catalogos: 22.92, // catálogos
  vestido: 24.40, // vestido
  dolares: 27.72, // dólares
  vendio: 29.68, // vendió
  eso2: 33.22, // eso
  fin: 34.96, // FIN
};

const ETIQ = "#F6D24A";
const mono = "'JetBrains Mono', monospace";

// Etiqueta de precio colgante
const Etiqueta: React.FC<{ readonly x: number; readonly y: number; readonly texto: string; readonly s?: number; readonly r?: number; readonly color?: string }> = ({ x, y, texto, s = 1, r = 0, color = ETIQ }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <line x1={-150} y1={-40} x2={-200} y2={-110} stroke="#C8CED8" strokeWidth={4} />
    <path d="M -150 -70 L 150 -70 L 150 70 L -150 70 L -200 0 Z" fill={color} />
    <circle cx={-160} cy={0} r={12} fill="#0B091D" />
    <text x={20} y={30} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={86} fill="#2A2010">
      {texto}
    </text>
  </g>
);

// Vestido sencillo
const Vestido: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string }> = ({ x, y, s = 1, color = "#E85A8A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 -120 L 40 -120 L 50 -60 L 110 120 L -110 120 L -50 -60 Z" fill={color} />
    <path d="M -40 -120 Q 0 -90 40 -120" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.6} />
    <rect x={-50} y={-66} width={100} height={14} fill="#FFFFFF" opacity={0.5} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Etiqueta x={560} y={1000} texto="9,99" s={1.6} r={8 * Math.sin(t * 2.5)} />
    <Texto x={540} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué todo cuesta 9,99?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.casualidad], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ETIQ} />
    </>
  );
};

// B. No es casualidad + bucle abierto (el experimento)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const precios = ["9,99", "19,99", "4,99", "99,99", "2,99", "49,99"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.casualidad, T.cerebro], [1, 1.05])}>
        {precios.map((p, i) => (
          <g key={p} opacity={aparece(t, T.casualidad - 0.2 + i * 0.12)}>
            <Etiqueta x={300 + (i % 2) * 460} y={820 + Math.floor(i / 2) * 230} texto={p} s={0.8} r={6 * Math.sin(t * 2 + i)} />
          </g>
        ))}
        <BucleAbierto t={t} d={T.final} hasta={T.cerebro} texto="el experimento que lo demuestra: al final" />
      </Lienzo>
    </>
  );
};

// C. Tu cerebro lee de izquierda a derecha y se queda con el primer dígito
export const Lectura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ojo = interpolate(t, [T.izquierda - 0.2, T.izquierda + 1], [220, 860], clamp);
  const foco = aparece(t, T.digito);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cerebro, T.eso], [1, 1.05])}>
        <text x={540} y={1100} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={300}>
          <tspan fill={C.yellow}>9</tspan>
          <tspan fill="#FFFFFF" opacity={1 - foco * 0.75}>,99</tspan>
        </text>
        <g transform={`translate(${ojo} 760)`} opacity={aparece(t, T.izquierda - 0.3)}>
          <path d="M -70 0 Q 0 -60 70 0 Q 0 60 -70 0 Z" fill="#F2F4F8" />
          <circle r={26} fill="#3A6AA8" />
          <circle r={12} fill="#0B091D" />
        </g>
        <path d="M 220 860 L 860 860" stroke={C.cyan} strokeWidth={6} strokeDasharray="14 10" opacity={aparece(t, T.izquierda)} />
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.cerebro)}>
          tu cerebro lee de izquierda a derecha
        </Texto>
        <Texto x={540} y={1300} size={40} color={C.yellow} op={foco}>
          ...y se queda con el primer dígito
        </Texto>
      </Lienzo>
    </>
  );
};

// D. 9,99 parece mucho más barato que 10, aunque solo es un centavo: efecto del dígito izquierdo
export const Barato: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.eso, T.en], [1, 1.05])}>
        <Etiqueta x={300} y={900} texto="9,99" s={1} r={-4} />
        <Etiqueta x={790} y={900} texto="10,00" s={1} r={4} color="#E8ECF2" />
        <Texto x={300} y={1060} size={40} color={C.cyan} op={aparece(t, T.barato)}>
          «barato»
        </Texto>
        <Texto x={790} y={1060} size={40} color={C.red} op={aparece(t, T.barato)}>
          «caro»
        </Texto>
        <Texto x={540} y={1180} size={44} color={C.white} op={aparece(t, T.centavo)}>
          diferencia: 1 centavo
        </Texto>
        <Tarjeta x={140} y={1260} w={800} h={110} op={aparece(t, T.efecto - 0.2)}>
          <Texto x={540} y={1330} size={40} color={C.yellow}>
            efecto del dígito izquierdo
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// E. Chicago y MIT: catálogos con el mismo vestido a 34, 39 y 44 dólares
export const Experimento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const precios = ["34", "39", "44"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.en, T.vendio], [1, 1.04])}>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.universidad)}>
          Universidad de Chicago + MIT
        </Texto>
        {precios.map((p, i) => (
          <g key={p} opacity={aparece(t, T.universidad + i * 0.2)}>
            <rect x={70 + i * 330} y={720} width={280} height={420} rx={20} fill="#F2F4F8" />
            <rect x={70 + i * 330} y={720} width={280} height={60} rx={20} fill="#C8CED8" />
            <Vestido x={210 + i * 330} y={930} s={0.8} />
            <text x={210 + i * 330} y={1110} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={56} fill="#2A2010" opacity={aparece(t, T.dolares - 0.6 + i * 0.3)}>
              {`$${p}`}
            </text>
          </g>
        ))}
        <Texto x={540} y={1240} size={38} color={C.cyan} op={aparece(t, T.vestido)}>
          el mismo vestido
        </Texto>
      </Lienzo>
    </>
  );
};

// F. El de 39 se vendió más que los otros dos, incluso más que el más barato
export const Resultado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.vendio - 0.2, T.vendio + 1], [0, 1], clamp);
  const alt = [0.55, 1, 0.55];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vendio, T.eso2], [1, 1.05])}>
        <Texto x={540} y={600} size={40} color={C.white}>
          ventas
        </Texto>
        {["$34", "$39", "$44"].map((p, i) => (
          <g key={p}>
            <rect x={170 + i * 280} y={1300 - 520 * alt[i] * k} width={180} height={520 * alt[i] * k} rx={18} fill={i === 1 ? C.yellow : "#5A5478"} />
            <Texto x={260 + i * 280} y={1370} size={44} color={i === 1 ? C.yellow : C.white}>
              {p}
            </Texto>
          </g>
        ))}
        <Visto x={540} y={720} s={60} op={aparece(t, T.vendio + 1)} />
        <Particulas t={t} d={T.vendio + 1} x={540} y={780} n={40} semilla="ven" velocidad={420} gravedad={500} vida={1} duracion={0.2} colores={[C.yellow, "#FFFFFF"]} />
      </Lienzo>
      <Destello t={t} d={T.vendio + 1} x={640} y={760} tam={100} color={C.yellow} />
      <Onda t={t} d={T.vendio + 1} x={540} y={1040} r={260} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso todo cuesta 9,99 (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};

