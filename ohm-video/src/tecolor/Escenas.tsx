import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tecolor/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Flor de guisante de mariposa (Clitoria ternatea): antocianinas sensibles al pH.
export const T = {
  color: 1.24, // color
  azul: 2.06, // azul
  limon: 4.02, // limón
  morado: 4.96, // morado
  final: 5.90, // final
  flor: 9.00, // flor
  mariposa: 9.88, // mariposa
  asiatico: 11.60, // asiático
  petalos: 12.64, // pétalos
  antocianinas: 13.34, // antocianinas
  col: 15.58, // col
  arandanos: 16.44, // arándanos
  forma: 18.52, // forma
  acidez: 19.30, // acidez
  reflejan: 21.58, // reflejan
  normal: 23.52, // normal
  acido: 25.74, // ácido
  cocteles: 28.16, // cócteles
  rosa2: 30.56, // rosa
  limon2: 31.44, // limón
  bicarbonato: 34.20, // bicarbonato
  verde: 36.32, // verde
  eso: 37.12, // eso
  fin: 38.60, // FIN
};

const AZUL = "#2A5AD8";
const MORADO = "#8A3AC8";
const ROSA = "#E85AA8";
const VERDE = "#3A9A8A";

// Mezcla lineal de dos colores hex
const mezcla = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * k)).join(",")})`;
};

const Vaso: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color: string; readonly t?: number }> = ({ x, y, s = 1, color, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -110 ${-120 + 4 * Math.sin(t * 2)} L 110 ${-120 - 4 * Math.sin(t * 2)} L 90 170 L -90 170 Z`} fill={color} />
    <path d="M -130 -180 L 130 -180 L 95 180 L -95 180 Z" fill="#BFE8FF" opacity={0.18} stroke="#E9F4FF" strokeWidth={8} />
    <rect x={-90} y={-150} width={14} height={300} rx={7} fill="#FFFFFF" opacity={0.3} />
  </g>
);

const Limon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={70} fill="#F8E048" />
    <circle r={56} fill="#FFF4A0" />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <line key={a} x1={0} y1={0} x2={50 * Math.cos((a * Math.PI) / 180)} y2={50 * Math.sin((a * Math.PI) / 180)} stroke="#F8E048" strokeWidth={5} />
    ))}
  </g>
);

const Flor: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 Q -150 -60 -120 -200 Q -20 -220 0 0 Z" fill={AZUL} />
    <path d="M 0 0 Q 150 -60 120 -200 Q 20 -220 0 0 Z" fill="#3A6AE8" />
    <path d="M 0 0 Q -60 -40 -40 -120 Q 0 -150 40 -120 Q 60 -40 0 0 Z" fill="#F8F0FF" />
    <ellipse cx={0} cy={-60} rx={14} ry={30} fill={C.yellow} />
    <path d="M 0 0 L 0 200" stroke="#4CAF50" strokeWidth={10} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Vaso x={480} y={1080} s={1.1} color={AZUL} t={t} />
    <Limon x={780} y={900} s={0.8} />
    <Texto x={800} y={1200} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este té cambia de color?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.azul], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MORADO} />
    </>
  );
};

// B. Azul intenso; gotas de limón y se vuelve morado + bucle abierto (el rosa)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.limon + 0.3, T.morado + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.azul, T.flor], [1, 1.05])}>
        <Vaso x={480} y={1100} s={1.1} color={mezcla(AZUL, MORADO, k)} t={t} />
        <g opacity={aparece(t, T.limon - 0.2)}>
          <Limon x={760} y={760} s={0.7} />
          {[0, 1, 2].map((i) => {
            const u = ((t - T.limon) * 1.2 + i / 3) % 1;
            return t > T.limon ? <path key={i} d={`M ${640 - 60 * u} ${800 + u * 160} q -10 20 0 30 q 10 -10 0 -30`} fill="#FFF4A0" opacity={1 - u} /> : null;
          })}
        </g>
        <Texto x={480} y={1400} size={44} color={mezcla(AZUL, MORADO, k)} op={aparece(t, T.azul)}>
          {k > 0.5 ? "¡morado!" : "azul intenso"}
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.flor} texto="el ingrediente que lo vuelve rosa: al final" />
      </Lienzo>
    </>
  );
};

// C. Té de flor de guisante de mariposa, del sudeste asiático
export const FlorEsc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.flor, T.petalos], [1, 1.05])}>
        <Flor x={540} y={1060} s={1.4} />
        <Texto x={540} y={680} size={40} color="#6A9AF8" op={aparece(t, T.mariposa)}>
          flor de guisante de mariposa
        </Texto>
        <Texto x={540} y={1440} size={34} color={C.white} op={aparece(t, T.asiatico)}>
          del sudeste asiático
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.mariposa} x={700} y={860} tam={80} color="#6A9AF8" />
    </>
  );
};

