import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/descafeinado/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Ludwig Roselius (Alemania, principios del siglo XX).
export const T = {
  cafeina: 1.34, // cafeína
  poca: 3.66, // poca
  final: 4.44, // final
  hoy: 5.74, // hoy
  conserva: 7.36, // conserva
  miligramos: 10.92, // miligramos
  normal: 13.74, // normal
  verde: 15.86, // verde
  tostarlo: 16.86, // tostarlo
  comercial: 18.38, // comercial
  ludwig: 19.84, // Ludwig
  benceno: 23.18, // benceno
  prohibido: 25.78, // prohibido
  hoy2: 26.78, // hoy
  dioxido: 28.50, // dióxido
  presion: 30.20, // presión
  liquido: 31.82, // líquido
  arrastra: 32.42, // arrastra
  sabor: 34.34, // sabor
  agua: 35.94, // agua
  el2: 36.68, // El
  fin: 38.60, // FIN
};

const CAFE = "#6A3A1A";

const Taza: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly etiqueta?: string }> = ({ x, y, s = 1, t, etiqueta }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1].map((i) => (
      <path key={i} d={`M ${-30 + i * 60} -130 q -16 -30 0 -60 q 16 -30 0 -60`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.3 + 0.3 * Math.sin(t * 3 + i)} />
    ))}
    <path d="M -110 -100 L 110 -100 L 90 100 Q 0 130 -90 100 Z" fill="#F2F4F8" />
    <path d="M 110 -60 Q 170 -60 165 0 Q 160 50 100 50" stroke="#F2F4F8" strokeWidth={22} fill="none" />
    <ellipse cx={0} cy={-100} rx={110} ry={22} fill={CAFE} />
    {etiqueta ? (
      <text x={0} y={30} textAnchor="middle" fontSize={34} fontWeight={800} fill="#2A3448" fontFamily="sans-serif">
        {etiqueta}
      </text>
    ) : null}
  </g>
);

// Granos de café; verde = 0 tostado .. 1 verde
const Granos: React.FC<{ readonly x: number; readonly y: number; readonly verde?: number; readonly n?: number; readonly s?: number }> = ({ x, y, verde = 0, n = 12, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {new Array(n).fill(0).map((_, i) => {
      const px = (random(`gx${i}`) - 0.5) * 300;
      const py = (random(`gy${i}`) - 0.5) * 140;
      const c = verde > 0.5 ? "#8AA05A" : CAFE;
      return (
        <g key={i} transform={`translate(${px} ${py}) rotate(${random(`gr${i}`) * 180})`}>
          <ellipse cx={0} cy={0} rx={30} ry={20} fill={c} />
          <path d="M -24 0 Q 0 8 24 0" stroke="#2A1A0A" strokeWidth={4} fill="none" opacity={0.6} />
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Taza x={540} y={1060} s={1.6} t={t} etiqueta="DESCAF" />
    <Texto x={870} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el descafeinado no tiene cafeína?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.poca], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#C89A6A" />
    </>
  );
};

// B. Sí tiene, aunque muy poca + bucle abierto (cómo se la quitan hoy)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.poca, T.conserva], [1, 1.05])}>
        <Taza x={540} y={1060} s={1.5} t={t} etiqueta="DESCAF" />
        <Texto x={540} y={1340} size={52} color={C.yellow} op={aparece(t, T.poca)}>
          sí tiene: muy poca
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.conserva} texto="cómo se la quitan hoy: al final" />
      </Lienzo>
    </>
  );
};

// C. Conserva alrededor del 3 %: unos pocos mg por taza, frente a unos 80 de una normal
export const Porcentaje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.miligramos - 0.3, T.normal + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.conserva, T.verde], [1, 1.05])}>
        <Cifra x={540} y={700} texto="~3 %" sub="de su cafeína" op={aparece(t, T.conserva)} color={C.yellow} w={420} />
        <Taza x={300} y={1020} s={0.9} t={t} etiqueta="DESCAF" />
        <Taza x={780} y={1020} s={0.9} t={t} etiqueta="NORMAL" />
        <rect x={250} y={1390 - 300 * 0.04 * k} width={100} height={300 * 0.04 * k + 4} rx={10} fill={C.cyan} />
        <rect x={730} y={1390 - 300 * k} width={100} height={300 * k} rx={10} fill={C.orange} />
        <Texto x={300} y={1460} size={34} color={C.cyan} op={aparece(t, T.miligramos)}>
          pocos mg
        </Texto>
        <Texto x={780} y={1460} size={34} color={C.orange} op={aparece(t, T.normal)}>
          ~80 mg
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La cafeína se quita en el grano verde, antes de tostarlo
export const Verde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.verde, T.comercial], [1, 1.05])}>
        <Granos x={300} y={1000} verde={1} />
        <Flecha x1={480} y1={1000} x2={600} y2={1000} color={C.white} op={aparece(t, T.tostarlo)} />
        <g opacity={aparece(t, T.tostarlo)}>
          <Granos x={780} y={1000} verde={0} />
        </g>
        <Texto x={300} y={1180} size={36} color="#8AA05A" op={aparece(t, T.verde)}>
          grano verde
        </Texto>
        <Texto x={780} y={1180} size={36} color="#C89A6A" op={aparece(t, T.tostarlo)}>
          tostado
        </Texto>
        <Texto x={540} y={640} size={40} color={C.white} op={aparece(t, T.verde)}>
          se quita antes de tostar
        </Texto>
      </Lienzo>
    </>
  );
};

// E. El primer método: Ludwig Roselius, Alemania, principios del siglo XX, con benceno (hoy prohibido)
export const Roselius: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.comercial, T.hoy2], [1, 1.05])}>
        <Cifra x={540} y={700} texto="~1906" sub="Ludwig Roselius, Alemania" op={aparece(t, T.ludwig - 0.3)} color={C.yellow} w={600} />
        <g opacity={aparece(t, T.benceno)} transform="translate(540 1080)">
          <path d="M -50 -170 L 50 -170 L 50 -80 L 130 120 Q 0 170 -130 120 L -50 -80 Z" fill="#E9F2FF" opacity={0.3} stroke="#FFFFFF" strokeWidth={4} />
          <path d="M -90 40 L 90 40 L 130 120 Q 0 170 -130 120 Z" fill="#C8E86A" opacity={0.8} />
          <polygon points="0,-40 30,-22 30,14 0,32 -30,14 -30,-22" fill="none" stroke="#2A3448" strokeWidth={6} />
          <Texto x={0} y={230} size={40} color="#C8E86A">
            benceno
          </Texto>
        </g>
        <Cruz x={540} y={1080} s={130} op={aparece(t, T.prohibido)} />
        <Texto x={540} y={1400} size={40} color={C.red} op={aparece(t, T.prohibido)}>
          tóxico: hoy está prohibido
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Hoy: CO₂ a muy alta presión, como un líquido, arrastra la cafeína y deja el sabor
export const Co2: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sale = interpolate(t, [T.arrastra - 0.2, T.sabor + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hoy2, T.agua], [1, 1.05])}>
        <rect x={290} y={740} width={500} height={620} rx={60} fill="#3A4258" stroke="#8A90A4" strokeWidth={10} />
        <Granos x={540} y={1050} verde={1} n={16} s={1.2} />
        {/* CO2 circulando */}
        <g opacity={aparece(t, T.dioxido)}>
          {new Array(12).fill(0).map((_, i) => {
            const u = ((t * 0.6 + i / 12) % 1);
            return <circle key={i} cx={340 + (i % 4) * 130} cy={1330 - u * 560} r={14} fill="#BFE8FF" opacity={0.6} />;
          })}
        </g>
        {/* cafeína que sale */}
        {new Array(8).fill(0).map((_, i) => (
          <g key={i} opacity={sale} transform={`translate(${430 + i * 30 + 400 * sale} ${900 + (i % 3) * 60})`}>
            <polygon points="0,-18 16,-9 16,9 0,18 -16,9 -16,-9" fill={C.orange} />
          </g>
        ))}
        <Texto x={540} y={640} size={44} color="#BFE8FF" op={aparece(t, T.dioxido)}>
          CO₂ a muy alta presión
        </Texto>
        <Texto x={880} y={860} size={30} color={C.orange} op={sale}>
          cafeína
        </Texto>
        <Texto x={540} y={1430} size={38} color={C.white} op={aparece(t, T.sabor)}>
          ...pero deja el sabor
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.presion} x={540} y={1050} r={300} color="#BFE8FF" />
    </>
  );
};

// G. Otro método usa solo agua
export const Agua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agua, T.el2], [1, 1.06])}>
        <rect x={290} y={860} width={500} height={420} rx={30} fill="#5FC8FF" opacity={0.35} stroke="#BFE8FF" strokeWidth={6} />
        <Granos x={540} y={1080} verde={1} n={12} />
        <Particulas t={t % 1} d={0} x={540} y={1250} n={14} semilla={`ag${Math.floor(t)}`} angulo={-90} apertura={80} velocidad={200} gravedad={-40} vida={0.9} duracion={0.9} tam={7} colores={["#FFFFFF"]} brillo={false} />
        <Tarjeta x={290} y={640} w={500} h={110} op={aparece(t, T.agua - 0.2)}>
          <Texto x={540} y={710} size={48} color={C.cyan}>
            solo agua
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.agua} x={760} y={650} tam={80} color={C.cyan} />
    </>
  );
};

// H. Cierre: el descafeinado sí tiene cafeína (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.el2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