// D. Antocianinas: los mismos pigmentos de la col morada y los arándanos
export const Pigmentos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.petalos, T.forma], [1, 1.05])}>
        <Tarjeta x={190} y={640} w={700} h={110} op={aparece(t, T.antocianinas - 0.2)}>
          <Texto x={540} y={710} size={46} color="#C890FF">
            antocianinas
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.antocianinas + 0.4)}>
          <circle cx={320} cy={1080} r={150} fill="#6A2A8A" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M 320 1080 Q ${260 + i * 40} ${980 + (i % 2) * 40} ${200 + i * 70} 1060`} stroke="#B87AD8" strokeWidth={6} fill="none" />
          ))}
          <Texto x={320} y={1300} size={32} color="#C890FF">
            col morada
          </Texto>
        </g>
        <g opacity={aparece(t, T.arandanos)}>
          {[[720, 1040], [800, 1070], [760, 1120], [840, 1010], [690, 1110]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={42} fill="#3A3A8A" stroke="#5A5AB8" strokeWidth={4} />
          ))}
          <Texto x={770} y={1300} size={32} color="#8A8AE8">
            arándanos
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Cambian de forma según la acidez; cada forma refleja otro color
export const Forma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = 0.5 + 0.5 * Math.sin((t - T.forma) * 2);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.forma, T.normal], [1, 1.05])}>
        <g transform={`translate(540 1040) rotate(${k * 30})`}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i * Math.PI) / 3;
            const r = 140 + 40 * k * (i % 2);
            return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={34} fill={mezcla(AZUL, ROSA, k)} />;
          })}
          <circle r={50} fill={mezcla(AZUL, ROSA, k)} />
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.acidez)}>
          cambian de forma con la acidez
        </Texto>
        <Texto x={540} y={1400} size={36} color={mezcla(AZUL, ROSA, k)} op={aparece(t, T.reflejan)}>
          y reflejan otro color
        </Texto>
      </Lienzo>
    </>
  );
};

// F. En agua normal, azul; con algo ácido, morado. Cócteles que cambian
export const Escala: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.normal, T.rosa2], [1, 1.05])}>
        <g opacity={aparece(t, T.normal - 0.2)}>
          <Vaso x={300} y={1040} s={0.75} color={AZUL} t={t} />
          <Texto x={300} y={1240} size={32} color="#6A9AF8">
            agua normal
          </Texto>
        </g>
        <g opacity={aparece(t, T.acido - 0.2)}>
          <Vaso x={780} y={1040} s={0.75} color={MORADO} t={t} />
          <Texto x={780} y={1240} size={32} color="#C890FF">
            algo ácido
          </Texto>
        </g>
        <Texto x={540} y={1400} size={36} color={C.yellow} op={aparece(t, T.cocteles)}>
          cócteles que cambian de color
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Más limón: más rosa. Con bicarbonato, al revés: tira a verde
export const Rosa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.limon2 - 0.2, T.limon2 + 1], [0, 1], clamp);
  const v = interpolate(t, [T.bicarbonato, T.verde + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rosa2, T.eso], [1, 1.06])}>
        <Vaso x={330} y={1040} s={0.8} color={mezcla(MORADO, ROSA, k)} t={t} />
        <Texto x={330} y={1250} size={34} color={ROSA} op={aparece(t, T.limon2)}>
          + limón: rosa
        </Texto>
        <g opacity={aparece(t, T.bicarbonato - 0.2)}>
          <Vaso x={770} y={1040} s={0.8} color={mezcla(AZUL, VERDE, v)} t={t} />
          <Texto x={770} y={1250} size={34} color={VERDE}>
            + bicarbonato: verde
          </Texto>
        </g>
        <Texto x={540} y={680} size={44} color={ROSA} op={aparece(t, T.rosa2)}>
          ¿y el rosa?
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.limon2 + 0.6} x={420} y={900} tam={90} color={ROSA} />
      <Particulas t={t} d={T.limon2 + 0.6} x={330} y={980} n={20} semilla="ro" velocidad={240} gravedad={300} vida={0.8} duracion={0.2} colores={[ROSA, "#FFFFFF"]} />
      <Onda t={t} d={T.verde} x={770} y={1040} r={220} color={VERDE} />
    </>
  );
};

// H. Cierre: por eso este té cambia de color (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
